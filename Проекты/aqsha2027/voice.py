# Дауысты дайындау: үзіліс қысқарту, сәл жылдамдату; timing.json жазады
import sys,json,subprocess,re,numpy as np
from scipy.signal import lfilter,butter,sosfilt
src,out=sys.argv[1:3]; SR=48000; TARGET=60.0; BREAK=2.4; TAIL=1.3; LEAD=.10
raw=subprocess.run(["ffmpeg","-v","error","-i",src,"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout
x=np.frombuffer(raw,np.float32).astype(float)
log=subprocess.run(["ffmpeg","-hide_banner","-i",src,"-af","silencedetect=n=-38dB:d=0.25","-f","null","-"],capture_output=True,text=True).stderr
sil=list(zip(map(float,re.findall(r"silence_start: ([\d.]+)",log)),map(float,re.findall(r"silence_end: ([\d.]+)",log))))
# --- кесу
S0,S1=1.27-LEAD,74.244+.12
def keepcap(cap):
    segs=[];c=S0
    for u,v in sil:
        if u<S0 or v>S1: continue
        if v-u>cap: segs.append((c,u+cap*.45)); c=v-cap*.55
    segs.append((c,S1)); return segs
segs=keepcap(.28); sp=sum(q-p for p,q in segs); tempo=sp/(TARGET-BREAK-TAIL)
brk=42.938+.28*.45
F=int(.004*SR);parts=[];brk_pos=None;pos=0;tab=[]
for p,q in segs:
    c=x[int(p*SR):int(q*SR)].copy(); r=np.linspace(0,1,F); c[:F]*=r; c[-F:]*=r[::-1]
    tab.append([p,q,pos/SR]); parts.append(c); pos+=len(c)
    if abs(q-brk)<.01: brk_pos=pos/SR
v=np.concatenate(parts).astype(np.float32)
z=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-af",f"atempo={tempo:.6f}","-f","f32le","-"],input=v.tobytes(),capture_output=True).stdout,np.float32)
bi=int(brk_pos/tempo*SR); z=np.concatenate([z[:bi],np.zeros(int(BREAK*SR)),z[bi:]]); n=int(TARGET*SR); z=np.pad(z,(0,max(0,n-len(z))))[:n]
# студиялық өңдеу: гүрілді кесу, айқындық, жылтырлық, де-эссер, жұмсақ компрессор (тембр/биіктік өзгермейді)
chain="highpass=f=80,equalizer=f=280:t=q:w=1:g=-2.5,equalizer=f=160:t=q:w=1:g=1.5,equalizer=f=3800:t=q:w=1:g=2,highshelf=f=10000:g=2.5,deesser=i=0.35,acompressor=threshold=-26dB:ratio=3:attack=8:release=140:makeup=2:knee=6"
z=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-af",chain,"-f","f32le","-"],input=z.astype(np.float32).tobytes(),capture_output=True,check=True).stdout,np.float32); z=np.pad(z,(0,max(0,n-len(z))))[:n]
z.astype(np.float32).tofile(out)
json.dump(dict(tab=tab,tempo=tempo,brk=brk_pos/tempo,BREAK=BREAK,dur=TARGET),open("timing.json","w"))
print("tempo",round(tempo,3),"speech",round(sp,2),"break at",round(brk_pos/tempo,2),"len",len(v)/SR/tempo)
