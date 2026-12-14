# Assemble boites.html (dans LA_FACTURE_3D/depot/outils/ville/) a partir des morceaux boites_*.js
# + donnees : sous-titres mot par mot (texte du script, temps des mots whisper de timing.json alignes par difflib).
import json, re, os, unicodedata, difflib
ICI = os.path.dirname(os.path.abspath(__file__))
VILLE = os.path.join(ICI, '..', 'LA_FACTURE_3D', 'depot', 'outils', 'ville')
T = json.load(open(os.path.join(ICI, 'timing.json'), encoding='cp1252'))

# (debut de la ligne en s = debut de son 1er mot dans timing.json, texte exact du script)
LIGNES = [
 (0.00, "Ma mère ne m'a jamais dit « je t'aime »."),
 (2.86, "Elle me donnait des boîtes."),
 (4.36, "Quand j'ai quitté la maison, chaque dimanche soir, elle me remplissait un sac."),
 (8.04, "Couscous. Gratin. Soupe aux lentilles."),
 (10.48, "Quatre boîtes."),
 (11.48, "Et sur le pas de la porte, toujours la même phrase :"),
 (13.88, "« Et tu me rends mes boîtes, hein ! »"),
 (15.50, "Je ne les rendais jamais."),
 (17.00, "Chez moi, elles s'empilaient au fond du congélateur. Bleues, vertes, rouges… une qui fermait plus."),
 (23.20, "Après, il y a eu le travail. Une femme. Un fils."),
 (27.42, "Je venais un dimanche sur deux. Puis un par mois."),
 (30.24, "Au téléphone, elle ne me demandait jamais quand je venais."),
 (32.96, "Elle disait juste : « Tu as encore mes boîtes, tu sais. »"),
 (35.74, "Je riais. ‹ Oui, maman. La prochaine fois. ›"),
 (39.24, "Et le sac devenait plus léger. Trois boîtes. Puis deux."),
 (42.74, "Je me disais qu'elle vieillissait. Qu'elle cuisinait moins."),
 (45.50, "Le dernier dimanche, je suis resté vingt minutes. J'étais pressé."),
 (48.76, "Dans le sac, il n'y avait plus qu'une boîte. Couvercle bleu."),
 (52.02, "Sa main tremblait un peu. Je n'ai pas regardé."),
 (54.42, "« Et tu me rends mes boîtes. »"),
 (55.92, "Je n'ai même pas répondu."),
 (59.40, "Elle est morte un mardi."),
 (61.04, "En vidant sa cuisine, j'ai ouvert ses placards."),
 (64.16, "Pas une seule boîte."),
 (65.60, "Ses restes, elle les gardait dans des bols. Sous une assiette retournée."),
 (69.44, "Elle ne cuisinait pas moins."),
 (70.94, "Elle n'avait plus de boîtes. C'est moi qui les avais toutes."),
 (73.68, "Elle aurait pu en racheter. Elle ne l'a jamais fait."),
 (76.44, "« Rends-moi mes boîtes »… ça voulait dire « reviens »."),
 (81.65, "Le soir, au fond de mon congélateur, j'ai retrouvé la dernière."),
 (85.95, "Couvercle bleu. Un bout de scotch. Son écriture."),
 (89.75, "« Soupe. Pour mon fils. Mange chaud. »"),
 (94.36, "Sa dernière boîte. Elle me l'avait donnée quand même."),
 (97.64, "Le lendemain, je lui ai rapporté toutes ses boîtes. Toutes. Sauf celle-là."),
 (103.10, "Aujourd'hui, j'ai soixante ans. Mon fils vient le dimanche. Quand il peut."),
 (108.32, "Ce soir, je lui ai rempli quatre boîtes."),
 (110.90, "Et sur le pas de la porte, je me suis entendu dire : « Et tu me rends mes boîtes, hein ! »"),
 (115.26, "Il a levé les yeux au ciel. Exactement comme moi."),
 (118.44, "Je n'en rachèterai pas."),
 (119.84, "Alors si ta mère te donne des boîtes… rapporte-les. Tant qu'elle te les réclame."),
]
FIN_VOIX = 124.0
# fins de parole avant un silence (pour ne pas laisser le sous-titre pendant le silence)
FINS = {20: 57.1, 28: 79.35, 31: 92.55, 33: 101.8, 39: FIN_VOIX}

def norm(w):
    w = unicodedata.normalize('NFD', w.lower())
    w = ''.join(c for c in w if unicodedata.category(c) != 'Mn')
    return re.sub(r"[^a-z0-9]", '', w)

# mots whisper fusionnes ("m" + "'a", "rends" + "-moi")
W = []
for w, a, b in T['mots']:
    if w in ('«', '»', '?', '!', '»?') and W:
        W[-1][2] = b; continue
    if w in ('«', '»', '?'):
        continue
    if W and (w.startswith("'") or w.startswith('-')):
        W[-1] = [W[-1][0] + w, W[-1][1], b]; continue
    W.append([w, a, b])

def jetons(txt):
    J = '\x01'
    t = txt.replace('« ', '«' + J).replace(' »', J + '»').replace('‹ ', '‹' + J).replace(' ›', J + '›').replace(' :', J + ':')
    return [x.replace(J, '\u00a0') for x in t.split(' ') if x]

mots, lignes = [], []
for i, (d, txt) in enumerate(LIGNES):
    f = FINS.get(i, LIGNES[i + 1][0] if i + 1 < len(LIGNES) else FIN_VOIX)
    lignes.append({'id': 'L%d' % (i + 1), 'd': d, 'f': f, 'txt': txt})
    ws = [w for w in W if d - 0.05 <= w[1] < f - 0.02]
    tk = jetons(txt)
    A = [norm(x) for x in tk]; B = [norm(w[0]) for w in ws]
    tm = [None] * len(tk)
    for blk in difflib.SequenceMatcher(None, A, B, autojunk=False).get_matching_blocks():
        for k in range(blk.size):
            tm[blk.a + k] = ws[blk.b + k][1]
    # mots non trouves : interpolation lineaire
    tm[0] = tm[0] if tm[0] is not None else d
    for k in range(len(tk)):
        if tm[k] is None:
            j = k
            while j < len(tk) and tm[j] is None: j += 1
            t1 = tm[j] if j < len(tk) else f - 0.15
            t0 = tm[k - 1]
            for q in range(k, j): tm[q] = t0 + (t1 - t0) * (q - k + 1) / (j - k + 1)
    # citations : « » = la mere (ambre italique) ; ‹ › = le fils (italique blanc)
    q = 0
    for k, w in enumerate(tk):
        if w.startswith('«'): q = 1
        if w.startswith('‹'): q = 2
        aff = w.replace('‹ ', '« ').replace(' ›', ' »').replace('‹', '«').replace('›', '»')
        cit = q
        if i == 0: cit = 2 if q else 0          # « je t'aime » : pas la mere
        mots.append({'w': aff, 't': round(max(d, min(f - 0.05, tm[k])), 3), 'l': i, 'q': cit})
        if w.endswith('»') or w.endswith('».') or w.endswith('»…') or w.endswith('›') or '».' in w: q = 0
for k in range(1, len(mots)):
    if mots[k]['l'] == mots[k - 1]['l'] and mots[k]['t'] < mots[k - 1]['t'] + 0.04:
        mots[k]['t'] = round(mots[k - 1]['t'] + 0.04, 3)

# groupes : coupe a la ponctuation forte, au changement de citation ou a 4 mots
groupes, cur = [], []
for k, w in enumerate(mots):
    if cur and (w['l'] != mots[cur[-1]]['l'] or (w['q'] != mots[cur[-1]]['q'] and w['q'] != 0 and mots[cur[-1]]['q'] == 0)):
        groupes.append(cur); cur = []
    cur.append(k)
    if re.search(r'[.!?»…:]$', w['w']) or (re.search(r',$', w['w']) and len(cur) >= 3) or len(cur) >= 4:
        groupes.append(cur); cur = []
if cur: groupes.append(cur)
G = []
for gi, g in enumerate(groupes):
    l = mots[g[0]]['l']
    nxt = mots[groupes[gi + 1][0]]['t'] if gi + 1 < len(groupes) and mots[groupes[gi + 1][0]]['l'] == l else lignes[l]['f'] + 0.25
    G.append({'k': g, 't0': mots[g[0]]['t'], 't1': round(nxt, 3)})

DATA = {'mots': mots, 'groupes': G, 'lignes': lignes, 'finVoix': FIN_VOIX, 'duree': 126.6,
        'quotes': [(m['w'], m['t']) for m in mots if m['q'] == 1]}
tete = '''<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;background:#000;overflow:hidden}canvas{display:block}
#sub{position:absolute;text-align:center;pointer-events:none;font-family:"Segoe UI Black","Arial Black",Arial,sans-serif;font-weight:900;color:#fff;line-height:1.14}
#sub span{display:inline-block;margin:0 .13em}
#sub span.m{font-family:Georgia,"Times New Roman",serif;font-style:italic;font-weight:700;color:#ffb454}
#sub span.f{font-family:Georgia,"Times New Roman",serif;font-style:italic;font-weight:700}
</style></head><body><div id="sub"></div>
<script type="importmap">{"imports":{"three":"/moteur_three/vendor/three.module.min.js"}}</script>
<script type="module">
import * as THREE from 'three';
window.onerror=(m,s,l,c,e)=>{window.erreur=String(m)+' @'+l+':'+c};
'''
ordre = ['boites_moteur.js', 'boites_objets.js', 'boites_perso.js', 'boites_decor.js', 'boites_tail.js']
corps = ''.join('\n// ----- %s -----\n' % f + open(os.path.join(VILLE, f), encoding='utf-8').read() for f in ordre)
html = tete + 'const DATA=' + json.dumps(DATA, ensure_ascii=False) + ';\ntry{\n' + corps + '\n}catch(e){window.erreur=String(e)+" "+(e.stack||"");console.error(e)}\n</script></body></html>\n'
open(os.path.join(VILLE, 'boites.html'), 'w', encoding='utf-8').write(html)
json.dump(DATA, open(os.path.join(ICI, 'soustitres.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('boites.html ok :', len(mots), 'mots,', len(G), 'groupes')
