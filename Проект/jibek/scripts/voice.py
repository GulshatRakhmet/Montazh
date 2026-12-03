"""Озвучка dikt.txt синтезом Piper (kk_KZ ISSAI) по фразам + тайминги -> assets/audio/voice.wav, timing.json"""
import subprocess, json, wave, re, sys, numpy as np, os
M=sys.argv[1]; SPK=sys.argv[2]; LS=sys.argv[3] if len(sys.argv)>3 else '1.0'
lines=[re.sub(r'^\d+\.\s*','',l.strip()) for l in open('dikt.txt',encoding='utf-8') if l.strip()]
os.makedirs('assets/audio/parts',exist_ok=True)
SR=None; out=[]; tim=[]; t=0.35
def rd(p):
  global SR
  w=wave.open(p); SR=w.getframerate(); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
  nz=np.nonzero(np.abs(a)>0.01)[0]; return a[max(0,nz[0]-200):nz[-1]+800]
for i,l in enumerate(lines):
  sents=[s for s in re.split(r'(?<=[.!?])\s+',l) if s]; st=[]
  for j,s in enumerate(sents):
    p=f'assets/audio/parts/{i}_{j}.wav'
    subprocess.run([sys.executable,'-m','piper','-m',M,'-s',SPK,'--length-scale',LS,'-f',p],input=s.encode(),check=True,capture_output=True)
    a=rd(p); st.append([t,t+len(a)/SR,s]); out.append((t,a)); t+=len(a)/SR+0.28
  tim.append(st); t+=0.32
N=int((t+0.6)*SR); buf=np.zeros(N,np.float32)
for t0,a in out: i=int(t0*SR); buf[i:i+len(a)]+=a
buf=buf/np.abs(buf).max()*0.89
w=wave.open('assets/audio/voice_raw.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((buf*32767).astype(np.int16).tobytes()); w.close()
json.dump({'lines':tim,'dur':N/SR},open('assets/audio/timing_raw.json','w'),ensure_ascii=False,indent=1)
print('dur',N/SR)
