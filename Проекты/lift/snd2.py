import numpy as np,wave,subprocess,json,re
sr=48000;TL=json.load(open('web/tl2.json'));SH=[tuple(x) for x in json.load(open('shots.json'))];D=TL['D'];N=int(D*sr);segs=TL['segs'];T0,T1=TL['tm']
O=lambda r:next((c+max(0,r-a)/1.12 for a,b,c in segs if r<b),segs[-1][2]+(r-segs[-1][0])/1.12)
S={n:(a,b) for n,a,b in SH}
def ff(*a):
    r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-y',*a],capture_output=True,text=True)
    if r.returncode: raise SystemExit(r.stderr[-900:])
def rd(f): w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,w.getnchannels())/32768
# voice "B": processed as one take (no timer hole), then laid onto the timeline
ff('-i','voice/src.bin','-ac','1','-ar',str(sr),'-c:a','pcm_s16le','voice/m48.wav');x=rd('voice/m48.wav')[:,0];parts=[];pos=[];t=0
for a,b,c in segs:
    y=x[int(a*sr):int(b*sr)].copy();n=480;y[:n]*=np.linspace(0,1,n);y[-2*n:]*=np.linspace(1,0,2*n);pos.append((t/1.12,len(y)/sr/1.12));parts+=[y,np.zeros(int(.4*sr))];t+=len(y)/sr+.4
w=wave.open('voice/j.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.concatenate(parts)*32767).astype(np.int16).tobytes());w.close()
ff('-i','voice/j.wav','-filter_complex',"[0:a]afftdn=nr=8:nf=-52,highpass=f=80,atempo=1.12,volume=11dB,equalizer=f=300:t=q:w=1:g=-2,equalizer=f=170:t=q:w=1:g=2.5,equalizer=f=3400:t=q:w=1:g=4.5,highshelf=f=8500:g=3,acompressor=threshold=-24dB:ratio=5:attack=5:release=70:makeup=2,deesser=i=0.4,aformat=channel_layouts=stereo,asplit=3[d][w][r];[w]adelay=13|21,highpass=f=350,volume=0.24[ww];[r]highpass=f=500,lowpass=f=5200,aecho=0.8:0.75:47|89|141:0.4|0.28|0.18,volume=0.2[rr];[d][ww][rr]amix=inputs=3:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=7,aresample=48000[o]",'-map','[o]','-c:a','pcm_s16le','voice/jB.wav')
v=rd('voice/jB.wav');V=np.zeros((N,2))
for (p,d),(a,b,c) in zip(pos,segs):
    y=v[int(p*sr):int((p+d+.3)*sr)].copy();k=int(.06*sr);y[-k:]*=np.linspace(1,0,k)[:,None];i=int(c*sr);y=y[:N-i];V[i:i+len(y)]+=y
rng=np.random.default_rng(4);mus=np.zeros((N,2));fx=np.zeros((N,2))
def put(b,x,at,g,p=0):
    i=int(at*sr)
    if i>=N or i<0:return
    x=x[:N-i];b[i:i+len(x),0]+=x*g*(1-max(0,p));b[i:i+len(x),1]+=x*g*(1+min(0,p))
u=lambda d:np.arange(int(d*sr))/sr
hz=lambda m:440*2**((m-69)/12)
def pl(f,d,k,h=.35): t=u(d);return (np.sin(2*np.pi*f*t)+h*np.sin(4*np.pi*f*t)+h*.4*np.sin(6*np.pi*f*t))*np.exp(-t*k)*np.clip(t/.003,0,1)*np.clip((d-t)/.01,0,1)
def nz(d,sm=1): n=int(d*sr);x=rng.standard_normal(n+1);return np.diff(x) if sm==1 else np.convolve(x[:n],np.ones(sm)/sm,'same')*sm**.5*.6
hiss=lambda d,k:nz(d)*np.exp(-u(d)*k)
def whoosh(at,g=.16,d=.55): put(fx,nz(d,7)*np.sin(np.pi*np.clip(u(d)/d,0,1))**2,at-d*.4,g)
kick=pl0=np.sin(2*np.pi*(48*u(.28)+(1-np.exp(-u(.28)*32))*3.6))*np.exp(-u(.28)*13)
A=[(45,[69,72,76,81]),(48,[72,76,79,84]),(50,[74,77,81,86]),(52,[76,80,83,88])];M=[(45,[69,72,76,81]),(41,[69,72,77,81]),(38,[69,74,77,81]),(40,[68,71,76,80])];J=[(48,[72,76,79,84]),(53,[72,77,81,84]),(55,[74,79,83,86]),(48,[76,79,84,88])]
def groove(a,b,ch,bpm=124,dr=1,ar=1,pad=0):
    q=60/bpm/2;k=0
    while a+k*q<b-.02:
        t=a+k*q;bs,c=ch[(k//8)%4]
        if dr:
            if k%2==0: put(mus,kick,t,.55*dr)
            if k%4==2: put(mus,hiss(.13,34),t,.16*dr);put(mus,pl(190,.12,30),t,.18*dr)
            put(mus,hiss(.04,120),t,.09*dr,.4 if k%2 else -.4)
        put(mus,pl(hz(bs-(-7 if k%4==3 else 0)),.24,9,.6),t,.42)
        if ar:
            if k%8 in(0,3,6):
                for m in c[:3]: put(mus,pl(hz(m),.22,14,.2),t,.10)
            put(mus,pl(hz(c[(k*3)%4]+12),.2,18,.15),t+q/2,.07*ar,(-.5,.5)[k%2])
        if pad and k%8==0:
            for m in c[:3]:
                d=min(8*q,b-t);e=u(d);put(mus,np.sin(2*np.pi*hz(m-12)*e)*np.sin(np.pi*e/d)**.6,t,.09*pad)
        k+=1
groove(0,S['guard'][0],A);groove(S['guard'][0],S['rain'][0],M,124,.7,.4);groove(S['rain'][0],S['enter'][0],M,100,0,.3,1)
groove(S['enter'][0],S['quiz'][0],A);groove(S['quiz'][0],T0,M,110,.6,.3,.7)
groove(S['night'][0],S['short'][0],M,96,0,.3,1);groove(S['short'][0],S['umb'][0],M,118,.7,.6);groove(S['umb'][0],S['laugh'][0],A,124,1,1);groove(S['laugh'][0],D-.5,J,128)
for m in(48,72,76,79,84): put(mus,pl(hz(m),1.2,3.5,.3),D-.55,.16)
# timer: tick-tock, tension rising; kept as music level since her voice is silent there
tk=np.zeros((N,2));_m=mus
for i in range(10):
    for j,f in((0,1250),(.5,900)): put(tk,pl(f,.06,70,.5),T0+i+j,.20 if j==0 else .11)
    put(tk,pl(hz(33+(i//3)),.8,4,.7),T0+i,.16)
    if i>=7: put(tk,pl(hz(88),.16,22,.2),T0+i,.10);put(tk,pl(hz(88),.12,26,.2),T0+i+.25,.06)
for j,m in enumerate((76,72,67)): put(tk,pl(hz(m),.6,6,.5),T1+j*.13,.17)
# --- effects: only on meaningful moments
bell=lambda t,g=.24:[put(fx,pl(hz(m),1.1,4,.25),t+j*.2,g) for j,m in enumerate((88,84))]
pop=lambda t,g=.15:[put(fx,pl(hz(m),.4,9,.2),t+j*.055,g,(-.4,0,.4)[j]) for j,m in enumerate((84,88,91))]
click=lambda t:put(fx,pl(1500,.05,90,.6),t,.3)
def ticks(a,b,A_,B_):
    r=.9;vv=(B_-A_)/(b-a-r);last=A_
    for i in range(int(a*200),int(b*200)):
        t=i/200;w=b-t;q=t-a;f=A_+vv*q*q/2/r if q<r else B_-vv*w*w/2/r if w<r else A_+vv*(q-r/2)
        if int(f+.5)>last: last=int(f+.5);put(fx,pl(600+last*30,.06,55),t,.13)
ticks(.45,O(8.3),1,10);pop(O(3.5));bell(O(8.3))
ticks(S['up20'][0]+.15,O(34.45),1,20);bell(O(34.45));ticks(S['ride2'][0]+.02,S['ride2'][1]-.35,1,20);bell(S['ride2'][1]-.4,.2)
def steps(n,hzs,s0=0):
    a,b=S[n];t=a+.08
    while t<b-.1: put(fx,pl(150,.07,45)+.25*nz(.07,3)*np.exp(-u(.07)*60),t,.17);t+=hzs
steps('exit',.24);steps('enter',.26);steps('home',.24);steps('bye',.28)
for n in('exit','guard','rain','quiz','night','umb','laugh','sunny'): whoosh(S[n][0])
def noise_bed(a,b,g,lo): 
    d=b-a;e=np.clip(u(d)/.4,0,1)*np.clip((d-u(d))/.4,0,1);put(fx,nz(d,lo)*e,a,g,.2);put(fx,nz(d,lo)*e,a,g,-.2)
noise_bed(S['rain'][0]-.1,S['enter'][1],.05,3)
th=u(1.8);put(fx,nz(1.8,160)*np.exp(-th*2.2)*np.clip(th/.03,0,1),O(23.75),1.0)
for t in(20.3,20.8,21.3): put(fx,pl(110,.12,28),O(t),.35)
click(O(37.8));pop(O(39.2),.13);put(fx,pl(300,.35,8,.8),O(32.5),.12);click(O(61.4));whoosh(O(63.2),.14,1.2)
pop(O(66.33),.12);click(O(70.75));put(fx,pl(180,.4,8,.9),O(76.6),.16);put(fx,pl(150,.5,8,.9),O(76.95),.16);click(O(79.9));pop(O(87.25),.17);click(O(92.7));bell(O(92.75),.2)
HIT=O(100.42)
for f,k,g in((620,22,.5),(1430,30,.3),(2380,40,.18),(210,18,.4)): put(fx,pl(f,.3,k,.1),HIT,g)          # ceramic knock
for f,k,g in((560,26,.35),(1300,34,.2)): put(fx,pl(f,.25,k,.1),HIT+.38,g)
sp_=nz(.5,3)*np.exp(-u(.5)*8)*np.clip(u(.5)/.02,0,1);put(fx,sp_,HIT+.08,.35)
for j in range(14): put(fx,pl(rng.uniform(420,1100),.05,55,.2),HIT+.12+rng.uniform(0,.6),.13)
# recorded CC0 sounds (freesound 859265 laugh, 584913 stairs)
def load(n):
    ff('-i',f'laugh/{n}.mp3','-ac','1','-ar',str(sr),'-c:a','pcm_s16le',f'laugh/{n}.wav');return rd(f'laugh/{n}.wav')[:,0]
real=np.zeros((N,2));L=load('859265')
def cut(x,a,b,f=.04): y=x[int(a*sr):int(b*sr)].copy();k=int(f*sr);y[:k]*=np.linspace(0,1,k);y[-k:]*=np.linspace(1,0,k);return y/np.sqrt((y[abs(y)>.05*abs(y).max()]**2).mean())
G=O(99.45);put(real,cut(L,7.8,10.7),O(98.25),1.0);put(real,cut(L,14.75,18.6),HIT-.95,.8);put(real,cut(L,.15,2.35),O(106.2),.55)
st_=load('584913');e_=np.convolve(abs(st_),np.ones(960)/960,'same');pk_=[];z=e_[:int(44*sr)].copy()
while len(pk_)<14: i=int(z.argmax());pk_.append(i);z[max(0,i-int(.4*sr)):i+int(.4*sr)]=0
grains=[]
for i in pk_:
    y=st_[max(0,i-int(.05*sr)):i+int(.19*sr)].copy();n=len(y);y*=np.clip(np.arange(n)/480,0,1)*np.clip((n-np.arange(n))/(.08*sr),0,1);grains.append(y/abs(y).max())
stp=np.zeros((N,2))
for n in('stairs','stairs2'):
    a_,b_=S[n];k=0
    while (t:=a_+(k+.5)*.34/1.3)<b_-.05: y=grains[k%14];put(stp,y,t-.05,1.0 if k%2 else .85,.12 if k%2 else -.12);k+=1
pop(O(110.25)+.15,.16)
lv=lambda y:np.sqrt((y**2).mean());e=np.convolve(np.abs(V).mean(1),np.ones(4800)/4800,'same');vr=np.sqrt((V[e>.02]**2).mean());duck=(1-.42*np.clip(e/.06,0,1))[:,None]
fxr=lambda y:np.sqrt((y[np.abs(y).max(1)>1e-3]**2).mean())
m=mus/fxr(mus)*vr*10**(-15/20)*duck;f=fx/fxr(fx)*vr*10**(-19/20);k=tk/fxr(tk)*vr*10**(-10/20)
rl=real*vr*10**(-11/20)*(1+.9*(1-np.clip(e/.04,0,1)))[:,None];ss=stp/fxr(stp)*vr*10**(-12/20);print('laugh %.1f steps %.1f'%(20*np.log10(fxr(rl)/vr),20*np.log10(fxr(ss)/vr)));o=V+m+f+k+rl+ss;o*=np.clip((D-np.arange(N)/sr)/.25,0,1)[:,None];pk=abs(o).max();o=np.where(abs(o)>.8,np.sign(o)*(.8+.17*np.tanh((abs(o)-.8)/.17)),o)
print('peak %.2f'%pk,'fx vs voice %.1f dB'%(20*np.log10(fxr(f)/vr)),'music %.1f'%(20*np.log10(fxr(m)/vr)),'voice in timer hole %.4f'%abs(V[int((T0+.4)*sr):int((T1)*sr)]).max())
q=wave.open('mixF.wav','wb');q.setnchannels(2);q.setsampwidth(2);q.setframerate(sr);q.writeframes((o*32767).astype(np.int16).tobytes());q.close()
