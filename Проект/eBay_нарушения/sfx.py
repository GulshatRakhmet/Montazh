import numpy as np,wave
sr=48000;T=194.0;o=np.zeros(int(T*sr));rng=np.random.default_rng(1)
def add(t,y,g): i=int(t*sr);y=y[:len(o)-i];o[i:i+len(y)]+=y*g
def pop(f=520): t=np.arange(int(.16*sr))/sr;return np.sin(2*np.pi*(f*t+260*t*t))*np.exp(-t*28)*np.minimum(t/.004,1)
def click(): t=np.arange(int(.05*sr))/sr;return np.sin(2*np.pi*1500*t)*np.exp(-t*120)*np.minimum(t/.001,1)
def ding(f=880): t=np.arange(int(.7*sr))/sr;return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*2*t))*np.exp(-t*6.5)*np.minimum(t/.006,1)
def low(): t=np.arange(int(.35*sr))/sr;return np.sin(2*np.pi*(230*t-120*t*t))*np.exp(-t*9)*np.minimum(t/.01,1)
def wh():
    n=int(.45*sr);x=np.fft.rfft(rng.standard_normal(n));f=np.fft.rfftfreq(n,1/sr);x*=np.exp(-((np.log(f+1)-np.log(900))/.6)**2);y=np.fft.irfft(x,n);y/=abs(y).max();return y*np.hanning(n)
G=.055
for t in(.1,4.8,15.8,28.5,38.95,44.4,68.4,83.5,99.6,108.4,115.9,136,153.55,166.7,181.45):add(t,wh(),G*1.1)
for t in(2.3,14.7,66.3,82.1,125,178.6):add(t,low(),G*1.7)
for t in(24.82,25.2,25.62,43.2,77.8,98.55,126.4,*[182+i*.85 for i in range(6)]):add(t,pop(),G)
for t in(88.2,91.6,92.7,142.95,150.95):add(t,click(),G*1.2)
for t in(9.2,93.4,152.5,187.6):add(t,ding(),G*.8)
w=wave.open('sfx.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes())
