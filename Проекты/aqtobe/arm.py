import cv2,numpy as np
S='/tmp/claude-0/s/797254821165/scratchpad/'
a=cv2.imread(S+'avatar_hand.png',-1).astype(np.float32);o=a.copy();H,W=a.shape[:2];yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
def poly(p,f):
    m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.array(p,np.int32)],255,cv2.LINE_AA);m=m.astype(np.float32)/255
    return cv2.GaussianBlur(m,(0,0),f) if f else m
def put(m,c): a[...,:3]=a[...,:3]*(1-m[...,None])+c*m[...,None]
s=lambda x,y:np.median(o[y-6:y+6,x-6:x+6,:3].reshape(-1,3),0)
c0,c1=s(450,1095),s(440,1480);k=np.clip((yy-1095)/385,0,1)[...,None];shirt=c0*(1-k)+c1*k
sh=s(265,1300) # lavender shade
print(c0,c1,sh)
# 1 torso: hide hand, cuff and forearm
hand=[(300,1290),(330,1262),(395,1200),(440,1158),(468,1128),(502,1128),(510,1165),(545,1155),(650,1132),(698,1180),(698,1270),(680,1335),(560,1372),(500,1394),(425,1420),(408,1480),(392,1525),(352,1600),(326,1650),(320,1740),(296,1760)]
put(poly(hand,2.5),shirt)
# 2 hanging arm = mirrored viewer-right arm
M=np.interp(yy,[1200,1300,1400,1600],[1205,1185,1172,1165]);mx=(M-xx).astype(np.float32);mir=cv2.remap(o,mx,yy,cv2.INTER_LINEAR)
ax=[(60,1215),(292,1215),(300,1400),(303,1840),(0,1840),(0,1215)]
m=poly(ax,0);m*=np.clip((yy-1215)/45,0,1)
arm=mir.copy();bad=poly([(276,1180),(310,1180),(310,1840),(276,1840)],5)[...,None];arm[...,:3]=arm[...,:3]*(1-bad)+(shirt*.45+sh*.55)*bad
full=np.maximum(m,poly(ax,0)*(yy>1215+45))
A0=a[...,3].copy()
put(full*(arm[...,3]/255),arm[...,:3])
a[...,3]=A0*(1-full)+arm[...,3]*full
a[1590:,:,3]=np.where(xx[1590:]<300,0,a[1590:,:,3])   # below the frame edge
# torso strip that the old forearm covered must be opaque
a[...,3]=np.maximum(a[...,3],255*poly([(296,1290),(420,1290),(420,1700),(296,1700)],0))
put(poly([(296,1300),(334,1300),(334,1720),(296,1720)],2),shirt)
# 3 suspender & tie: extend a clean row between known edges
def strip(ys,L,R,row,l0,r0):
    for y in range(ys[0],ys[-1]):
        l=np.interp(y,ys,L);r=np.interp(y,ys,R);x=np.arange(int(l)-5,int(r)+6);u=(x-l)/(r-l);src=(l0+u*(r0-l0)).astype(np.float32)
        px=cv2.remap(np.median(o[row-4:row+5],0)[None].astype(np.float32),src[None],np.zeros_like(src)[None],cv2.INTER_LINEAR)[0,:,:3]
        al=np.clip(np.minimum(x-(l-4),(r+4)-x)/2,0,1)[:,None];a[y,x,:3]=a[y,x,:3]*(1-al)+px*al
def edges(y,x0,x1):
    g=o[y-2:y+3,x0:x1,:3].mean((0,2));d=np.where(g<75)[0]+x0;return int(d.min()),int(d.max())
e1=edges(1195,322,402);e2=edges(1560,335,400);t2=edges(1420,480,640);t1=edges(1140,495,625);print(e1,e2,t1,t2)
strip([1195,1290,1400,1720],[e1[0],e1[0]-6,e1[0]-4,e2[0]],[e1[1],e1[1]-9,e1[1]-9,e2[1]],1195,*e1)
strip([1133,1200,1420],[t1[0],t1[0]-16,t2[0]],[t1[1],(t1[1]+t2[1])/2,t2[1]],1420,*t2)
# 4 arm/torso line and folds
def line(p,w,c,al=1):
    m=np.zeros((H,W),np.uint8);p=np.array(p,np.float32);t=np.linspace(0,1,len(p));q=np.linspace(0,1,60)
    d=np.polyfit(t,p[:,0],min(3,len(p)-1)),np.polyfit(t,p[:,1],min(3,len(p)-1));pts=np.stack([np.polyval(d[0],q),np.polyval(d[1],q)],1)
    cv2.polylines(m,[np.int32(pts*16)],False,255,w,cv2.LINE_AA,4);put(cv2.GaussianBlur(m,(0,0),.9).astype(np.float32)/255*al,np.array(c,np.float32))
line([(286,1290),(284,1350),(291,1450),(300,1640)],6,(22,14,14))
cv2.imwrite(S+'avatar.png',np.clip(a,0,255).astype(np.uint8))
m=a[...,3:]/255;t=(a[...,:3]*m+np.array((140,60,140))*(1-m)).astype(np.uint8)
cv2.imwrite(S+'arm.jpg',np.hstack([t[240:1580,20:1120],cv2.resize(t[1000:1580,60:720],(1100,966)).copy() if 0 else cv2.copyMakeBorder(cv2.resize(t[1000:1580,60:720],(1100,967)),0,373,0,0,cv2.BORDER_CONSTANT)]))
