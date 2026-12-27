import numpy as np,wave,subprocess
sr=48000;D=6.0;N=int(D*sr);TM=1.12;R0=2.76;L=.06
def ff(*a):
    r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-y',*a],capture_output=True,text=True)
    if r.returncode: raise SystemExit(r.stderr[-900:])
    return r.stderr
# voice: same pitch, faster, brighter, denser
base=f"afftdn=nr=8:nf=-52,highpass=f=80,atempo={TM},volume=11dB,equalizer=f=300:t=q:w=1:g=-2,"
A=base+"equalizer=f=3400:t=q:w=1:g=3,acompressor=threshold=-20dB:ratio=3:attack=8:release=90:makeup=1.5,deesser=i=0.3,aformat=channel_layouts=stereo"
B=(base+"equalizer=f=170:t=q:w=1:g=2.5,equalizer=f=3400:t=q:w=1:g=4.5,highshelf=f=8500:g=3,acompressor=threshold=-24dB:ratio=5:attack=5:release=70:makeup=2,deesser=i=0.4,aformat=channel_layouts=stereo,asplit=3[d][w][r];"
"[w]adelay=13|21,highpass=f=350,volume=0.24[ww];[r]highpass=f=500,lowpass=f=5200,aecho=0.8:0.75:47|89|141:0.4|0.28|0.18,volume=0.2[rr];[d][ww][rr]amix=inputs=3:normalize=0")
for n,f in(('A',A),('B',B)):
    ff('-ss',str(R0),'-t','6.28','-i','voice/src.bin','-filter_complex','[0:a]'+f+f',loudnorm=I=-15:TP=-1.5:LRA=7,aresample={sr},afade=t=out:st=5.5:d=0.1[o]','-map','[o]',f'voice/v{n}.wav')
r=np.random.default_rng(4);mus=np.zeros((N,2));fx=np.zeros((N,2))
def put(b,x,at,g,p=0):
    i=int(at*sr)
    if i>=N:return
    x=x[:N-i];b[i:i+len(x),0]+=x*g*(1-max(0,p));b[i:i+len(x),1]+=x*g*(1+min(0,p))
u=lambda d:np.arange(int(d*sr))/sr
def pl(f,d,k,h=.35): t=u(d);return (np.sin(2*np.pi*f*t)+h*np.sin(4*np.pi*f*t)+h*.4*np.sin(6*np.pi*f*t))*np.exp(-t*k)*np.clip(t/.003,0,1)
def hiss(d,k): t=u(d);x=np.diff(r.standard_normal(len(t)+1));return x*np.exp(-t*k)
hz=lambda m:440*2**((m-69)/12)
b=60/124
kick=lambda:np.sin(2*np.pi*(48*u(.28)+(1-np.exp(-u(.28)*32))*3.6))*np.exp(-u(.28)*13)
# bouncy quiz groove in A minor, climbing one step per bar with the lift
bars=[(45,[69,72,76,81]),(48,[72,76,79,84]),(50,[74,77,81,86]),(52,[76,80,83,88])]
k=0
while k*b/2<D:
    t=k*b/2;bass,ar=bars[int(k//8)%4]
    if k%2==0 and t>.0: put(mus,kick(),t,.55)
    if k%4==2: put(mus,hiss(.13,34),t,.16);put(mus,pl(190,.12,30),t,.18)
    put(mus,hiss(.04,120),t,.09,.4 if k%2 else -.4)
    put(mus,pl(hz(bass-(0 if k%4!=3 else -7)),.24,9,.6),t,.42)
    if k%8 in(0,3,6): 
        for m in ar[:3]: put(mus,pl(hz(m),.22,14,.2),t,.10)
    put(mus,pl(hz(ar[(k*3)%4]+12),.2,18,.15),t+b/4,.07,(-.5,.5)[k%2]);k+=1
# effects: lift start, soft ticks per floor, 20 badge, arrival bell
import json;T=json.load(open('web/timeline.json'))
def fpos(t):
    a,bb,rr=T['go'],T['arrive'],.9
    if t<=a:return 1
    if t>=bb:return 10
    v=9/(bb-a-rr);w=bb-t
    if t-a<rr:return 1+v*(t-a)**2/2/rr
    if w<rr:return 10-v*w*w/2/rr
    return 1+v*(t-a-rr/2)
last=1
for i in range(int(D*200)):
    f=int(fpos(i/200)+.5)
    if f>last and f<10: put(fx,pl(620+f*38,.07,48),i/200,.16)
    last=max(last,f)
t=u(1.5);x=np.convolve(r.standard_normal(len(t)),np.ones(9)/9,'same')*np.sin(np.pi*np.clip(t/1.5,0,1))**2;put(fx,x,T['go']-.15,.22)
for j,m in enumerate((84,88,91)): put(fx,pl(hz(m),.5,8,.2),T['home']+j*.055,.15,(-.4,0,.4)[j])
for j,m in enumerate((88,84)): put(fx,pl(hz(m),1.1,4,.25),T['arrive']-.02+j*.2,.24)
for n in 'AB':
    w=wave.open(f'voice/v{n}.wav');v=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2)/32768;V=np.zeros((N,2));i=int(L*sr);v=v[:N-i];V[i:i+len(v)]=v
    e=np.convolve(np.abs(V).mean(1),np.ones(4800)/4800,'same');duck=(1-.45*np.clip(e/.06,0,1))[:,None]
    rms=lambda y:np.sqrt((y**2).mean())
    m=mus/rms(mus)*rms(V)*10**(-(17 if n=='A' else 14)/20)*duck;f=fx*.55
    o=V+m+f;o*=(np.clip((D-np.arange(N)/sr)/.12,0,1))[:,None];o=np.tanh(o*1.0/.97)*.97 if abs(o).max()>.97 else o
    print(n,'peak %.2f'%abs(o).max(),'voice-over-music dB %.1f'%(20*np.log10(rms(V)/rms(m))),'voice-over-fx dB %.1f'%(20*np.log10(rms(V)/rms(f))))
    q=wave.open(f'mix{n}.wav','wb');q.setnchannels(2);q.setsampwidth(2);q.setframerate(sr);q.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());q.close()
