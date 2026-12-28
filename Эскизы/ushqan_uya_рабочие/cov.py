import subprocess,comp,cv2,numpy as np
from comp import *
subprocess.run(['ffmpeg','-v','error','-y','-ss','19.75','-i','/home/user/Montazh/Исходники/ushqan_uya.mp4','-frames:v','1','cb.png'])
z=ink('',F('CV.ttf',10),(0,0,0)) if 0 else np.zeros((4,4,4),np.float32)
A=ink('Ұшқан ұя',F('PF.ttf',146,800),(255,250,240));B=ink('Бауыржан Момышұлы',F('CV.ttf',84,700),(244,196,92));Nn=ink('@zhusupovna.g',F('Montserrat-Bold.ttf',32),(255,255,255))
comp.T1=comp.T2=comp.N=comp.NF=z
im=frame(cv2.imread('cb.png'),50,cv2.imread('seq/00568.png',-1)).astype(np.float32)
put(im,A,540-A.shape[1]/2,1310-30);put(im,B,540-B.shape[1]/2,1455-30);put(im,Nn,80-30,262-30,.95)
print([x.shape[1]-60 for x in(A,B)])
cv2.imwrite('/home/user/Montazh/Готовые/ushqan_uya_обложка_v1.png',np.clip(im,0,255).astype(np.uint8))
