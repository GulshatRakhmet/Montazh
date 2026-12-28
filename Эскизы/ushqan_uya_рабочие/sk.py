import subprocess,cv2,numpy as np,sys
from comp import *
from concurrent.futures import ThreadPoolExecutor as E
for n,l in dict(T1=T1,T2=T2,N=N,NF=NF).items():print(n,l.shape[1]-60,l.shape[0]-60)
V='/home/user/Montazh/Исходники/ushqan_uya.mp4'
def one(q):
  i,a,e=q;t=round((a+(e-a)*(.5 if i=='days' else .62))*30)/30
  subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',V,'-frames:v','1',D+f'b_{i}.png'],check=True)
  ob=cv2.imread(D+f'st/{i}.png',-1);im=frame(cv2.imread(D+f'b_{i}.png'),t,ob);a=cv2.resize(ob[...,3],(1080,460));yy,xx=np.where(a>20)
  cv2.imwrite(D+f'k_{i}.png',im)
  g=im.copy();ov=g.copy();
  for r in[((0,0),(1080,222)),((0,1543),(1080,1920)),((0,222),(78,1543)),((999,222),(1080,1543)),((887,1194),(999,1543))]:pass
  cv2.polylines(g,[np.array([[78,222],[999,222],[999,1194],[887,1194],[887,1543],[78,1543]])],True,(90,220,255),3);cv2.putText(g,f'{int(t//60)}:{t%60:04.1f}',(800,300),0,1.4,(255,255,255),4)
  low=yy+Y0>1194
  return cv2.resize(g,(540,960),interpolation=cv2.INTER_AREA),(i,'top',yy.min()+Y0,'bot',yy.max()+Y0,'x',xx.min(),xx.max(),'xlow',xx[low].max() if low.any() else 0)
with E(4) as x:R=list(x.map(one,P))
for r in R:print(*r[1])
im=[r[0] for r in R]
for k in(0,1):cv2.imwrite(D+f'sk{k+1}.jpg',np.vstack([np.hstack(im[k*8+j*4:k*8+j*4+4]) for j in(0,1)]),[1,90])
