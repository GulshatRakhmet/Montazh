import cv2,glob,json,numpy as np
from concurrent.futures import ThreadPoolExecutor as E
F=json.load(open('/home/user/Montazh/.montazh/ushqan_uya/faces.json'))['samples'];T=[s['t'] for s in F];Y=[s['y1'] for s in F];P=json.load(open('w/plan.json'))
def f(p):
  i=int(p[4:9]);a=cv2.imread(p,-1)[...,3];a=cv2.resize(a,(1080,460));y,x=np.where(a>40);t=i/30
  n=next(q[0] for q in P if q[1]<=t<q[2]+.05)
  if not len(y):return n,t,999,0,540,540
  return n,t,y.min()+890-np.interp(t,T,Y),y.max()+890,x.min(),x.max()
with E(2) as e:R=list(e.map(f,sorted(glob.glob('seq/*.png'))))
for q in P:
  r=[z for z in R if z[0]==q[0]];m=min(r,key=lambda z:z[2]);print(q[0],len(r),'gap',round(m[2]),'@%.2f'%(m[1]-q[1]),'bot',max(z[3] for z in r),'x',min(z[4] for z in r),max(z[5] for z in r))
