# Музыка + SFX (өзіміз синтездедік, авторлық құқық таза) + дауыс → audio.wav
import sys,json,subprocess,wave,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000; vf,out=sys.argv[1:3]
v=np.fromfile(vf,np.float32).astype(float); N=len(v); E=json.load(open('events.json')); TT=E['TT'];TN=E['TN']; T0=TT['B'][0]+.1
rng=np.random.default_rng(1); T=lambda d:np.arange(int(d*SR))/SR
def flt(x,f,k,o=2): return sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
music=np.zeros((N+SR*3,2)); sfx=np.zeros_like(music)
def put(b,x,t,g=1,pan=0):
    i=int(t*SR); 
    if i<0 or i>=N: return
    b[i:i+len(x),0]+=x*g*np.cos((pan+1)*np.pi/4)*1.2; b[i:i+len(x),1]+=x*g*np.sin((pan+1)*np.pi/4)*1.2
hz=lambda m:440*2**((m-69)/12)
def pluck(m,d=.5):
    t=T(d);f=hz(m); return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*14)+.18*np.sin(2*np.pi*3.93*f*t)*np.exp(-t*30))*np.exp(-t*7)*np.minimum(1,t/.003)
def bell(m,d=.9):
    t=T(d);f=hz(m); return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*2.76*f*t)*np.exp(-t*9)+.25*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*18))*np.exp(-t*5.5)
def pad(ms,d):
    t=T(d);x=sum(sum(np.sin(2*np.pi*hz(m)*(1+e)*t+k)/(1) for k,e in enumerate((-.002,.002))) for m in ms); return x*np.minimum(1,np.minimum(t/.15,(d-t)/.2))
t=T(.28);kick=np.sin(2*np.pi*(48*t+ (110/30)*(1-np.exp(-t*30))))*np.exp(-t*13)
t=T(.16);clap=flt(rng.standard_normal(len(t)),[900,5000],'band')*np.exp(-t*26); t=T(.05);hat=flt(rng.standard_normal(len(t)),7500,'high')*np.exp(-t*80)
def bass(m,d=.42):
    t=T(d);return np.tanh(1.6*np.sin(2*np.pi*hz(m)*t))*np.minimum(1,np.minimum(t/.006,(d-t)/.05))
# --- музыка: 120 BPM, C-G-Am-F
bt=.5; ch=[(48,[60,64,67]),(43,[59,62,67]),(45,[60,64,69]),(41,[60,65,69])]; arp=[0,2,1,2,0,1,2,1]
b=0
while T0+b*bt<N/SR-1.6:
    t0=T0+b*bt; c=ch[(b//4)%4]; F=TT['F'][0]<=t0<TN['f12']; DZ=TN['dz']<=t0<TT['H'][0]; BR=TN['br']<=t0<TN['dz']; full=not F and not DZ
    if b%4==0: put(music,pad(c[1],2.05),t0,.030)
    if full: put(music,kick,t0,.42); put(music,hat,t0+bt/2,.10,.3); put(music,hat,t0+bt*.75,.05,-.3)
    if full and b%2==1: put(music,clap,t0,.16)
    if F and b%2==0: put(music,kick,t0,.22)
    if DZ and b%4==0: put(music,kick,t0,.4)
    if not F:
        put(music,bass(c[0]),t0,.10)
        if full: put(music,bass(c[0]+(12 if b%2 else 0),.2),t0+bt*.5,.07)
    for h in range(2):
        n=c[1][arp[(b*2+h)%8]]+12
        if not DZ or h==0: put(music,pluck(n),t0+h*bt/2,.10 if full else .06,.35*(-1)**h)
    if b%8 in(3,6) and full: put(music,bell(c[1][2]+24,.8),t0+bt*.5,.03,-.4)
    b+=1
end=T0+b*bt
for i,n in enumerate((60,64,67,72)): put(music,bell(n+12,2),end+i*.06,.07); 
put(music,kick,end,.5);put(music,bass(36,1),end,.12)
# кіріспе: құпия, тыныш
d=T0; t=T(d); dr=(np.sin(2*np.pi*55*t)+.5*np.sin(2*np.pi*82.4*t))*np.minimum(1,t/.4)*.07; put(music,dr,0)
for i in range(int(d/.5)): put(music,pluck((69,72)[i%2],.3),.25+i*.5,.035)
r=flt(rng.standard_normal(int(.7*SR)),[600,6000],'band')*np.linspace(0,1,int(.7*SR))**3; put(music,r,T0-.7,.16)
# --- SFX
def coin(p=1):
    t=T(.35);return (np.sin(2*np.pi*2093*p*t)*np.exp(-t*22)+np.r_[np.zeros(int(.055*SR)),(np.sin(2*np.pi*3136*p*t)*np.exp(-t*13))[:-int(.055*SR)]])
def sweep(d,a,b_):
    n=int(d*SR);x=rng.standard_normal(n);y=np.zeros(n);H=1024;w=np.hanning(H*2)
    for i in range(0,n-2*H,H):
        f=a*(b_/a)**(i/n);X=np.fft.rfft(x[i:i+2*H]*w);q=np.fft.rfftfreq(2*H,1/SR);y[i:i+2*H]+=np.fft.irfft(X*np.exp(-(np.log((q+1)/f)/.5)**2))
    return y*np.sin(np.pi*np.linspace(0,1,n))**1.5
wh=sweep(.45,500,3800);wh/=abs(wh).max(); ri=sweep(.8,300,6000);ri/=abs(ri).max()
t=T(.12);pop=np.sin(2*np.pi*(380*t+2200*t*t))*np.exp(-t*34); t=T(.03);tick=np.sin(2*np.pi*1900*t)*np.exp(-t*160)
t=T(.13);flip=flt(rng.standard_normal(len(t)),[1500,7000],'band')*np.exp(-t*32); t=T(.9);boom=np.sin(2*np.pi*(42*t+3*(1-np.exp(-t*18))))*np.exp(-t*5)
for tm,k,g in E['EV']:
    if k=='coin': put(sfx,coin(rng.choice([1,1.06,.94])),tm,.10*g,rng.uniform(-.3,.3))
    elif k=='coins': [put(sfx,coin(rng.uniform(.85,1.25)),tm+j*.055+rng.uniform(0,.03),.055*g,rng.uniform(-.7,.7)) for j in range(12)]
    elif k=='whoosh': put(sfx,wh,tm-.18,.16*g)
    elif k=='rise': put(sfx,ri,tm-.3,.17*g)
    elif k=='pop': put(sfx,pop,tm,.24*g)
    elif k=='tick': put(sfx,tick,tm,.16*g)
    elif k=='flip': put(sfx,flip,tm,.15*g)
    elif k=='ding': put(sfx,bell(88),tm,.09*g)
    elif k=='boom': put(sfx,boom,tm,.38*g)
    elif k=='win': [put(sfx,bell(n),tm+j*.07,.075*g,(-1)**j*.3) for j,n in enumerate((79,84,88,91))]
    elif k=='note': put(sfx,bell([72,74,76,79,81,84,86,88,91][int(g)],.5),tm,.11);put(sfx,pop,tm,.12)
# реверб (сәл)
ir=rng.standard_normal(int(.5*SR))*np.exp(-T(.5)*11);ir/=np.sqrt((ir**2).sum())
for bus,a in((music,.12),(sfx,.16)):
    for c in(0,1): bus[:,c]+=a*fftconvolve(bus[:,c],ir)[:len(bus)]
music,sfx=music[:N],sfx[:N]
# дауыс: тек деңгей (тембр өзгермейді)
act=np.abs(v)>.01; vr=np.sqrt((v[act]**2).mean()); v=v*(.215/vr); a=np.abs(v); lim=np.minimum(1,.85/np.maximum(a,1e-9)); 
from scipy.ndimage import minimum_filter1d,uniform_filter1d
v=v*uniform_filter1d(minimum_filter1d(lim,480),480)
# студиялық жұмсақ реверб (стерео), дауыстың өзі ортада
def room(k):
    r=np.random.default_rng(k); q=flt(r.standard_normal(int(.7*SR))*np.exp(-T(.7)*8),[250,6000],'band'); q/=np.sqrt((q**2).sum()); return np.r_[np.zeros(int(.018*SR)),q]
amt=np.where(np.arange(N)<T0*SR,.13,.075); amt=uniform_filter1d(amt,int(.2*SR)); wet=np.stack([fftconvolve(v*amt,room(k))[:N] for k in(5,6)],1)
env=uniform_filter1d((np.abs(v)>.012).astype(float),int(.25*SR)); env=np.minimum(1,env*2.5); env=uniform_filter1d(env,int(.12*SR))
mg=(1-.62*env)[:,None]; sg=(1-.30*env)[:,None]
mus=music*mg*.46; sf=sfx*sg*.68; x=v[:,None]+wet+mus+sf
fd=int(.35*SR); x[-fd:]*=np.linspace(1,0,fd)[:,None]
x=np.tanh(x*1.05)/1.05*.97
sp=env>.9; db=lambda q:20*np.log10(np.sqrt((q**2).mean())+1e-9)
print('дауыс dB',round(db(v[sp]),1),'музыка дауыс астында',round(db(mus[sp]),1),'sfx',round(db(sf[sp]),1),'peak',round(abs(x).max(),2))
wv=wave.open(out,'wb');wv.setnchannels(2);wv.setsampwidth(2);wv.setframerate(SR);wv.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());wv.close()
