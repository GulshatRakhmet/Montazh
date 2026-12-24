import wave,numpy as np,json,re
SP=1.10;LEAD=.6;sr=48000
W=wave.open('v48.wav');x=np.frombuffer(W.readframes(W.getnframes()),dtype=np.int16)/32768
h=480;d=20*np.log10(np.sqrt((x[:len(x)//h*h].reshape(-1,h)**2).mean(1)+1e-12))
print('pct',np.percentile(d,[2,10,20,30,50,80]).round())
low=np.convolve(d,np.ones(5)/5,'same')<-31;n=len(low)
runs=[];i=0
while i<n:
    if low[i]:
        j=i
        while j<n and low[j]:j+=1
        runs.append((i/100,j/100));i=j
    i+=1
F=[tuple(map(float,m)) for m in re.findall(r'([\d.]+)-([\d.]+) pre',open('fil.txt').read())]
rem=[]
for a,b in F:
    if a in(47.8,106.9,108.38,265.26):continue
    p=[r for r in runs if r[1]<=a+.08 and r[1]>=a-.13 and r[1]-r[0]>=.06];q=[r for r in runs if r[0]>=b-.08 and r[0]<=b+.13 and r[1]-r[0]>=.06]
    s=p[-1] if p else None;e=q[0] if q else None
    print(a,b,'pre',s,'post',e)
    if s and e:
        L=min(.13,(s[1]-s[0])/2);R=min(.13,(e[1]-e[0])/2);rem.append((s[0]+L,e[1]-R))
    else:
        mn=lambda u,v:(int(u*100)+int(np.argmin(d[int(u*100):int(v*100)])))/100
        A=s[0]+min(.13,(s[1]-s[0])/2) if s else mn(a-.12,a+.02);B=e[1]-min(.13,(e[1]-e[0])/2) if e else mn(b-.02,b+.12)
        print('   dip',A,B,d[int(A*100)].round(),d[int(B*100)].round());rem.append((A,B))
print([r for r in runs if r[1]<6]);st=[r for r in runs if r[0]<2.9][-1];rem.append((0,st[1]-.05))
rem.append((max(r[0] for r in runs)+.15 if runs[-1][1]>339 else 340.0,341))
for a,b in runs:
    if any(a<q and b>p for p,q in rem):continue
    if b-a>.36:
        k=.36 if b-a>.45 else .30;rem.append((a+k*.6,a+k*.6+b-a-k))
rem.sort();T=len(x)/sr;keep=[];p=0
for a,b in rem:
    if a>p:keep.append((p,a))
    p=max(p,b)
if p<T:keep.append((p,T))
out=np.zeros(0);f=int(.012*sr);segs=[]
for a,b in keep:
    y=x[int(a*sr):int(b*sr)].copy()
    if len(y)<3*f:continue
    y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
    if len(out):o=len(out)-f;out=np.concatenate([out[:-f],out[-f:]+y[:f],y[f:]])
    else:o=0;out=y
    segs.append((a,b,o/sr))
w=wave.open('cut.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(out,-1,1)*32767).astype(np.int16).tobytes());w.close()
json.dump(dict(segs=segs,sp=SP,lead=LEAD,voice_end=LEAD+len(out)/sr/SP),open('map.json','w'));print(T,len(out)/sr/SP,keep[0],keep[-1])
