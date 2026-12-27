import subprocess,re,json,numpy as np,wave
S='/tmp/claude-0/s/797254821165/scratchpad/';R=S+'voice/raw.bin'
def ff(*a): 
    r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-y',*a],capture_output=True,text=True)
    if r.returncode: raise SystemExit(r.stderr[-1500:])
    return r.stderr
o=ff('-i',R,'-vn','-af','silencedetect=n=-38dB:d=0.25','-f','null','-')
st=[float(x) for x in re.findall(r'silence_start: (-?[\d.]+)',o)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
seg=[];p=None
for s,e in zip(st,en):
    if p is not None: seg.append([p-.07,s+.11])   # keep breath edges / word tails
    p=e
GAP=.10; TEMPO=1.12
ff('-i',R,'-vn','-ac','1','-ar','48000',S+'voice/m.wav')
w=wave.open(S+'voice/m.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)
out=[];m=[];t=0
for a,b in seg:
    c=x[int(a*48000):int(b*48000)].copy();n=480;c[:n]*=np.linspace(0,1,n);c[-n*2:]*=np.linspace(1,0,n*2)
    m.append([a,b,t/TEMPO]);out+=[c,np.zeros(int(GAP*48000),np.float32)];t+=len(c)/48000+GAP
y=np.concatenate(out).astype(np.int16)
q=wave.open(S+'voice/cut.wav','wb');q.setnchannels(1);q.setsampwidth(2);q.setframerate(48000);q.writeframes(y.tobytes());q.close()
fx=("[0:a]afftdn=nr=10:nf=-50,highpass=f=85,atempo=%s,volume=12dB,"
"equalizer=f=320:t=q:w=1.1:g=-2.5,equalizer=f=160:t=q:w=1:g=1.5,equalizer=f=3600:t=q:w=1:g=3,highshelf=f=9000:g=2.5,"
"acompressor=threshold=-22dB:ratio=3.5:attack=6:release=90:makeup=2,deesser=i=0.35,aformat=channel_layouts=stereo,asplit=3[d][a][r];"
"[a]adelay=11|19,highpass=f=300,volume=0.16[dbl];"
"[r]highpass=f=350,lowpass=f=6500,aecho=0.8:0.7:23|37|53|71:0.35|0.28|0.2|0.13,volume=0.13[rv];"
"[d][dbl][rv]amix=inputs=3:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=7,aresample=48000[o]")%TEMPO
ff('-i',S+'voice/cut.wav','-filter_complex',fx,'-map','[o]',S+'voice/pro.wav')
json.dump({'seg':m,'tempo':TEMPO,'dur':t/TEMPO},open(S+'voice/map.json','w'))
print('dur',t/TEMPO)
for a,b,c in m: print(f'{a:.2f}-{b:.2f} -> {c:.2f}-{c+(b-a)/TEMPO:.2f}')
print(ff('-i',S+'voice/pro.wav','-af','ebur128=peak=true:framelog=quiet','-f','null','-')[-330:])
