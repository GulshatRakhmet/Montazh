import cv2,numpy as np,json
from PIL import Image,ImageDraw,ImageFont
D='/tmp/claude-0/s/625424977829/scratchpad/';X0,Y0=0,890
P=json.load(open(D+'w/plan.json'))
def F(f,s,w=None):
  f=ImageFont.truetype(D+'w/pub/'+f,s)
  if w:f.set_variation_by_axes([w])
  return f
def ink(txt,f,col,sh=True):
  "full-frame text layer -> (rgba premult float crop,h,w)"
  b=f.getbbox(txt);w,h=b[2]-b[0]+60,b[3]-b[1]+60;i=Image.new('L',(w,h));ImageDraw.Draw(i).text((30-b[0],30-b[1]),txt,font=f,fill=255)
  a=np.asarray(i,np.float32)/255;s=cv2.GaussianBlur(a,(0,0),9)*.65 if sh else a*0
  A=a+s*(1-a);return np.dstack([a[...,None]*np.array(col[::-1],np.float32),A])
T1=ink('Ұшқан ұя',F('PF.ttf',122,800),(255,250,240));T2=ink('Бауыржан Момышұлы',F('CV.ttf',68,700),(244,196,92))
N=ink('@zhusupovna.g',F('Montserrat-Bold.ttf',28),(255,255,255));NF=ink('@zhusupovna.g',F('Montserrat-Bold.ttf',32),(255,255,255))
y=np.clip((np.arange(1920)-1000)/500,0,1);G=(0.95*y*y*(3-2*y)).astype(np.float32)[:,None,None]
eo=lambda x:1-(1-min(1,max(0,x)))**3
def put(img,l,x,y,al=1,clip=1):
  if al<=0:return
  h,w=l.shape[:2];x=int(round(x));l=l*al
  if clip<1:l=l*np.clip((clip*(w+80)-np.arange(w))/80,0,1)[None,:,None].astype(np.float32)
  y0=int(np.floor(y));fy=y-y0
  if fy>1e-3:l=cv2.warpAffine(l,np.float32([[1,0,0],[0,1,fy]]),(w,h+1));h+=1
  r=img[y0:y0+h,x:x+w];r[:]=r*(1-l[...,3:])+l[...,:3]
def frame(bgr,t,obj):
  m=bgr.astype(np.float32);m[1000:]*=1-G[1000:]*eo(t/.6)
  if obj is not None:
    o=cv2.resize(obj,(1080,460),interpolation=cv2.INTER_AREA).astype(np.float32);a=o[...,3:]/255
    # қою жұмсақ көлеңке
    pad=np.zeros((620,1080),np.float32);pad[60:520]=a[...,0];s=cv2.GaussianBlur(cv2.resize(pad,(270,155)),(0,0),7);s=cv2.resize(s,(1080,620))
    k=np.clip((np.arange(620)+Y0-60-925)/45,0,1)[:,None]*s*.6
    r=m[Y0-60:Y0+560];r*=1-k[...,None];r=m[Y0:Y0+460];r[:]=r*(1-a)+o[...,:3]*a
  e=eo((t-.15)/.9);put(m,T1,540-T1.shape[1]/2,1321-30+24*(1-e),e)
  put(m,T2,540-T2.shape[1]/2,1438-30,1,eo((t-.75)/1.1)*1.0 if t<1.9 else 1) if t>.75 else None
  put(m,N,80-30,236-30,.85*eo((t-.4)/.6)*(1-eo((t-97.2)/.4)))
  e=eo((t-97.4)/.6);put(m,NF,540-NF.shape[1]/2,1511-30+10*(1-e),e) if t>97.4 else None
  return np.clip(m+.5,0,255).astype(np.uint8)
