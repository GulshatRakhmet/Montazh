import numpy as np,wave,json,re
sr=48000;M=json.load(open('map.json'));T=300.6;VE=M['voice_end']
def q(t):
    if t>338.87:return VE+t-338.87
    for a,b,o in M['segs']:
        if t<a:return M['lead']+o/1.1
        if t<=b:return M['lead']+(o+t-a)/1.1
    return VE
N=int(T*sr);src=open('../sfx.py').read();o=np.zeros(N);ns={}
code=src[src.index('def pop'):src.index('G=.055')];rng=np.random.default_rng(1);exec(code)
def add(t,y,g): i=int(q(t)*sr);y=y[:max(0,N-i)];o[i:i+len(y)]+=y*g
G=.055
for t in(3.0,20.8,45.9,81.6,118,135.1,182.1,211,253.9,282.6,307.5,338.95):add(t,wh(),G*1.1)
for t in(26,26.4,169.7,229.1,232.55,234.15,235.85,287):add(t,low(),G*1.6)
for t in(36.9,38.3,73.7,77.6,78.6,79.4,166.6,167.5,230.05,*[339.6+i*.8 for i in range(5)]):add(t,pop(),G)
for t in(141.3,149.7):add(t,click(),G*1.2)
for t in(64.2,68.4,168.1,180.1,240.3,335.3,348.2):add(t,ding(),G*.7)
# фон: жұмсақ аккордтар
P=np.zeros((N,));ch=[(196,246.9,293.7,392),(164.8,196,246.9,329.6),(130.8,196,261.6,329.6),(146.8,220,293.7,370)];L=8.0
for k in range(int(T/L)+1):
    n=int((L+3)*sr);t=np.arange(n)/sr;env=np.minimum(t/2.5,1)*np.clip((L+3-t)/3,0,1);y=sum(np.sin(2*np.pi*f*d*t+i)*a for i,f in enumerate(ch[k%4]) for d,a in((1,.5),(1.003,.5),(2,.12)))*env
    for j in range(8):
        f=ch[k%4][[0,2,1,3,2,1,3,2][j]]*2;m=int(1.6*sr);s=int(j*sr);tt=np.arange(m)/sr;y[s:s+m]+=1.1*np.sin(2*np.pi*f*tt)*np.exp(-tt*3.2)*np.minimum(tt/.01,1)
    i=int(k*L*sr);y=y[:N-i];P[i:i+len(y)]+=y
P/=np.sqrt((P**2).mean());tt=np.arange(N)/sr;P*=np.minimum(tt/2,1)*np.clip((T-tt)/3,0,1)
w=wave.open('vn.wav');v=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16)/32768
V=np.zeros(N);s=int(.6*sr);V[s:s+len(v)]=v
rv=np.sqrt((v[abs(v)>.02]**2).mean());g=10**(-28/20)*rv
gain=np.where(tt>VE+.3,1.9,1.0);gain=np.convolve(gain,np.ones(sr)/sr,'same')
mix=V+o*.63+P*g*gain
print('voice rms',20*np.log10(rv),'music rel -28dB; peak',abs(mix).max(),'VE',VE)
x=wave.open('mix.wav','wb');x.setnchannels(1);x.setsampwidth(2);x.setframerate(sr);x.writeframes((np.clip(mix,-1,1)*32767).astype(np.int16).tobytes())
print(q(211),q(243.5))
