# -*- coding: utf-8 -*-
# LES BOITES - son complet par code (numpy/scipy/ffmpeg) + vrais sons CC0 (audio/openverse, voir CREDITS.md)
# Entrees : voix_finale.wav, timing.json
# Sorties (audio/) : voix_traitee.wav, sfx.wav, musique.wav, audio_mix.wav, audio_mix.mp3, evenements.json, controle.json
# Lancer : python son.py
import json, subprocess, os, re, difflib, unicodedata, numpy as np, soundfile as sf
from fractions import Fraction
from scipy import signal
from scipy.signal import fftconvolve, resample_poly
from scipy.ndimage import minimum_filter1d, uniform_filter1d, maximum_filter1d

os.chdir(os.path.dirname(os.path.abspath(__file__)))
SR = 44100; A = 'audio/'; OV = A + 'openverse/'; os.makedirs(A, exist_ok=True)
rng = np.random.default_rng(1404)
TM = json.load(open('timing.json', encoding='utf-8'))
MOTS = TM['mots']
DUR = TM['duree_voix']; T = DUR + 2.5; N = int(round(T * SR)); tt = np.arange(N) / SR

# ------------------------------------------------------------------ outils DSP
def _sos(k, f, o): return signal.butter(o, f, k, fs=SR, output='sos')
def hp(x, f, o=2): return signal.sosfilt(_sos('highpass', f, o), x, axis=0)
def lp(x, f, o=2): return signal.sosfilt(_sos('lowpass', f, o), x, axis=0)
def bp(x, lo, hi, o=2): return signal.sosfilt(_sos('bandpass', [lo, hi], o), x, axis=0)
def rms(x): return float(np.sqrt(np.mean(np.square(x)))) if len(x) else 0.0
def db(x): return 20 * np.log10(max(float(x), 1e-12))
def noise(n): return rng.standard_normal(n)
def ts(d): return np.arange(int(d * SR)) / SR
def norm(y, p=1.0): m = np.abs(y).max(); return y * (p / m) if m > 0 else y
def fades(y, a=0.003, b=0.02):
    y = y.copy(); na = min(len(y) // 3, max(1, int(a * SR))); nb = min(len(y) // 3, max(1, int(b * SR)))
    y[:na] *= np.linspace(0, 1, na); y[-nb:] *= np.linspace(1, 0, nb); return y
def pan2(y, p):
    a = (p + 1) * np.pi / 4; return np.stack([y * np.cos(a), y * np.sin(a)], 1) * np.sqrt(2)
def ff(y, af):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', af, '-f', 'f32le', '-'],
                         input=y.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
    z = np.frombuffer(out, dtype=np.float32).astype(np.float64); return np.pad(z, (0, max(0, len(y) - len(z))))[:len(y)]
def charge(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)
_CACHE = {}
def ech(f, a=0.0, b=None, fa=0.003, fb=0.03):
    """extrait [a,b] (s) d'un son CC0, fondus anti-clic, crete normalisee a 1"""
    if f not in _CACHE: _CACHE[f] = charge(OV + f)
    x = _CACHE[f]; x = x[int(a * SR): (int(b * SR) if b else len(x))].copy()
    return norm(fades(x, fa, fb))
def pitch(y, demi):
    if abs(demi) < 1e-3: return y
    r = Fraction(2 ** (-demi / 12)).limit_denominator(60); return resample_poly(y, r.numerator, r.denominator)
def ir_piece(seed, rt=0.4, n_ms=500, brill=5000):   # petite piece (cuisine) : reflexions + queue courte
    r = np.random.default_rng(seed); L = int(n_ms / 1000 * SR); t = np.arange(L) / SR
    ir = np.zeros(L); ir[0] = 1.0
    for d_ms, g in [(4.1, .45), (6.8, .38), (9.7, .30), (13.2, .24), (17.9, .18), (23.5, .13), (31.0, .09)]:
        ir[int(d_ms / 1000 * SR * r.uniform(.9, 1.1))] += g * r.choice([-1, 1])
    tail = lp(r.standard_normal(L), brill) * np.exp(-6.9 * t / rt) * 0.05; tail[:int(.006 * SR)] = 0
    return ir + tail
IRP = ir_piece(3)
def piece(y, wet=0.3):
    w = fftconvolve(y, IRP[1:])[:len(y)]; return y + wet * w / (np.abs(IRP[1:]).sum() ** 0.5)
def loin(y, fc=1200, wet=0.8):   # source lointaine / derriere une porte
    return lp(piece(y, wet), fc, 2)

# ------------------------------------------------------------------ voix : nettoyage doux
v, sr0 = sf.read('voix_finale.wav', dtype='float64'); assert sr0 == SR
if v.ndim > 1: v = v.mean(1)
v = np.pad(v, (0, max(0, N - len(v))))[:N]
VCHAIN = ('highpass=f=70:p=2,'
          'lowshelf=f=170:g=1.2:t=q:w=0.7,'          # chaleur (corps de poitrine)
          'equalizer=f=320:t=q:w=1.2:g=-1.2,'         # moins de carton
          'equalizer=f=3000:t=q:w=1.0:g=0.8,'         # presence
          'deesser=i=0.4:m=0.5:f=0.5:s=o,'             # de-ess leger
          'acompressor=threshold=0.1:ratio=2.2:attack=8:release=160:knee=6:makeup=1')
voix = ff(v, VCHAIN)

FR = int(.02 * SR)
def env_db(y):
    e = np.sqrt(uniform_filter1d(y ** 2, FR)); return 20 * np.log10(e + 1e-9)
VE = env_db(v)                                     # energie de la voix brute (echantillon par echantillon)
VACT = VE > -55
# trous de voix (>= 0,10 s sous -55 dB)
def _trous():
    a = VACT[::int(.01 * SR)]; out = []; k = 0
    while k < len(a):
        if not a[k]:
            j = k
            while j < len(a) and not a[j]: j += 1
            if (j - k) * .01 >= .10: out.append((k * .01, j * .01))
            k = j
        else: k += 1
    return out
TROUS = _trous()
def trou_apres(t):
    """premier trou de voix qui commence apres t-0,15 s -> (debut, fin)"""
    for a, b in TROUS:
        if a >= t - 0.15: return a, b
    return DUR, T
def mot(w, apres=0.0):
    for x in MOTS:
        if x[1] >= apres - 0.05 and x[0].lower().strip("«»,.?!' -").startswith(w): return x[1], x[2]
    raise KeyError(w)
def actif_rms(y, seuil_db=-38, w=0.05):
    n = int(w * SR); r = np.array([rms(y[k:k + n]) for k in range(0, len(y) - n, n)])
    r = r[r > r.max() * 10 ** (seuil_db / 20)]; return float(np.sqrt(np.mean(r ** 2)))
RV = actif_rms(voix)

# ------------------------------------------------------------------ pistes
STEMS = {k: np.zeros((N, 2)) for k in ['foley', 'clic', 'ambiance', 'lointain']}
EV = []
def ev(id_, t, piste, desc, fin=None):
    e = {'id': id_, 't': round(float(t), 3)}
    if fin is not None: e['fin'] = round(float(fin), 3)
    e.update({'piste': piste, 'desc': desc}); EV.append(e)
def put(stem, t, y, gdb, p=0.0):
    """y crete 1 -> crete a gdb dB par rapport au RMS actif de la voix"""
    y = norm(y) * RV * 10 ** (gdb / 20)
    if y.ndim == 1: y = pan2(y, p)
    i = int(round(t * SR))
    if i < 0: y = y[-i:]; i = 0
    j = min(N, i + len(y))
    if j > i: STEMS[stem][i:j] += y[:j - i]

# ------------------------------------------------------------------ elements de bruitage
def clic_couvercle(doux=False):
    """clic net d'un couvercle plastique : claquement sec (tupperware) + corps (couvercle qui s'emboite)"""
    a = ech('tupperware_perc.mp3', 0.86, 1.30, 0.001, 0.06)
    b = ech('couvercle_lid.mp3', 0.52, 0.80, 0.001, 0.05)
    y = np.zeros(int(.5 * SR)); y[:len(a)] += a; k = int(.012 * SR); y[k:k + len(b)] += .55 * hp(b, 300)
    y = piece(y, .22)
    if doux: y = lp(y, 3500)
    return norm(y)
def choc_plastique(k=None, demi=0.0):
    hits = [(0.05, .45), (1.30, 1.70), (2.02, 2.42), (2.74, 3.10), (3.30, 3.70), (3.83, 4.20), (4.33, 4.75), (5.70, 5.84)]
    a, b = hits[rng.integers(len(hits))] if k is None else hits[k]
    return pitch(ech('tupperware_zh.mp3', a, b, .001, .05), demi)
def froissement(d=.6, lo=600, hi=5000):
    t = ts(d); cr = np.abs(lp(noise(len(t)), 16)); cr /= cr.max()
    return norm(piece(bp(noise(len(t)), lo, hi) * cr ** 2 * np.sin(np.pi * t / d), .25))
def pas(dur=.25):
    t = ts(dur); y = lp(noise(len(t)), 700) * np.exp(-t * 35) + .5 * bp(noise(len(t)), 1500, 4000) * np.exp(-t * 80)
    return norm(y)
def aimant():
    t = ts(.12); y = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-d * t) for f, a, d in [(1850, 1, 90), (3100, .5, 140), (720, .6, 60)])
    y += .4 * bp(noise(len(t)), 2000, 7000) * np.exp(-t * 400); return norm(piece(y, .3))
def touche():
    t = ts(.06); f = rng.uniform(1700, 2600)
    y = .8 * bp(noise(len(t)), 1500, 6000) * np.exp(-t * 260) + .4 * np.sin(2 * np.pi * f * t) * np.exp(-t * 200)
    return norm(y) * rng.uniform(.55, 1)
def roulement_couvercle(d=1.5):
    """couvercle fendu qui roule puis tourne sur lui-meme et se couche (cliquetis qui accelere et s'eteint)"""
    y = np.zeros(int((d + .4) * SR)); t = 0.0; per = .16
    while t < d:
        c = choc_plastique(None, rng.uniform(2, 5))[:int(.05 * SR)]
        c = fades(c, .0005, .02) * (1 - .55 * t / d) * rng.uniform(.6, 1)
        i = int(t * SR); y[i:i + len(c)] += c[:len(y) - i]; t += per; per = max(.025, per * .88)
    return norm(hp(y, 400))
def souffle_froid(d, att=.4, dec=.8):
    t = ts(d); env = np.minimum(1, t / att) * np.minimum(1, (d - t) / dec)
    y = bp(noise(len(t)), 250, 2600) * env + .3 * lp(noise(len(t)), 180) * env
    return norm(y)
def givre(d=.7):  # pouce sur le givre / le scotch : petits craquements fins
    t = ts(d); y = .25 * bp(noise(len(t)), 2500, 9000) * np.sin(np.pi * t / d) ** 2
    for t0 in np.sort(rng.uniform(0, d, 26)):
        i = int(t0 * SR); L = int(.004 * SR); y[i:i + L] += rng.uniform(.2, 1) * hp(noise(L), 3000)[:len(y) - i] * np.exp(-np.arange(L) / (.0008 * SR))
    return norm(y)

# ------------------------------------------------------------------ AMBIANCES (lits continus, automation en dB / voix)
def boucle(f, a=0, b=None, hpf=40, lpf=None):
    x = ech(f, a, b, .05, .05)
    x = hp(x, hpf); x = lp(x, lpf) if lpf else x
    x = x / (rms(x) + 1e-12); L = len(x); c = int(.4 * SR); out = np.zeros(N + L); pos = 0
    w = np.sin(np.linspace(0, np.pi / 2, c))           # fondu enchaine a puissance constante entre deux copies
    seg = x.copy(); seg[:c] *= w; seg[-c:] *= w[::-1]
    while pos < N:
        out[pos:pos + L] += seg; pos += L - c
    return out[:N]
def automation(pts):
    """pts = [(t, dB ou None)] -> gain lineaire (None = coupe)"""
    ts_ = [p[0] for p in pts]; gs = [0.0 if p[1] is None else 10 ** (p[1] / 20) for p in pts]
    return np.interp(tt, ts_, gs)
def lit(stem, y, pts, p=0.0, largeur=0):
    g = automation(pts) * RV
    st = np.stack([y, np.roll(y, largeur)], 1) if largeur else pan2(y, p) / np.sqrt(2)
    STEMS[stem] += st * g[:, None]

horloge = boucle('horloge.mp3', 0.5, 36.5, 300, 9000)
frigo = boucle('frigo_hum.mp3', 0.3, 15.6, 45, 2500)
congel = boucle('congelateur_boucle.mp3', 0.3, 22.0, 40, 3000)
cuisson = boucle('cuisson.mp3', 0.2, 9.6, 120, 7000)
bureau = lp(hp(noise(N), 80), 900); bureau /= rms(bureau)
rue = lp(bp(noise(N), 80, 900), 500) * (0.7 + .3 * np.sin(2 * np.pi * .13 * tt)); rue /= rms(rue)

S1 = trou_apres(mot('répondu')[0])         # fin de « Je n'ai même pas répondu »
DOOR21 = S1[0] + 0.08
L22 = 59.40; L30 = 81.65; S3_0 = trou_apres(mot('chaud')[0])[0]; L33 = 94.15
L34 = 97.64; L35 = 103.10; VFIN = trou_apres(mot('réclame')[0])[0]
L9 = 17.0; L8 = 15.5; L6 = 11.48; L14 = 35.74; L15 = 39.24; L17 = 45.5

# horloge : cuisine de la mere (fondu), couloir, silence 1 (lointaine), T3 plus presente (le vide), silence 2, chez lui a 60 ans
lit('ambiance', horloge, [(0, -40), (L6, -40), (L6 + .3, -44), (L8 - .1, -44), (L8 + .2, None), (23.0, None), (23.4, -38), (L14 - .2, -38),
                          (L14 + .1, None), (L15 - .1, None), (L15 + .3, -38), (L17, -38), (L17 + .3, -42), (DOOR21 + .1, -42), (DOOR21 + .4, -35),
                          (L22, -36), (L22 + .5, -33), (79.3, -33), (79.6, -27), (81.3, -27), (L30 - .05, None), (L34 - .2, None), (L34 + .2, -36),
                          (102.9, -36), (L35 + .3, -40), (VFIN, -40), (VFIN + 2.0, None), (T, None)], p=-0.35)
lit('ambiance', frigo, [(0, -44), (L6, -44), (L6 + .3, None), (23.0, None), (23.4, -42), (L14 - .2, -42), (L14 + .1, None), (L15 - .1, None),
                        (L15 + .3, -42), (L17, -42), (L17 + .3, None), (L22 - .2, None), (L22 + .4, -37), (65.3, -37), (65.8, -33), (68.9, -33),
                        (69.6, -37), (79.3, -37), (79.6, -34), (81.3, -34), (L30 - .05, None), (L34 - .2, None), (L34 + .2, -40), (102.9, -40),
                        (L35 + .3, -45), (VFIN, -45), (VFIN + 1.5, None), (T, None)], p=0.4)
lit('ambiance', cuisson, [(0, -36), (L6 - .4, -36), (L6 + .4, None), (T, None)], largeur=211)
lit('ambiance', cuisson, [(0, None), (L35 - .1, None), (L35 + .6, -44), (VFIN, -44), (VFIN + 1.2, None), (T, None)], largeur=211)
lit('ambiance', rue, [(0, None), (L8 - .2, None), (L8 + .1, -38), (L9 - .2, -38), (L9 + .1, None), (T, None)], largeur=307)
lit('ambiance', congel, [(0, None), (L9 - .1, None), (L9 + .2, -42), (23.0, -42), (23.3, None), (L30 - .3, None), (L30 + .1, -38), (82.4, -38),
                         (82.8, -33), (S3_0, -33), (S3_0 + .3, -28), (L33 - .3, -28), (L33 + .2, -35), (L34 - .25, -35), (L34 + .05, None), (T, None)], largeur=97)
lit('ambiance', bureau, [(0, None), (L14 - .15, None), (L14 + .1, -40), (L15 - .25, -40), (L15 - .05, None), (T, None)])
ev('AMB_CUISINE_CHAUDE', 0.0, 'sfx/ambiance', 'Cuisine de la mere : horloge, frigo, casseroles qui fremissent (s efface a L6)', L6 + .4)
ev('AMB_COULOIR', L6, 'sfx/ambiance', 'Couloir / pas de la porte : horloge plus lointaine', L8)
ev('AMB_RUE_NUIT', L8, 'sfx/ambiance', 'Rue de nuit : souffle grave lointain', L9)
ev('AMB_STUDIO', L9, 'sfx/ambiance', 'Studio du fils : ronron du congelateur', 23.2)
ev('AMB_CUISINE_T2', 23.3, 'sfx/ambiance', 'Cuisine de la mere : horloge + frigo (sans casseroles)', L14)
ev('AMB_BUREAU', L14, 'sfx/ambiance', 'Bureau : fond d open space + clavier', L15)
ev('AMB_CUISINE_VIDE', L22, 'sfx/ambiance', 'Cuisine videe (pas de musique) : horloge plus presente, frigo', L30)
ev('AMB_CONGELATEUR', L30, 'sfx/ambiance', 'Appartement du fils, nuit : ronron du congelateur (monte au silence 3)', L34)
ev('AMB_CUISINE_L34', L34, 'sfx/ambiance', 'Cuisine de la mere, lampe rallumee : horloge', L35)
ev('AMB_CUISINE_60ANS', L35, 'sfx/ambiance', 'Cuisine du narrateur a 60 ans : horloge, frigo, petit fremissement ; s eteint apres la voix', VFIN + 2.0)

# ------------------------------------------------------------------ BRUITAGES PONCTUELS
# L1 : LE clic, dans le trou juste apres « je t'aime »
g1 = trou_apres(mot('aime')[0]); CLIC1 = g1[0] + 0.10
put('clic', CLIC1, clic_couvercle(), 2.0, -0.05); ev('CLIC_L1', CLIC1, 'sfx/clic', 'CLIC du couvercle bleu (tres net, seul) juste apres « je t aime »')
# L3 : le sac en tissu se remplit
put('foley', mot('remplissait')[0], froissement(.9, 500, 4000), -16, .2); ev('SAC_L3', mot('remplissait')[0], 'sfx/foley', 'Sac en tissu qu on remplit')
# L4 : trois inserts (louche, cuillere, louche) = petits chocs plastique
for k, w in enumerate(['couscous', 'gratin', 'sous']):
    t0 = mot(w, 7.9)[0] - 0.06; put('foley', t0, piece(choc_plastique(k + 1, rng.uniform(-1, 1)), .3), -12, (-.3, .1, .3)[k])
    ev('INSERT_L4_%d' % (k + 1), t0, 'sfx/foley', 'Petit choc de boite qu on remplit (%s)' % w)
# L6 : le sac tendu sur le pas de la porte
t6 = trou_apres(mot('porte', 11)[0])[0]; put('foley', t6 + .02, froissement(.5, 700, 5000), -18, .15); ev('SAC_L6', t6, 'sfx/foley', 'Sac tendu')
# L8 : le fils s'eloigne dans la rue (4 pas qui s'eloignent)
for k in range(5):
    t0 = 15.55 + k * .46; put('foley', t0, loin(pas(), 2500 - 350 * k, .5), -16 - 3.5 * k, .1 + .06 * k)
ev('PAS_RUE_L8', 15.55, 'sfx/foley', 'Pas qui s eloignent dans la rue', 15.55 + 4 * .46 + .25)
# L9 : porte du congelateur + AVALANCHE de boites + couvercle fendu qui roule
gC = trou_apres(mot('congélateur', 17)[0]); PORTE_CG = gC[0] - 0.05
put('foley', PORTE_CG, piece(ech('congelateur_porte.mp3', 0.80, 1.60, .002, .2), .2), -8, .25)
ev('CONGELATEUR_OUVRE_L9', PORTE_CG, 'sfx/foley', 'Porte du congelateur du studio qui s ouvre (joint)')
AV0 = gC[0] + 0.06; av = np.zeros(int(2.6 * SR)); t = 0.0; dens = .03; k = 0
while t < 1.9:
    c = choc_plastique(None, rng.uniform(-3, 3)) * (1.0 if t < .35 else max(.25, 1 - (t - .35) / 1.6)) * rng.uniform(.5, 1)
    i = int(t * SR); av[i:i + len(c)] += c[:len(av) - i]; t += dens * rng.uniform(.6, 1.5); dens *= 1.13; k += 1
tb = ech('plastique_tombe.mp3', 0.15, 2.6, .002, .2); av[int(.10 * SR):int(.10 * SR) + len(tb)] += .7 * tb[:len(av) - int(.10 * SR)]
bt_ = ech('boite_tombe.mp3', 0.0, .35); av[int(.02 * SR):int(.02 * SR) + len(bt_)] += .9 * bt_
avl = piece(av, .35); avs = np.stack([avl, np.roll(avl, 140)], 1)
put('foley', AV0, avs, 6.0); ev('AVALANCHE_L9', AV0, 'sfx/foley', 'Avalanche de boites plastique (%d chocs + rebonds), le gros tombe en 0,35 s' % k, AV0 + 1.9)
ROUL = mot('une', 21)[0] - 0.15
put('foley', ROUL, piece(roulement_couvercle(1.3), .3), -6, .45); ev('COUVERCLE_ROULE_L9', ROUL, 'sfx/foley', 'Le couvercle fendu roule, tourne et se couche', ROUL + 1.3)
# L10 : trois aimants poses sur le frigo (travail / femme / fils)
for k, w in enumerate(['travail', 'femme', 'fils']):
    t0 = trou_apres(mot(w, 23)[0])[0] + .03; put('foley', t0, aimant(), -10, .3); ev('AIMANT_%d' % (k + 1), t0, 'sfx/foley', 'Aimant photo pose sur le frigo (%s)' % w)
# L12 : telephone a fil decroche ; L13 : le fil en spirale qu'elle enroule
gT = trou_apres(mot('mois')[0]); TEL = gT[0] + .02
put('foley', TEL, piece(ech('tel_decroche.mp3', 0.0, 0.62, .002, .12), .3), -6, -.2); ev('TEL_DECROCHE_L12', TEL, 'sfx/foley', 'Combine du telephone a fil decroche')
SPI = mot('disait', 32)[0]
put('foley', SPI, piece(ech('tel_combine.mp3', 0.45, 2.3, .05, .3), .3), -20, -.25); ev('TEL_SPIRALE_L13', SPI, 'sfx/foley', 'Fil en spirale enroule autour du doigt', SPI + 1.85)
# L14 : clavier au bureau
t0 = L14 + .15
while t0 < L15 - .35:
    put('foley', t0, touche(), -24, .2); t0 += rng.choice([.09, .11, .14, .2, .32])
ev('CLAVIER_L14', L14 + .15, 'sfx/foley', 'Il tape sur son clavier (bureau)', L15 - .35)
# L16 : la mere (70 ans) ferme une boite, plus doucement
gM = trou_apres(mot('moins', 44)[0]); CLIC16 = gM[0] + .06
put('clic', CLIC16, clic_couvercle(doux=True), -6, .1); ev('CLIC_DOUX_L16', CLIC16, 'sfx/clic', 'La mere ferme une boite, clic plus doux (gestes lents)')
# L17 : cles de voiture
gK = trou_apres(mot('pressé', 47)[0]); CLES = gK[0] + .02
put('foley', CLES, piece(ech('cles.mp3', 1.30, 2.10, .005, .15), .3), -10, .35); ev('CLES_L17', CLES, 'sfx/foley', 'Cles de voiture dans sa main (il est presse)')
# L19 : il prend le sac sans toucher sa main
gS = trou_apres(mot('peu', 52)[0]); put('foley', gS[0] + .02, froissement(.45, 800, 5000), -18, .1); ev('SAC_L19', gS[0] + .02, 'sfx/foley', 'Il prend le sac')
# L21 : la porte se ferme (MUSIQUE COUPEE NET au meme instant), voiture qui demarre au loin
put('foley', DOOR21, piece(ech('porte_entree.mp3', 6.22, 7.30, .002, .25), .35), 3.0, -.1)
ev('PORTE_L21', DOOR21, 'sfx/foley', 'La porte d entree se ferme (impact)')
VOIT = DOOR21 + 0.85
vo = loin(ech('voiture_demarre.mp3', 0.85, 0.85 + (L22 - VOIT) + 0.2, .02, .6), 900, .9)
put('lointain', VOIT, np.stack([vo, np.roll(vo, 90)], 1), -5)
ev('VOITURE_DEMARRE_LOIN', VOIT, 'sfx/lointain', 'Voiture qui demarre au loin (derriere la porte), s eteint avant « Elle est morte »', L22 - .05)
ev('SILENCE_1', S1[0], 'silence', 'Silence 1 : porte, horloge du couloir, voiture au loin. Aucune musique.', L22)
# L23 : porte de placard qui s'ouvre (grincement)
gP = trou_apres(mot('placards', 62)[0]); PLAC = gP[0] - .25
put('foley', PLAC, piece(ech('placard_ouvre.mp3', 1.52, 3.0, .002, .3), .3), -4, .35); ev('PLACARD_L23', PLAC, 'sfx/foley', 'Porte de placard haut qui s ouvre (grince)')
# L25 : le frigo s'ouvre (lumiere froide)
FRIGO = mot('ses', 65)[0] - .25
put('foley', FRIGO, lp(piece(ech('congelateur_porte.mp3', 0.80, 1.80, .002, .3), .3), 3000), -12, .4); ev('FRIGO_OUVRE_L25', FRIGO, 'sfx/foley', 'Le frigo de la mere s ouvre (et ronronne plus fort 3 s)')
# L28 : il glisse le long du placard et s'assoit par terre
GL = mot('elle', 73.5)[0]; put('foley', GL, froissement(1.4, 300, 3000), -20, .2); ev('GLISSE_L28', GL, 'sfx/foley', 'Dos qui glisse le long du placard')
gA = trou_apres(mot('fait', 75)[0]); ASS = gA[0] + .05
put('foley', ASS, lp(pas(.3), 400), -14, .2); ev('ASSIS_L28', ASS, 'sfx/foley', 'Il touche le sol (s assoit)')
S2 = trou_apres(mot('reviens', 78)[0]); ev('SILENCE_2', S2[0], 'silence', 'Silence 2 : horloge + frigo seulement', L30)
# L30 : son congelateur s'ouvre, souffle froid, il fouille
gO = trou_apres(mot('soir', 81)[0]); CGO = gO[0] + .02
put('foley', CGO, piece(ech('congelateur_porte.mp3', 0.80, 1.60, .002, .2), .2), -8, -.2); ev('CONGELATEUR_OUVRE_L30', CGO, 'sfx/foley', 'Il ouvre son congelateur')
put('foley', CGO + .15, souffle_froid(2.2, .3, 1.2), -22, 0.0); ev('SOUFFLE_FROID_L30', CGO + .15, 'sfx/foley', 'Souffle froid / givre qui fume', CGO + 2.35)
for k, t0 in enumerate([mot('j', 84)[0] - .3, mot('dernière', 84.5)[0] - .1]):
    put('foley', t0, piece(choc_plastique(None, rng.uniform(-4, -2)), .3), -16, -.15 + .1 * k)
ev('FOUILLE_L30', mot('j', 84)[0] - .3, 'sfx/foley', 'Il fouille : deux boites gelees deplacees')
# L31 : scotch (petit froissement de ruban)
SC = mot('scotch', 87)[0] + .05
put('foley', SC, ech('scotch.mp3', 1.80, 2.18, .005, .1), -20, .1); ev('SCOTCH_L31', SC, 'sfx/foley', 'Bout de scotch sous les doigts')
# SILENCE 3 : souffle du congelateur + pouce sur le givre/le scotch
put('foley', S3_0 + .05, souffle_froid(1.55, .5, .7), -16, 0.0)
POUCE = S3_0 + .35; put('foley', POUCE, piece(givre(.75), .2), -12, .05)
ev('SILENCE_3', S3_0, 'silence', 'Silence 3 : souffle du congelateur, pouce sur le givre, le piano tient une note', L33)
ev('POUCE_GIVRE_S3', POUCE, 'sfx/foley', 'Le pouce passe sur l ecriture et efface le givre', POUCE + .75)
# L33 : il serre la boite contre lui
put('foley', L33 + .1, froissement(.6, 400, 3000), -20, 0); ev('SERRE_BOITE_L33', L33 + .1, 'sfx/foley', 'Il serre la boite contre sa poitrine')
# L34 : la pile de boites posee sur la table de la mere (dans le trou apres « celle-la »)
gB = trou_apres(mot('celle', 101)[0]); PILE = gB[0] + .1
for k, dt in enumerate([0, .16, .30, .52]):
    put('foley', PILE + dt, piece(choc_plastique(k + 3, rng.uniform(-2, 0)), .35), -6 - 2 * k, -.1 + .08 * k)
ev('PILE_BOITES_L34', PILE, 'sfx/foley', 'La pile de boites posee sur la table (4 chocs)', PILE + .7)
# L36 : il remplit des boites (louche contre le plastique, discret)
for k, w in enumerate(['rempli', 'quatre']):
    t0 = mot(w, 109)[0]; put('foley', t0, piece(choc_plastique(k + 5, -1), .3), -18, .2 - .3 * k)
ev('REMPLIT_L36', mot('rempli', 109)[0], 'sfx/foley', 'Il remplit les boites')
# L37 : cles du petit-fils
gK2 = trou_apres(mot('hein', 113.5)[0]); CLES2 = gK2[0] + .03
put('foley', CLES2, piece(ech('cles.mp3', 0.15, 0.75, .005, .15), .3), -14, -.3); ev('CLES_L37', CLES2, 'sfx/foley', 'Cles de voiture du petit-fils')
# L39 : la porte se ferme (plus douce, sa maison) puis LE clic qui repond au debut
gD = trou_apres(mot('moi', 117.3)[0]); PORTE39 = gD[0] + .03
put('foley', PORTE39, lp(piece(ech('porte_entree_cles.mp3', 0.0, 0.9, .002, .25), .35), 3500), -4, -.1)
ev('PORTE_L39', PORTE39, 'sfx/foley', 'Sa porte d entree se ferme (douce)')
gC2 = trou_apres(mot('pas', 118.9)[0]); CLIC39 = gC2[0] + .12
put('clic', CLIC39, clic_couvercle(), 0.0, .05); ev('CLIC_L39', CLIC39, 'sfx/clic', 'Rappel du CLIC : il ferme sa propre boite (juste apres « Je n en rachèterai pas »)')

# ------------------------------------------------------------------ MUSIQUE : piano (vrais echantillons CC0 d'un vieux piano, TEDAgame)
SAMPLES = {38: 'D2', 45: 'A2', 50: 'D3', 54: 'Fs3', 57: 'A3', 60: 'C4', 62: 'D4', 64: 'E4', 66: 'Fs4', 67: 'G4', 69: 'A4', 71: 'B4',
           73: 'Cs5', 74: 'D5', 76: 'E5', 78: 'Fs5', 81: 'A5'}
HZ = lambda n: 440 * 2 ** ((n - 69) / 12)
PS = {}; ACCORD = {}
for m_, nm in SAMPLES.items():
    x = charge(OV + 'piano_%s.mp3' % nm)
    on = np.where(np.abs(x) > .05 * np.abs(x).max())[0][0]; x = x[max(0, on - int(.004 * SR)):]
    # accordage mesure : partiels 1 a 3 autour de la note nominale
    seg = x[int(.08 * SR):int(1.08 * SR)]; S = np.abs(np.fft.rfft(seg * np.hanning(len(seg)), 16 * len(seg))); f = np.fft.rfftfreq(16 * len(seg), 1 / SR)
    cs = []
    for h in (1, 2, 3):
        f0 = HZ(m_) * h; msk = (f > f0 * 2 ** (-.7 / 12)) & (f < f0 * 2 ** (.7 / 12))
        if msk.any(): fp = f[msk][np.argmax(S[msk])]; cs.append((S[msk].max(), 1200 * np.log2(fp / f0)))
    cs.sort(reverse=True); ACCORD[nm] = round(cs[0][1], 1)
    # bruit de fond des echantillons : on coupe la queue sous -50 dB (porte douce)
    e = env_db(x); g = np.clip((e - (e.max() - 58)) / 8, 0, 1); x = x * uniform_filter1d(g, int(.05 * SR))
    PS[m_] = x / (rms(x[:int(.4 * SR)]) + 1e-12)
_NC = {}
def note(m_, vel, dur, rel=.45):
    s = min(SAMPLES, key=lambda k: (abs(k - m_), k < m_)); nm = SAMPLES[s]
    demi = (m_ - s) - ACCORD[nm] / 100
    key = (m_,)
    if key not in _NC: _NC[key] = pitch(PS[s], demi)
    y = _NC[key].copy()
    L = min(len(y), int((dur + rel + .05) * SR)); y = y[:L]
    t = np.arange(L) / SR; y *= np.where(t < dur, 1, np.exp(-(t - dur) * 6.9 / rel))
    fc = 700 + 5200 * vel ** 2                      # jeu doux = son plus feutre
    y = lp(y, fc, 1) * (vel ** 1.5)
    return y
MUS = np.zeros((N + 8 * SR, 2))
def madd(t, y, p=0.0):
    y = pan2(y, p); i = int(round(t * SR)); MUS[i:i + len(y)] += y[:len(MUS) - i]
def hum(): return rng.normal(0, .008)
NOTES = []
def jouer(t, m_, vel, dur, p=None, rel=.45, tag=''):
    pp = (m_ - 62) / 40 if p is None else p
    madd(t + hum(), note(m_, vel, dur, rel), pp); NOTES.append((round(t, 3), m_, tag))
CH = {'D': [50, 57, 66], 'A/C#': [49, 57, 64], 'Bm': [47, 54, 62], 'G': [43, 50, 59], 'D/F#': [42, 50, 57], 'Em7': [40, 50, 55],
      'Asus4': [45, 52, 62], 'A': [45, 52, 61], 'Dm': [50, 57, 65], 'Gm/Bb': [46, 50, 55], 'Bb': [46, 53, 62], 'Asus4m': [45, 52, 62]}
def mesure(t0, bt, ch, mel, vl, vm, fin_ped):
    """main gauche espacee (basse, quinte, tierce sur les temps 1, 2, 3) + melodie ; pedale tenue jusqu'a fin_ped"""
    halves = ch if isinstance(ch, list) else [(0, ch)]
    for k, (b0, c) in enumerate(halves):
        nb = (halves[k + 1][0] if k + 1 < len(halves) else 4) - b0
        tend = t0 + (b0 + nb) * bt if k + 1 < len(halves) else fin_ped
        n3 = CH[c]
        for j, m_ in enumerate(n3):
            if j < nb: jouer(t0 + (b0 + j) * bt, m_, vl * (1, .8, .72)[j], tend - (t0 + (b0 + j) * bt), rel=.5)
    for b, m_, d in mel:
        jouer(t0 + b * bt + .015, m_, vm, max(d * bt, fin_ped - (t0 + b * bt)) if b + d >= 3.9 else d * bt + .25, p=.18, tag='melodie')

# --- A : majeur, 66 BPM, de L1 a la coupe (porte L21)
BT_A = 60 / 66; BAR_A = 4 * BT_A; A0 = mot('ma')[0] - 0.02
SEC_A = [('D', [(0, 78, 4)]), ('A/C#', [(1, 76, 1), (2, 73, 2)]), ('Bm', [(0, 74, 3), (3, 71, 1)]), ('G', [(0, 71, 2), (2, 69, 2)]),
         ('D/F#', [(0, 69, 1.5), (1.5, 74, .5), (2, 78, 2)]), ('G', [(0, 79, 2), (2, 78, 1), (3, 76, 1)]), ('Em7', [(0, 76, 2), (2, 74, 1), (3, 71, 1)]),
         ([(0, 'Asus4'), (2, 'A')], [(0, 74, 2), (2, 73, 2)]),
         ('D', [(0, 78, 3), (3, 76, 1)]), ('A/C#', [(0, 76, 2), (2, 73, 2)]), ('Bm', [(0, 74, 2), (2, 71, 2)]), ('G', [(0, 71, 4)]),
         ('D/F#', [(0, 69, 4)]), ('Em7', [(2, 67, 2)]), ('Asus4', [(0, 69, 4)]), ('Bm', [])]
for k, (c, mel) in enumerate(SEC_A):
    t0 = A0 + k * BAR_A
    if t0 >= DOOR21: break
    vm = .62 if k < 8 else (.55 if k < 12 else .48); vl = .42 if k < 8 else .36
    mesure(t0, BT_A, c, mel, vl, vm, t0 + BAR_A + .25)
CUT = DOOR21   # coupe NETTE sur l'impact de la porte
ev('MUSIQUE_ENTREE', A0, 'musique', 'Piano seul, re majeur, 66 BPM, notes espacees (entre avec « Ma mere »)')
ev('MUSIQUE_BARRES_A', A0, 'musique', 'Debut de chaque mesure : ' + ', '.join('%.2f' % (A0 + k * BAR_A) for k in range(16) if A0 + k * BAR_A < CUT))
ev('MUSIQUE_COUPE', CUT, 'musique', 'Musique COUPEE NET (resonances comprises) sur l impact de la porte L21. Aucune musique jusqu a L30.')
# --- B : mineur, une seule note sur L30, puis theme lent (54 BPM)
NOTE1 = L30 - .05
jouer(NOTE1, 74, .5, 4.2, p=.1, rel=1.0, tag='note_seule'); jouer(NOTE1, 50, .28, 4.2, p=-.2, rel=1.0)
ev('MUSIQUE_RETOUR_UNE_NOTE', NOTE1, 'musique', 'Une seule note de piano (re) : la musique revient avec L30')
BT_B = 60 / 54; BAR_B = 4 * BT_B; B0 = mot('couvercle', 85.5)[0] - .1
mesure(B0, BT_B, 'Dm', [(0, 77, 3), (3, 76, 1)], .33, .5, B0 + BAR_B + .25)
mesure(B0 + BAR_B, BT_B, 'A/C#', [(0, 76, 2)], .3, .48, S3_0 + .1)
TENUE = S3_0 + .12; jouer(TENUE, 74, .42, L33 - TENUE + .2, p=.1, rel=.8, tag='note_tenue_silence3')
ev('MUSIQUE_THEME_MINEUR', B0, 'musique', 'Theme du debut en re mineur, plus lent (54 BPM)')
ev('MUSIQUE_NOTE_TENUE_S3', TENUE, 'musique', 'Silence 3 : le piano tient une seule note (re)', L33)
B2 = L33 + .02
mesure(B2, BT_B, 'Gm/Bb', [(0, 74, 2), (2, 70, 2)], .3, .45, B2 + BAR_B + .25)
mesure(B2 + BAR_B, BT_B, [(0, 'Asus4m'), (2, 'A')], [(0, 69, 2), (2, 73, 2)], .3, .45, L35 + .3)
# --- C : majeur tres doux (57 BPM) puis derniere note dans le noir
BT_C = 60 / 57; BAR_C = 4 * BT_C; C0 = L35 + .0
SEC_C = [('D', [(0, 78, 4)]), ('A/C#', [(1, 76, 1), (2, 73, 2)]), ('Bm', [(0, 74, 3), (3, 71, 1)]), ('G', [(0, 71, 2), (2, 69, 2)]),
         ([(0, 'Asus4'), (2, 'A')], [(0, 74, 2), (2, 73, 2)])]
FINAL = VFIN + .15
for k, (c, mel) in enumerate(SEC_C):
    t0 = C0 + k * BAR_C; fin = min(t0 + BAR_C + .25, FINAL + .1)
    mesure(t0, BT_C, c, mel, .3, .44, fin)
for m_, vv in [(38, .3), (50, .3), (57, .26), (66, .28), (74, .46)]:
    jouer(FINAL + (0 if m_ != 74 else .03), m_, vv, T - FINAL, rel=1.2, tag='derniere_note' if m_ == 74 else '')
ev('MUSIQUE_MAJEUR_DOUX', C0, 'musique', 'Le theme retrouve le majeur, tres doux (57 BPM)')
ev('MUSIQUE_DERNIERE_NOTE', FINAL, 'musique', 'Derniere note (accord de re, re aigu) qui resonne dans le noir apres la voix', T)
# reverbe de salle legere + coupe nette + fondu final
def ir_salle(seed, rt=2.2):
    r = np.random.default_rng(seed); t = ts(rt)
    ir = lp(r.standard_normal(len(t)), 6000) * np.exp(-6.9 * t / (rt * .5)) + lp(r.standard_normal(len(t)), 2500) * np.exp(-6.9 * t / rt)
    ir[:int(.02 * SR)] = 0; return ir / np.sqrt(np.sum(ir ** 2))
wet = np.stack([fftconvolve(MUS[:, c], ir_salle(20 + c))[:len(MUS)] for c in (0, 1)], 1)
mus = (MUS + .22 * wet)[:N]
k = int(CUT * SR); mus[k:int((NOTE1 - .01) * SR)] = 0; mus[k - int(.006 * SR):k] *= np.linspace(1, 0, int(.006 * SR))[:, None]
mus *= np.clip((T - tt) / 1.2, 0, 1)[:, None] ** .5      # fondu sur les 1,2 dernieres s du fichier (queue naturelle avant)

# ------------------------------------------------------------------ MIXAGE
def lissage(y, att=.03, rel=.35):
    kr = np.exp(-1 / (rel * SR)); e = signal.lfilter([1 - kr], [1, -kr], np.abs(y)); return uniform_filter1d(e, int(.05 * SR))
ve = lissage(voix); ve = np.clip(ve / np.percentile(ve[ve > 1e-4], 90), 0, 1)
def lvl(stem, cible_db):
    r = actif_rms(stem.mean(1), -35, .02); return stem * (RV * 10 ** (cible_db / 20) / r) if r > 0 else stem
mus = lvl(mus, -18.5) * (10 ** (-3.0 * ve / 20))[:, None]
# la derniere note (dans le noir) et la note tenue du silence 3 : un peu plus presentes (pas de voix a ce moment)
mus *= (1 + 1.0 * np.clip((tt - VFIN) / .3, 0, 1) + .6 * ((tt > S3_0) & (tt < L33)))[:, None]
S = dict(STEMS)
S['ambiance'] = S['ambiance'] * (10 ** (-2.0 * ve / 20))[:, None]
def plafond(x, marge=18.5):
    """gain local (fenetres de 0,4 s, pas de 0,2 s) : la piste reste >= marge dB sous la voix partout ou la voix parle,
    sans baisser toute la piste a cause du pire moment"""
    w = int(.4 * SR); h = w // 2; g = np.ones(N); seuil = RV * 10 ** (-12 / 20)
    for it in range(10):
        viol = 0
        for k in range(0, N - w, h):
            rv = rms(voix[k:k + w])
            if rv < seuil: continue
            rm = rms((x[k:k + w] * g[k:k + w, None]).mean(1)) + 1e-12
            d = db(rv) - db(rm)
            if d < marge:
                a, b = max(0, k - h), min(N, k + w + h); g[a:b] = np.minimum(g[a:b], g[a:b] * 10 ** ((d - marge - .3) / 20)); viol += 1
        g = uniform_filter1d(minimum_filter1d(g, int(.1 * SR)), int(.15 * SR))
        if not viol: break
    return x * g[:, None], float(db(g.min()))
mus, MUS_GMIN = plafond(mus)
S['ambiance'], AMB_GMIN = plafond(S['ambiance'])
voix_st = np.stack([voix, voix], 1)
def mesure_ecarts():
    w = int(.4 * SR); res = {'musique': [], 'fond_continu': [], 'tout_sauf_voix': []}
    fond = S['ambiance'] + S['lointain'] + mus; tout = sum(S.values()) + mus
    for k in range(0, N - w, w):
        rv = rms(voix[k:k + w])
        if rv < RV * 10 ** (-12 / 20): continue
        if rms(mus[k:k + w]) > 1e-6: res['musique'].append(db(rv) - db(rms(mus[k:k + w].mean(1)) + 1e-9))
        res['fond_continu'].append(db(rv) - db(rms(fond[k:k + w].mean(1)) + 1e-9))
        res['tout_sauf_voix'].append(db(rv) - db(rms(tout[k:k + w].mean(1)) + 1e-9))
    return {k: {'min': round(min(x), 1), 'p5': round(float(np.percentile(x, 5)), 1), 'mediane': round(float(np.median(x)), 1)} for k, x in res.items()}
for it in range(5):   # garantie mesuree : musique et fond >= 17 dB sous la voix (marge : 18)
    R = mesure_ecarts(); ok = True
    if R['musique']['min'] < 18: mus *= 10 ** ((R['musique']['min'] - 18) / 20); ok = False
    if R['fond_continu']['min'] < 18:
        for kk in ('ambiance', 'lointain'): S[kk] *= 10 ** ((R['fond_continu']['min'] - 18) / 20)
        ok = False
    if ok: break
R = mesure_ecarts()
sfx = sum(S.values()); mix = voix_st + sfx + mus

def ebur(path):
    o = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'ebur128=peak=true:framelog=quiet', '-f', 'null', '-'],
                       capture_output=True, text=True, encoding='utf-8', errors='replace').stderr
    s = o[o.rfind('Summary'):]; g = lambda pat: float(re.search(pat, s).group(1))
    return {'LUFS_integre': g(r'I:\s+(-?[\d.]+) LUFS'), 'LRA': g(r'LRA:\s+(-?[\d.]+) LU'), 'crete_vraie_dBTP': g(r'Peak:\s+(-?[\d.]+) dBFS')}
TMPW = A + '_tmp_mesure.wav'
sf.write(TMPW, mix.astype(np.float32), SR, subtype='FLOAT'); L0 = ebur(TMPW)['LUFS_integre']
G = 10 ** ((-16.0 - L0) / 20); mix *= G; voix_st *= G; sfx *= G; mus *= G
def crete_vraie(x): return float(np.abs(resample_poly(x, 4, 1, axis=0)).max())
def limiteur(x, plafond_db=-1.6):
    thr = 10 ** (plafond_db / 20); a = np.abs(resample_poly(x, 4, 1, axis=0)).max(1)
    a = a[:len(x) * 4].reshape(-1, 4).max(1); g = np.minimum(1, thr / np.maximum(a, 1e-9))
    w = int(.005 * SR) | 1; g = uniform_filter1d(minimum_filter1d(g, w), w); return x * g[:, None], float(1 - g.min()), g
lim_max = 0.0; GLIM = np.ones(N)
for _ in range(3):
    if crete_vraie(mix) <= 10 ** (-1.4 / 20): break
    mix, red, gl = limiteur(mix); lim_max = max(lim_max, red); GLIM *= gl

# ------------------------------------------------------------------ EXPORTS
sf.write(A + 'audio_mix.wav', mix.astype(np.float32), SR, subtype='PCM_24')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', A + 'audio_mix.wav', '-c:a', 'libmp3lame', '-b:a', '192k', A + 'audio_mix.mp3'], check=True)
sf.write(A + 'sfx.wav', sfx.astype(np.float32), SR, subtype='PCM_24')
sf.write(A + 'musique.wav', mus.astype(np.float32), SR, subtype='PCM_24')
sf.write(A + 'voix_traitee.wav', (voix * G).astype(np.float32), SR, subtype='PCM_24')
ev('FIN_VOIX', VFIN, 'voix', 'Fin de la voix (« ...tant qu elle te les reclame »)')
ev('FIN', T, 'fin', 'Fin du fichier audio (voix + 2,5 s)')
EV.sort(key=lambda e: e['t'])
json.dump({'duree_s': round(T, 3), 'sr': SR, 'note': 'temps en secondes depuis le debut de voix_finale.wav / audio_mix.wav',
           'evenements': EV, 'notes_piano': NOTES}, open(A + 'evenements.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ------------------------------------------------------------------ CONTROLE
ctrl = {'duree_mix_s': round(len(mix) / SR, 3), 'duree_voix_s': DUR, 'loudness_wav': ebur(A + 'audio_mix.wav'), 'loudness_mp3': ebur(A + 'audio_mix.mp3'),
        'ecarts_voix_dB': R, 'limiteur_reduction_max_pct': round(100 * lim_max, 1), 'plafond_gain_min_dB': {'musique': round(MUS_GMIN, 1), 'ambiance': round(AMB_GMIN, 1)},
        'echantillons_clippes_wav': int(np.sum(np.abs(mix) >= 0.999)), 'accordage_echantillons_piano_cents': ACCORD}
# voix brute vs traitee : sibilance (5-10 kHz / total) et facteur de crete
def sib(y):
    a = actif_rms(bp(y, 5000, 10000, 4)); return round(db(a) - db(actif_rms(y)), 1)
ctrl['voix'] = {'sibilance_brute_dB': sib(v), 'sibilance_traitee_dB': sib(voix), 'crete_sur_rms_brute_dB': round(db(np.abs(v).max()) - db(actif_rms(v)), 1),
                'crete_sur_rms_traitee_dB': round(db(np.abs(voix).max()) - db(actif_rms(voix)), 1)}
ps = []
for s_ in range(int(np.ceil(T))):
    a, b = s_ * SR, min(N, (s_ + 1) * SR)
    ps.append({'s': s_, 'voix': round(db(rms(voix[a:b] * G)), 1), 'sfx': round(db(rms(sfx[a:b].mean(1))), 1),
               'musique': round(db(rms(mus[a:b].mean(1))), 1), 'mix': round(db(rms(mix[a:b].mean(1))), 1)})
ctrl['par_seconde'] = ps
# placement : detection d'attaque dans la piste du bruitage
verif = []
for e in EV:
    p = e['piste']
    if not p.startswith('sfx/') or e['id'].startswith('AMB_'): continue
    y = S[p.split('/')[1]].mean(1) * G; fr = int(.005 * SR); a = int((e['t'] - .3) * SR); b = int((e['t'] + .25) * SR)
    seg = y[max(0, a):b]; en = np.array([rms(seg[k:k + fr]) for k in range(0, len(seg) - fr, fr)])
    base = np.median(en[:50]) + 1e-9; hit = np.where(en[50:] > 4 * base)[0]
    pic = db(np.abs(y[int(e['t'] * SR): int((e['t'] + .5) * SR)]).max())
    verif.append({'id': e['id'], 't_prevu': e['t'], 't_mesure': round(e['t'] - .3 + (50 + hit[0]) * .005, 3) if len(hit) else None,
                  'crete_dBFS': round(pic, 1), 'voix_dans_les_100ms_dB': round(db(rms(voix[int(e['t'] * SR):int((e['t'] + .1) * SR)] * G)), 1)})
ctrl['attaques'] = verif
# silences voulus : niveaux du mix (aucune musique dans 1 et 2)
def niv(a, b, x): return round(db(rms(x[int(a * SR):int(b * SR)].mean(1) if x.ndim > 1 else x[int(a * SR):int(b * SR)])), 1)
ctrl['silences'] = {'S1_mix': niv(S1[0] + .3, L22 - .05, mix), 'S1_musique': niv(CUT + .01, L22, mus),
                    'T3_musique (doit etre ~-inf)': niv(CUT + .01, NOTE1 - .02, mus),
                    'S2_mix': niv(S2[0] + .1, L30 - .1, mix), 'S3_mix': niv(S3_0 + .1, L33 - .05, mix), 'apres_voix_mix': niv(VFIN + .5, T, mix)}
# intelligibilite : whisper sur la voix seule traitee et sur le mix
try:
    from faster_whisper import WhisperModel
    wm = WhisperModel('small', compute_type='int8')
    nz = lambda s: re.sub(r'[^a-z0-9 ]', ' ', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode()).split()
    ref = open('script_final.md', encoding='utf-8').read()
    lignes = re.findall(r'^\d+\. \*\*(.+?)\*\*', ref, flags=re.M); ref_w = nz(' '.join(lignes))
    out = {}
    for nom, sig in [('voix_seule', voix * G), ('mix', mix.mean(1))]:
        a16 = resample_poly(sig, 160, 441).astype(np.float32)
        seg, _ = wm.transcribe(a16, language='fr', beam_size=5)
        txt = ' '.join(s_.text for s_ in seg); w = nz(txt)
        out[nom] = {'similarite_script': round(difflib.SequenceMatcher(None, ref_w, w).ratio(), 3), 'nb_mots': len(w), 'texte': txt.strip()}
    out['similarite_voix_vs_mix'] = round(difflib.SequenceMatcher(None, nz(out['voix_seule']['texte']), nz(out['mix']['texte'])).ratio(), 3)
    ctrl['whisper'] = out
except Exception as ex:
    ctrl['whisper_erreur'] = str(ex)
json.dump(ctrl, open(A + 'controle.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', A + 'audio_mix.wav', '-lavfi', 'showspectrumpic=s=1600x600:legend=1:scale=log:fscale=log',
                A + 'spectrogramme.png'], check=False)
os.remove(TMPW)
print(json.dumps({k: v_ for k, v_ in ctrl.items() if k not in ('par_seconde',)}, ensure_ascii=False, indent=1))
