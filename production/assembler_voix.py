# Assemble la voix finale des Boites : 5 prises ElevenLabs + silences voulus (script L21, L29, L32). Sorties : voix_finale.wav, mots_global.json, silences.json
import subprocess, json
M=json.load(open("mots.json",encoding="utf-8"))
# (fichier, debut, fin, silence apres, etiquette)
S=[("voix/p1.mp3",0,22.5,0.7,"T1 L1-L9"),
   ("voix/p2.mp3",0,33.9,2.3,"T2 L10-L21 | SILENCE 1"),
   ("voix/p3.mp3",0,19.95,2.3,"T3 L22-L29 | SILENCE 2"),
   ("voix/p4.mp3",0,10.9,1.6,"T4a L30-L32 | SILENCE 3"),
   ("voix/p4.mp3",10.95,18.6,1.3,"T4b L33-L34"),
   ("voix/p5.mp3",0,20.9,2.6,"T5 L35-L40")]
t=0.0; fl=[]; ins=[]; words=[]; sil=[]
for i,(f,a,b,p,lab) in enumerate(S):
    ins+=["-ss",str(a),"-to",str(b),"-i",f]
    fl.append(f"[{i}]aresample=44100,aformat=channel_layouts=mono,afade=in:d=0.01,afade=out:st={b-a-0.05:.3f}:d=0.05,apad=pad_dur={p}[s{i}]")
    for w,s,e in M[f]:
        if a-0.02<=s<b: words.append([w,round(t+s-a,2),round(t+e-a,2)])
    sil.append({"apres":lab,"voix_debut":round(t,2),"voix_fin":round(t+b-a,2),"silence_fin":round(t+b-a+p,2)})
    t+=b-a+p
fc=";".join(fl)+";"+"".join(f"[s{k}]" for k in range(len(S)))+f"concat=n={len(S)}:v=0:a=1[o]"
subprocess.run(["ffmpeg","-v","error","-y",*ins,"-filter_complex",fc,"-map","[o]","voix_finale.wav"],check=True)
dur=float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0","voix_finale.wav"]))
json.dump({"duree_voix":dur,"parties":sil,"mots":words},open("timing.json","w",encoding="utf-8"),ensure_ascii=False,indent=1)
print("duree",round(dur,1)); [print(x) for x in sil]
