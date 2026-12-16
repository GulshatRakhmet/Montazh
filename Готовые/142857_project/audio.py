# Дауыс (паузалар қысқартылған) + жұмсақ ambient + SFX → final.wav
import json,subprocess,sys,numpy as np,wave
SRC,OUT=sys.argv[1],sys.argv[2]
C=json.load(open('cuts.json'));T=json.load(open('timeline.json'));A=T['A']
SR=48000
raw=subprocess.run(['ffmpeg','-v','error','-i',SRC,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
v=np.frombuffer(raw,np.float32).copy()
parts=[]
for a,b in C['keep']:
    seg=v[int(a*SR):int(b*SR)].copy();n=min(len(seg)//2,int(.012*SR))
    if n>0: seg[:n]*=np.linspace(0,1,n);seg[-n:]*=np.linspace(1,0,n)
    parts.append(seg)
voice=np.concatenate(parts)
N=int((A['total']+0.3)*SR);voice=np.pad(voice,(0,max(0,N-len(voice))))[:N]
t=np.arange(N)/SR
# --- ambient pad ---
def note(m):return 440*2**((m-69)/12)
CH=[[57,64,67,71,76],[53,60,64,69,72],[48,55,64,67,71],[55,62,67,71,74]]  # Am9, Fmaj7, Cmaj7, G
pad=np.zeros(N);L=8.0
for k in range(int(N/SR/L)+2):
    ch=CH[k%4];s0=k*L-1.5
    i0,i1=max(0,int(s0*SR)),min(N,int((s0+L+3)*SR))
    if i0>=i1:continue
    tt=t[i0:i1]-s0;env=np.clip(tt/2.5,0,1)*np.clip((L+3-tt)/3,0,1)
    for m in ch:
        f=note(m-12)
        for d in(-.18,.18):pad[i0:i1]+=env*np.sin(2*np.pi*f*(1+d/100)*tt+m)*(.5 if m<60 else .35)
    pad[i0:i1]+=env*.5*np.sin(2*np.pi*note(ch[0]-24)*tt)
# жұмсақ сүзгі (бір полюсті LPF)
def lpf(x,fc,hp=0):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);H=1/(1+(f/fc)**4)
    if hp:H*=1/(1+(hp/np.maximum(f,1))**4)
    return np.fft.irfft(X*H,len(x))
pad=lpf(pad,1300)
pad*=1+.25*np.sin(2*np.pi*.07*t)
pad=pad/np.max(np.abs(pad))*0.055
pad*=np.clip(t/2,0,1)*np.clip((A['total']-t)/2.5,0,1)
# --- SFX ---
rng=np.random.default_rng(7);sfx=np.zeros(N)
def at(x,s,g):
    i=int(s*SR);
    if i<0 or i>=N:return
    j=min(N,i+len(x));sfx[i:j]+=x[:j-i]*g
def whoosh(d=.55):
    n=int(d*SR);x=rng.standard_normal(n);tt=np.arange(n)/n
    lo=lpf(x,500,150);hi=lpf(x,2600,900);m=np.sin(np.pi*tt)
    y=lo*(1-tt)+hi*tt
    return y/np.max(np.abs(y))*m**2*.9
def click():
    n=int(.03*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*2600*tt)*np.exp(-tt*260)*.8+rng.standard_normal(n)*np.exp(-tt*600)*.25
def pop():
    n=int(.14*SR);tt=np.arange(n)/SR;f=420+500*np.exp(-tt*40);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*28)
def sparkle():
    n=int(1.0*SR);y=np.zeros(n)
    for k in range(9):
        s=int(rng.uniform(0,.45)*SR);f=rng.uniform(2500,5200);tt=np.arange(n-s)/SR
        y[s:]+=np.sin(2*np.pi*f*tt)*np.exp(-tt*9)*.35
    return y
def impact():
    n=int(1.6*SR);tt=np.arange(n)/SR;f=38+40*np.exp(-tt*6)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*2.6)*1.0+rng.standard_normal(n)*np.exp(-tt*25)*.25
W=whoosh();Ck=click();Pp=pop();Sp=sparkle();Im=impact()
for k in ['n1111','n7777','kyzyk','main','x2','shenber','x3','x4','x5','x6','ozger','qyzygy','d17','d27','other','x8pre','add1','round2','x9','x10','sqpre','sq','split','sum','cyc','cta','x14','big','q']:
    at(W,A[k]-.15,.10)
at(W,A['emes']+.3,.10)
for i in range(6):at(Ck,A['main']+.15+i*.2+.75,.10)
for m,k,key,dr,*o in [[2,2,'x2res',2.35],[3,1,'x3res',1.8],[4,4,'x4res',1.5],[5,5,'x5',.55,.6],[6,3,'x6',.55,.65]]:
    ts=A[key]+(o[0] if o else 0)
    for j in range(6):at(Ck,ts+dr*j/6,.09)
    at(Pp,ts+dr,.13)
for r in range(6):at(Ck,A['ozger']+.1+r*.17,.07)
for j in range(6):at(Ck,A['d17']+.35+j*.42,.08)
for j in range(6):at(Ck,A['other']+1.2+j*.12,.06)
for j in range(7):at(Ck,A['x8res']+j*.06,.06)
for k in ['p1','p2','p3','p4','pa','pb','one','x9','x10','x14res','same17','res1','big']:at(Pp,A[k],.13)
for k,o in [('x9',1.3),('x10',1.3),('x14',0)]:at(Pp,A[k]+o,.12)
for k,o in [('same',0),('six9',0),('same17',0),('six9b',.5),('res1',0),('cycword',0),('sumres',.25),('cta',.4),('x14res',1.4),('main',1.4),('x7res',.2)]:at(Sp,A[k]+o,.16)
for k,g in [('main',.22),('x7res',.42),('q',.22),('sumres',.4),('x14res',.2),('x8res',.18)]:at(Im,A[k]-.03,g)
# ducking: дауыс бар жерде музыка мен SFX сәл төмен
env=np.convolve(np.abs(voice),np.ones(int(.25*SR))/int(.25*SR),'same');env=env/ (env.max()+1e-9)
duck=1-.45*np.clip(env*4,0,1)
mix=voice/np.max(np.abs(voice))*.82+pad*duck+sfx*(.6+.4*duck)
mix=np.tanh(mix*1.05)/np.tanh(1.05)
wf=wave.open(OUT,'w');wf.setnchannels(1);wf.setsampwidth(2);wf.setframerate(SR);wf.writeframes((np.clip(mix,-1,1)*32000).astype(np.int16).tobytes());wf.close()
print('ok',N/SR)
