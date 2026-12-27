import cv2,numpy as np
S='/tmp/claude-0/s/797254821165/scratchpad/'
im=cv2.imread('/root/.claude/uploads/a1786c18-b994-52ac-841d-784f5ac71074/f93edcb7-image.jpg')
K=4
big=cv2.resize(im,None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC)
g=big.max(axis=2); sat=big.max(2).astype(int)-big.min(2)
free=((g>150)&(sat<28)).astype(np.uint8)
cv2.polylines(free,[np.array([[1084,1600],[1050,1650],[960,1695],[866,1718]])],False,0,7)
free=cv2.erode(free,np.ones((3,3)))
free=cv2.copyMakeBorder(free,1,1,1,1,cv2.BORDER_CONSTANT,value=1)
n,l=cv2.connectedComponents(free,connectivity=4)
bg=(l==l[0,0])[1:-1,1:-1].astype(np.uint8)
fg=1-bg
n,l,st,_=cv2.connectedComponentsWithStats(fg)
fg=(l==1+st[1:,4].argmax()).astype(np.uint8)
fg=cv2.erode(fg,np.ones((5,5)))
a=cv2.GaussianBlur(fg.astype(np.float32)*255,(0,0),2.2)
# light denoise + sharpen
b=cv2.bilateralFilter(big,9,22,7); b=cv2.addWeighted(b,1.5,cv2.GaussianBlur(b,(0,0),3),-.5,0)
cv2.imwrite(S+'avatar.png',np.dstack([b,a.astype(np.uint8)]))
t=(np.full_like(b,(140,60,140))*(1-a[...,None]/255)+b*(a[...,None]/255)).astype(np.uint8)
cv2.imwrite(S+'cut.jpg',np.hstack([t[200:1900],cv2.resize(t[480:920,380:820],(1152,1152))[:1152].copy() if False else cv2.copyMakeBorder(cv2.resize(t[480:920,380:820],(1152,1152)),0,548,0,0,cv2.BORDER_CONSTANT)]))
print(np.argwhere(fg).min(0),np.argwhere(fg).max(0))
