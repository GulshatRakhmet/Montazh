"""Фон: эмбиент-пад, ветер, рамочный барабан, свуши на сменах кадров. -> assets/audio/music.wav"""
import numpy as np, wave, json, re
SR=48000
tj=json.loads(re.search(r'=(\{.*\});',open('timing.js',encoding='utf-8').read()).group(1))
DUR=tj['dur']; N=int(SR*DUR); T=np.arange(N)/SR; rng=np.random.default_rng(3)
hz=lambda m:440*2**((m-69)/12)
def lp(x,a):
  y=np.empty_like(x); s=0.
  for i in range(0,len(x)):
    s+=a*(x[i]-s); y[i]=s
  return y
def lpf(x,fc):
  # быстрый однополюсный через FFT-маску
  F=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(F/(1+(f/fc)**4),len(x))
mus=np.zeros((N,2))
# пад: D фригийский, смена аккорда по сценам
S=tj['s']+[DUR]
chords=[[38,45,50,53],[38,45,50,57],[39,46,51,55],[38,45,50,54],[41,48,53,57],[38,44,50,53],[38,45,50,57]]
for i in range(7):
  a,b=S[i],S[i+1]+1.2; n0,n1=int(a*SR),min(N,int(b*SR)); t=np.arange(n1-n0)/SR
  e=np.minimum(1,t/1.2)*np.minimum(1,(b-a-t)/1.2).clip(0)
  for k,m in enumerate(chords[i]):
    for d,pan in ((-0.07,0.3),(0.07,0.7)):
      f=hz(m)*(1+d/100); s=(np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t+.5)+.12*np.sin(6*np.pi*f*t))*e*(0.22 if k else 0.3)
      mus[n0:n1,0]+=s*(1-pan); mus[n0:n1,1]+=s*pan
mus[:,0]=lpf(mus[:,0],1400); mus[:,1]=lpf(mus[:,1],1400)
# ветер
w=rng.standard_normal(N); w=lpf(w,500)*(0.5+0.5*np.sin(2*np.pi*T/7.3))**2
wind_gain=np.where((T>S[1])&(T<S[2]),1.0,0.35)
mus[:,0]+=w*wind_gain*.9; mus[:,1]+=np.roll(w,4000)*wind_gain*.9
# рамочный барабан (мягкий), с 2-й сцены до 6-й
drum=np.zeros(N); kick=np.exp(-np.arange(int(.35*SR))/SR*14)*np.sin(2*np.pi*70*np.arange(int(.35*SR))/SR*(1-np.arange(int(.35*SR))/SR*0.8))
bt=60/84
t=S[1]
while t<S[6]:
  for off,g in ((0,1),(bt*1.5,.55),(bt*2,.75),(bt*3,.4)):
    i=int((t+off)*SR)
    if i+len(kick)<N: drum[i:i+len(kick)]+=kick*g
  t+=bt*4
mus[:,0]+=drum*.55; mus[:,1]+=drum*.55
# свуши на сменах кадров
for s in S[1:7]:
  L=int(.9*SR); n=rng.standard_normal(L); env=np.sin(np.linspace(0,np.pi,L))**2
  sw=lpf(n,2500)*env; i=int((s-.45)*SR)
  if i>0: mus[i:i+L,0]+=sw*1.6; mus[i:i+L,1]+=sw*1.6
# колокольчик в начале и конце
for s in (0.25,S[6]+.4):
  L=int(2.5*SR); tt=np.arange(L)/SR; b=sum(np.sin(2*np.pi*hz(86)*r*tt)*a for r,a in ((1,1),(2.76,.4),(5.4,.2)))*np.exp(-tt*2.2)
  i=int(s*SR); mus[i:i+L,0]+=b*.25; mus[i:i+L,1]+=b*.25
fo=int(1.5*SR); mus[-fo:]*=np.linspace(1,0,fo)[:,None]
mus/=np.abs(mus).max()
with wave.open('assets/audio/music.wav','wb') as f:
  f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mus*0.8*32767).astype(np.int16).tobytes())
print('ok',DUR)
