import wave,numpy as np,json
SP=1.10; LEAD=0.6; TAIL=12.0
W=wave.open('v48.wav');sr=48000;x=np.frombuffer(W.readframes(W.getnframes()),dtype=np.int16)/32768
h=480;d=20*np.log10(np.sqrt((x[:len(x)//h*h].reshape(-1,h)**2).mean(1)+1e-12))
low=np.convolve(d,np.ones(5)/5,'same')<-31
rem=[(0,7.24),(79.80,80.31),(141.32,141.86),(144.98,145.55),(147.55,148.08),(150.60,150.97),(161.50,164.17),(186.30,186.93),(217.80,221)]
# shorten pauses
i=0;n=len(low)
while i<n:
    if low[i]:
        j=i
        while j<n and low[j]: j+=1
        a,b=i/100,j/100
        if not any(a<q and b>p for p,q in rem):
            keep=.36 if b-a>.45 else .30
            if b-a>keep+.04: c=(b-a-keep); rem.append((a+keep*.6,a+keep*.6+c))
        i=j
    i+=1
rem.sort();L=len(x)/sr;keep=[];p=0
for a,b in rem:
    if a>p: keep.append((p,a))
    p=max(p,b)
out=np.zeros(0);f=int(.012*sr);segs=[]
for a,b in keep:
    y=x[int(a*sr):int(b*sr)].copy()
    if len(y)<2*f: continue
    y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
    if len(out): 
        o=len(out)-f; segs.append((a,b,o/sr)); out=np.concatenate([out[:-f],out[-f:]+y[:f],y[f:]])
    else: segs.append((a,b,0)); out=y
wv=wave.open('cut.wav','wb');wv.setnchannels(1);wv.setsampwidth(2);wv.setframerate(sr);wv.writeframes((np.clip(out,-1,1)*32767).astype(np.int16).tobytes());wv.close()
json.dump(dict(segs=segs,sp=SP,lead=LEAD,voice_end=LEAD+len(out)/sr/SP),open('map.json','w'))
print(len(x)/sr,len(out)/sr,len(out)/sr/SP, len(rem))
