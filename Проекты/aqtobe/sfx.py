import numpy as np,wave,subprocess
from scipy.signal import butter,sosfilt
S='/tmp/claude-0/s/797254821165/scratchpad/';sr=48000;D=34.6;N=int(D*sr);r=np.random.default_rng(3);t=np.arange(N)/sr
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x,axis=0)
mix=np.zeros((N,2))
nz=lambda n:r.standard_normal((n,2))
def seg(a,b,f=.4): return np.clip((t-a)/f,0,1)*np.clip((b-t)/f,0,1)
night=np.maximum.reduce([seg(-1,2.95),seg(13.1,27.0),seg(27.8,40)]);
wind=bp(nz(N),120,600)*(.6+.4*np.sin(t*.9))[:,None];hum=bp(nz(N),45,170)
mix+=wind/wind.std()*.0065*(.5+.5*night)[:,None]+hum/hum.std()*.012*night[:,None]
def put(x,at,g,pan=0):
    i=int(at*sr)
    if x.ndim==1:x=np.stack([x*(1-max(0,pan)),x*(1+min(0,pan))],1)
    j=max(0,-i);i=max(0,i);x=x[j:j+N-i];mix[i:i+len(x)]+=x*g
for k,a in enumerate((.3,14.2,16.6,18.9,21.9,24.9,29.4,32.2)): # cars passing
    n=int(2.4*sr);x=bp(nz(n),200,1400);u=np.linspace(-1,1,n);e=np.exp(-(u*3)**2);p=(u if k%2 else -u)*.7;x=x/x.std()*e[:,None];x[:,0]*=1-p;x[:,1]*=1+p;put(x,a-1.2,.013)
def whoosh(at,g,up=True,d=.8):
    n=int(d*sr);u=np.linspace(0,1,n);o=np.zeros((n,2));x=nz(n)
    for c,(lo,hi) in enumerate(((200,600),(600,1600),(1600,4200))):
        w=np.exp(-((u-(.35+.13*c if up else .6-.13*c))/.16)**2)[:,None];y=bp(x,lo,hi);o+=y/y.std()*w*(1,.8,.45)[c]
    put(o,at-.2,g)
for c in(2.78,8.57,13.0,17.6,20.95,23.9,26.85): whoosh(c,.030)
whoosh(27.72,.045,d=1.1)
def tone(f,d,dec): u=np.arange(int(d*sr))/sr;return np.sin(2*np.pi*f*u)*np.exp(-u*dec)*np.clip(u/.004,0,1)
for a in(8.57,12.71,17.19,20.73,23.43): put(tone(880,.5,11)+.5*tone(1318,.5,13),a+.05,.026)
for k in range(20): put(bp(nz(int(.03*sr)),1800,6000)*np.linspace(1,0,int(.03*sr))[:,None]**2,.02+k*.075+r.uniform(-.015,.015),.03)
put(tone(1174,.35,12),1.95,.03)
u=np.arange(int(3.2*sr))/sr;x=bp(nz(len(u)),40,240);put(x/x.std()*(np.sin(np.pi*u/3.2)**1.2)[:,None],8.9,.022)     # city rises
for k in range(12): put(tone(170+r.uniform(-30,40),.16,30),9.1+k*.2,.035,r.uniform(-.7,.7))
for k,f in enumerate((1046,1318,1568,2093,2637)): put(tone(f,1.6,3.2),20.95+k*.07,.014,(-.6,.5,-.3,.6,0)[k])       # bloom shimmer
u=np.arange(int(1.6*sr))/sr;put(np.sin(2*np.pi*(38*u+30*(1-np.exp(-u*9))/9))*np.exp(-u*3.2),27.78,.16)                 # reveal hit
for k,f in enumerate((523,659,784,1046)): put(tone(f,2.4,1.7),27.85+k*.05,.017,(-.5,.5,-.2,.2)[k])
for k in range(13): put(bp(nz(int(.025*sr)),2000,6000)*np.linspace(1,0,int(.025*sr))[:,None]**2,31.9+k/14,.022)
mix*=np.clip((D-t)/.4,0,1)[:,None]
w=wave.open(S+'voice/pro.wav');v=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2)/32768;V=np.zeros((N,2));V[:min(N,len(v))]=v[:N]
o=V+mix*1.25;print('peak',abs(o).max(),'voice-sfx dB',20*np.log10(V.std()/mix.std()))
q=wave.open(S+'mix.wav','wb');q.setnchannels(2);q.setsampwidth(2);q.setframerate(sr);q.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());q.close()
