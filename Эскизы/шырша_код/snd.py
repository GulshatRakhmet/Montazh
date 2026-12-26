import numpy as np,wave
S=48000;D=81.6;N=int(S*D);out=np.zeros((N,2));rng=np.random.default_rng(1)
w=wave.open('mus/a.wav');a=np.frombuffer(w.readframes(-1),'<i2').reshape(-1,2)/32768
c=int(46.49*S);J=24*S;x=int(.02*S);r=np.linspace(0,1,2*x)[:,None]
m=np.concatenate([a[:c-x],a[c-x:c+x]*np.cos(r*np.pi/2)+a[c+J-x:c+J+x]*np.sin(r*np.pi/2),a[c+J+x:]])
p=int(4.6*S)-int(.02*S);m=m[:N-p];out[p:p+len(m)]+=m*.62
def add(t,s,g):
    i=int(t*S);s=s[:N-i];out[i:i+len(s)]+=(s*g)[:,None]
def T(d):return np.arange(int(d*S))/S
def bell(f,d=1.2):
    t=T(d);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(3+2*k))/k**1.3 for k in(1,2.76,5.4))*np.minimum(1,t/.002)
for t,f in((2.4,392),(3.4,440),(4.4,523.25)):
    q=T(.5);add(t,np.sin(2*np.pi*(55*q+9*(1-np.exp(-q*30))))*np.exp(-q*9),.55);add(t,bell(f),.3)
for i in range(22):add(4.62+i*.055,bell(1046.5*2**([0,2,4,7,9][i%5]/12+i//5*.25),.7),.035)
add(5.8,bell(2093,1.6),.09)
def wh(d):
    q=T(d);n=rng.standard_normal(len(q));y=np.zeros_like(n);k=np.fft.rfft(n);f=np.fft.rfftfreq(len(n),1/S);y=np.fft.irfft(k*np.exp(-((np.log2(np.maximum(f,1)/900))**2)),len(n));y/=abs(y).max();return y*np.sin(np.pi*q/d)**2
for i in range(11):add(7.6+6.6*i,wh(1.0),.10)
for i,f in enumerate((523.25,659.25,784,1046.5)):add(77.9+i*.16,bell(f),.11)
out/=max(1,abs(out).max()/.95)
o=wave.open('snd.wav','w');o.setnchannels(2);o.setsampwidth(2);o.setframerate(S);o.writeframes((out*32767).astype('<i2').tobytes())
