import numpy as np,wave,sys
S=48000;D=28.5;N=int(S*D);out=np.zeros((N,2));rng=np.random.default_rng(2)
w=wave.open(sys.argv[1]);a=np.frombuffer(w.readframes(-1),'<i2').reshape(-1,2)/32768
m=a[int(72.01*S):][:N].copy();m=np.pad(m,((0,N-len(m)),(0,0)))
F=np.fft.rfft(m,axis=0);f=np.fft.rfftfreq(N,1/S)[:,None];low=np.fft.irfft(F/(1+(f/650)**4),N,axis=0)
t=np.arange(N)/S;st=lambda s:np.clip((t-s)/.5,0,1)
k=(.12*st(6)+.23*st(13.4)+.65*st(20.8))[:,None]
out+=(low*(1-k)*.62+m*k*.62)*np.minimum(1,t/.05)[:,None]
def add(at,s,g,pan=0):
    i=max(0,int(at*S));s=s[:N-i];out[i:i+len(s)]+=s[:,None]*g*np.array([1-pan,1+pan])
T=lambda d:np.arange(int(d*S))/S
def bell(f,d=1.3):
    q=T(d);return sum(np.sin(2*np.pi*f*r*q)*np.exp(-q*(3+2*r))/r**1.3 for r in(1,2.76,5.4))*np.minimum(1,q/.002)
def wh(d,c):
    q=T(d);y=np.fft.rfft(rng.standard_normal(len(q)));f=np.fft.rfftfreq(len(q),1/S);y=np.fft.irfft(y*np.exp(-(np.log2(np.maximum(f,1)/c)*1.2)**2),len(q));return y/abs(y).max()*np.sin(np.pi*q/d)**2
for s,e,P,c,n in((0,6,2.4,700,[523,659,784]),(8.4,13.4,2.0,900,[587,740,880]),(15.8,20.8,1.6,1150,[523,659,784,1047,1319,1568])):
    z=e-P/2
    while z>s+.3: add(z-P*.16,wh(P*.32,c),.2);z-=P/2
    q=T(.4);add(e,np.sin(2*np.pi*(60*q+6*(1-np.exp(-q*35))))*np.exp(-q*10),.4)
    for i,h in enumerate(n):add(e+i*.07,bell(h),.2)
for i in range(18):add(21+i*.06,bell(1046.5*2**([0,2,4,7,9][i%5]/12+i//5*.25),.6),.03)
out/=max(1,abs(out).max()/.95)
o=wave.open(sys.argv[2],'w');o.setnchannels(2);o.setsampwidth(2);o.setframerate(S);o.writeframes((out*32767).astype('<i2').tobytes())
print([round(float(np.sqrt((out[int(x*S):int((x+.4)*S)]**2).mean())),3) for x in(1,4,7,12,15,19,22,25,27.5,28.1)])
