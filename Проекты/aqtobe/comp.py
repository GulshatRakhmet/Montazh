import cv2,numpy as np,json,sys,wave,os
from PIL import Image,ImageDraw,ImageFont
S='/tmp/claude-0/s/797254821165/scratchpad/';FD=S+'web/Montserrat-'
W,H=1080,1920;AC=(56,226,232);GOLD=(255,200,87)
mp=json.load(open(S+'voice/map.json'));DUR=34.6
def tm(r):
    for a,b,c in mp['seg']:
        if r<b: return c+max(0,r-a)/mp['tempo']
    return mp['dur']
F=lambda n,s,_c={}:_c.setdefault((n,s),ImageFont.truetype(FD+n+'.ttf',s))
# phrases: (word, raw time); * = accent
P=[[('«Ақтөбе*',6.05),('қаласын',6.55),('түнде',7.0),('бейнеле»',7.4)],[('деп',7.85),('Claude-қа*',8.05),('жаздың.',8.5)],[('Ал',9.4),('шыққаны –',9.5),('мынау.*',10.05)],
[('Ойыншық*',10.9),('қала',11.25),('сияқты,',11.5),('иә?',11.95)],[('Мәселе',12.8),('Claude-та',13.2),('емес,',13.55),('сұрауыңда.*',13.85)],[('Оған',14.8),('мына',15.05),('бес',15.3),('сөзді*',15.45),('айтып',15.75),('көр.',16.15)],
[('Бірінші –',16.9),('Procedural*',17.4),('City.*',18.1)],[('Бос',18.88),('жерге',19.1),('көшелер',19.4),('мен',19.85),('үйлер',20.05)],[('өзі*',20.4),('тізіліп',20.65),('шығады.',21.1)],
[('Екінші –',22.0),('HDRI.*',22.35)],[('Аспан',23.28),('түнгі*',23.9),('реңкке',24.2),('еніп,',24.7)],[('үйлерге',25.25),('шынайы*',25.75),('жарық',26.15),('түседі.',26.5)],
[('Үшінші –',27.58),('Reflections.*',27.95)],[('Жаңбырдан',28.65),('кейінгідей,',29.1)],[('жолда',29.7),('қала',30.05),('шамдары',30.35),('шағылысады.*',30.75)],
[('Төртінші –',31.95),('Bloom.*',32.2)],[('Терезелер',32.7),('мен',33.3),('шамдар',33.45)],[('жұмсақ',33.9),('жарқырайды.*',34.3)],
[('Бесінші –',35.5),('Depth*',35.75),('of*',35.95),('Field.*',36.1)],[('Алысы',36.85),('бұлдырап,*',37.15)],[('кәдімгі',37.65),('камера*',38.1),('түсіргендей',38.5),('болады.',39.15)],
[('Енді',40.05),('қарашы.*',40.35)],[('Бұл –',41.1),('сол',41.3),('баяғы',41.45),('Ақтөбе!*',41.85)],[('Өз',42.9),('қалаңды*',43.05),('да',43.5),('дәл',43.62)],[('осылай',43.9),('жасап',44.25),('көр.',44.65)],
[('Қай',45.27),('қаладансың?*',45.45)],[('Комментке*',46.15),('жаз,',46.75)],[('дайын',47.0),('сұрауды*',47.4),('жіберемін.',47.95)]]
# raw-time fixes above follow the recogniser word marks
P=[[(w,tm(t)) for w,t in p] for p in P]
T=[p[0][1] for p in P]+[DUR]
TERM=[(8.57,12.66,'Procedural City','қала өзі құрылады'),(12.71,17.14,'HDRI','шынайы түнгі жарық'),(17.19,20.68,'Reflections','жол айнаға айналады'),(20.73,23.38,'Bloom','шамдар жарқырайды'),(23.43,26.9,'Depth of Field','нағыз камерадай')]
def smooth(x): x=min(1,max(0,x));return x*x*(3-2*x)
def out(x): x=min(1,max(0,x));return 1-(1-x)**3
# stage schedule: (time, from, to) circular wipes
CUT=[(2.78,5,0),(8.57,0,1),(13.0,1,2),(17.6,2,3),(20.95,3,4),(23.9,4,5),(26.85,5,0),(27.72,0,5)];WD=.55
def need(t):
    s=5
    for c,a,b in CUT:
        if c<=t<c+WD: return a,b,smooth((t-c)/WD)
        if t>=c+WD: s=b
    return s,None,0
def grow(t): return min(1,max(0,(t-8.75)/3.0))
# ---- avatar
A=cv2.imread(S+'avatar.png',cv2.IMREAD_UNCHANGED).astype(np.float32);A=A[240:1900,20:1120];OX,OY=20,240
yy,xx=np.mgrid[0:A.shape[0],0:A.shape[1]].astype(np.float32);X=xx+OX;Y=yy+OY
def face(d,bl):
    c=A.copy()
    if d>.5:
        u=(X-587)/66;y0=780+18*np.clip(1-((X-587)/72)**2,0,1)+ (X-587)*.06
        g=d*np.sqrt(np.clip(1-np.clip(np.abs(u),0,1)**2.4,0,1))
        side=np.exp(-np.clip(np.abs(X-587)-66,0,None)**2/800)
        fall=np.clip((900-Y)/(900-845),0,1);fall=fall*fall*(3-2*fall)
        below=Y>=y0+g
        sy=np.where(below&(Y<900),np.maximum(Y-g*fall*side,y0+1),Y)
        c=cv2.remap(A,xx,(sy-OY).astype(np.float32),cv2.INTER_LINEAR)
        ins=(Y>y0)&(Y<y0+g);v=(Y-y0)/np.maximum(g,1)
        m=np.zeros(c.shape[:2]+(3,),np.float32);m[:]=(38,22,92)
        teeth=(Y-y0<min(12,d*.42))&(np.abs(u)<.84);m[teeth]=(240,243,250)
        tong=(((X-587)/40)**2+((Y-(y0+d*1.05))/(d*.5+1))**2<1)&~teeth;m[tong]=(105,95,215)
        al=cv2.GaussianBlur(ins.astype(np.float32),(0,0),1.3)[...,None];c[...,:3]=c[...,:3]*(1-al)+m*al
        ln=cv2.GaussianBlur(((np.abs(Y-y0)<2)&(np.abs(X-587)<70)).astype(np.float32),(0,0),1.1)[...,None];c[...,:3]=c[...,:3]*(1-ln*.8)+np.array((25,20,45))*ln*.8
    if bl>0:
        for cx,cy,rx,ry,tl in((494,624,45,26,.10),(700,642,46,26,.12)):
            u=(X-cx)/rx;yb=cy+(X-cx)*tl
            top=yb-ry*np.sqrt(np.clip(1-u*u,0,1));bot=yb+ry*.95*np.sqrt(np.clip(1-u*u,0,1))
            lid=top+(bot-top)*bl;m=(np.abs(u)<1)&(Y>top-2)&(Y<lid)
            al=cv2.GaussianBlur(m.astype(np.float32),(0,0),1.5)[...,None];c[...,:3]=c[...,:3]*(1-al)+np.array((140,180,238))*al
            l=cv2.GaussianBlur(((np.abs(Y-lid)<3.2)&(np.abs(u)<1)).astype(np.float32),(0,0),1.2)[...,None];c[...,:3]=c[...,:3]*(1-l)+np.array((18,14,24))*l
    return c
_fc={}
def getface(d,b):
    k=(int(round(d/4)),int(round(b*2)))
    if k not in _fc:_fc[k]=face(k[0]*4,k[1]/2)
    return _fc[k]
w=wave.open(S+'voice/pro.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).mean(1)/32768
env=np.array([np.sqrt((a[int(i*1600):int(i*1600)+1600]**2).mean()) if int(i*1600)<len(a)-200 else 0 for i in range(int(DUR*30)+3)])
env=np.clip((env-.03)/.19,0,1)**.8;env=np.convolve(env,[.2,.6,.2],'same')
SC=.485
def avatar(fr,t):
    f=min(int(t*30),len(env)-1);b=0
    for k in(1.6,4.9,8.1,11.4,14.0,18.3,21.9,25.1,27.3,30.4,33.0):
        b=max(b,1-abs(t-k)/.09)
    im=getface(env[f]*46,max(0,b))
    nod=env[max(0,f-2)]*9;ang=1.6*np.sin(t*1.7)+.9*np.sin(t*2.9+1);br=4*np.sin(t*2.2)
    hh,ww=im.shape[:2];kx=((hh-yy)/hh)**2
    mx=(xx-ang*14*kx).astype(np.float32);my=(yy+(ang*.02)*(xx-ww/2)*kx+(nod+br)*kx).astype(np.float32)
    im=cv2.remap(im,mx,my,cv2.INTER_LINEAR,borderValue=(0,0,0,0))
    sw,sh=int(ww*SC),int(hh*SC);e=out((t+.35)/.5);y0=int(1272+(1-e)*0);x0=(W-sw)//2+4
    al=im[...,3:]/255;pre=cv2.resize(np.dstack([im[...,:3]*al,al]),(sw,sh),interpolation=cv2.INTER_AREA)
    vis=min(sh,H-y0);al=np.zeros((H,W),np.float32);al[y0:y0+vis,x0:x0+sw]=pre[:vis,:,3]
    sm=cv2.resize(al,(W//4,H//4));sh2=cv2.resize(cv2.GaussianBlur(sm,(0,0),9),(W,H))[...,None];fr*=1-.42*sh2
    rg=fr[y0:y0+vis,x0:x0+sw];rg*=1-pre[:vis,:,3:4];rg+=pre[:vis,:,:3]
    return fr
# ---- overlays
def pill(d,box,r,fill,ol=None): d.rounded_rectangle(box,r,fill=fill,outline=ol,width=2)
def overlay(t):
    im=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(im)
    def ctext(x,y,s,f,c,al=255,anchor='mm'):
        d.text((x+0,y+4),s,font=f,fill=(0,0,0,int(al*.55)),anchor=anchor,stroke_width=3,stroke_fill=(0,0,0,int(al*.25)));d.text((x,y),s,font=f,fill=c+(int(al),),anchor=anchor)
    n='@zhusupovna.g';f=F('Bold',30);nw=d.textlength(n,font=f);pill(d,(540-nw/2-24,230,540+nw/2+24,284),27,(12,14,28,150),(255,255,255,60));d.text((540,256),n,font=f,fill=(255,255,255,235),anchor='mm')
    # five-step progress
    if 8.3<t<27:
        a=out((t-8.3)/.4)*(1-smooth((t-26.6)/.3));bw=132;x0=540-(5*bw+4*12)/2
        for i,(s,e,*_) in enumerate(TERM):
            x=x0+i*(bw+12);d.rounded_rectangle((x,312,x+bw,322),5,fill=(255,255,255,int(80*a)));p=min(1,max(0,(t-s)/(e-s)))
            if p>.03:d.rounded_rectangle((x,312,x+max(10,bw*p),322),5,fill=AC+(int(255*a),))
    for i,(s,e,n,sub) in enumerate(TERM):
        if s<=t<e+.05:
            k=out((t-s)/.35)*(1-smooth((t-e+.15)/.2));dy=int((1-out((t-s)/.35))*30)
            fs=84
            while d.textlength(n,font=F('Black',fs))>830: fs-=2
            ctext(540,398+dy,n,F('Black',fs),(255,255,255),255*k)
            f=F('Bold',38);w2=d.textlength(sub,font=f);y=478+dy;pill(d,(540-w2/2-28,y-31,540+w2/2+28,y+33),32,AC+(int(235*k),));d.text((540,y),sub,font=f,fill=(8,20,34,int(255*k)),anchor='mm')
    if t<2.75: # chat prompt
        k=out((t+.3)/.35);full='Ақтөбе қаласын түнде бейнеле';c=full[:max(1,int(len(full)*min(1,(t+.25)/1.6)))]
        pill(d,(110,322,970,486),44,(16,18,32,225),(255,255,255,70));d.text((154,356),'Claude-қа сұрау',font=F('Bold',28),fill=AC+(255,),anchor='lm')
        d.text((154,425),c,font=F('Bold',38),fill=(255,255,255,255),anchor='lm');xe=154+d.textlength(c,font=F('Bold',38))+8
        if int(t*4)%2==0:d.rectangle((xe,402,xe+4,448),fill=(255,255,255,255))
        d.ellipse((884,392,944,452),fill=AC+(255,));d.line((914,436,914,408),fill=(8,20,34),width=6);d.line((901,420,914,407,927,420),fill=(8,20,34),width=6,joint='curve')
    if 2.95<t<5.2: ctext(540,400,'Ойыншық қала…',F('Black',80),(255,255,255),255*out((t-2.95)/.3)*(1-smooth((t-5)/.2)))
    if 5.24<t<8.5:
        k=out((t-5.24)/.3)*(1-smooth((t-8.3)/.2));ctext(540,395,'Сұрауға',F('Black',76),(255,255,255),255*k);
        if t>7.2:ctext(540,485,'5 сөз қос',F('Black',92),GOLD,255*k*out((t-7.2)/.3))
    if 27.95<t<31.15:
        k=out((t-27.95)/.35)*(1-smooth((t-31)/.15));ctext(540,385,'Түнгі',F('Black',72),(255,255,255),255*k);ctext(540,482,'АҚТӨБЕ',F('Black',128),AC,255*k)
    if t>31.2:
        k=out((t-31.2)/.35);pill(d,(130,322,950,512),48,(16,18,32,int(225*k)),(255,255,255,int(70*k)));d.text((180,366),'Сенің қалаң?',font=F('Black',44),fill=(255,255,255,int(255*k)),anchor='lm')
        pill(d,(180,410,900,480),35,(255,255,255,int(38*k)));s='Комментке жаз…';d.text((212,444),s[:max(0,int((t-31.9)*14))],font=F('Bold',34),fill=AC+(int(255*k),),anchor='lm')
    # subtitles
    i=max(0,sum(x<=t+.05 for x in T)-1)
    if i<len(P) and t<34.4:
        ws=P[i];fs=62
        L=lambda s,fz:d.textlength(s,font=F('ExtraBold',fz))
        def lines(fz):
            t0=[w.replace('*','') for w,_ in ws];sp=L(' ',fz)
            if L(' '.join(t0),fz)<=690: return [list(range(len(ws)))]
            best=min(range(1,len(ws)),key=lambda c:max(L(' '.join(t0[:c]),fz),L(' '.join(t0[c:]),fz)))
            return [list(range(best)),list(range(best,len(ws)))]
        while max(L(' '.join(ws[j][0].replace('*','') for j in l),fs) for l in lines(fs))>694: fs-=2
        ls=lines(fs);pop=out((t+.05-T[i])/.2);lh=74;yc=1158-(len(ls)-1)*lh/2+int((1-pop)*14)
        for q,l in enumerate(ls):
            tw=L(' '.join(ws[j][0].replace('*','') for j in l),fs);x=540-tw/2
            for j in l:
                s,tt=ws[j];ac='*' in s;s=s.replace('*','');on=t+.05>=tt
                ctext(x,yc+q*lh,s,F('ExtraBold',fs),AC if ac and on else (255,255,255),(255 if on else 175)*pop,'lm');x+=L(s+' ',fs)
    return im
YY,XX=np.mgrid[0:H,0:W].astype(np.float32);RR=np.hypot(XX-540,YY-760)
GR=(1-.38*np.clip((620-YY)/500,0,1)-.30*np.exp(-((YY-1160)/80)**2))[...,None].astype(np.float32)
def compose(t,A3,B3=None,k=0):
    fr=A3.astype(np.float32)
    if B3 is not None:
        r=k*1330;m=np.clip((r-RR)/6,0,1)[...,None];fr=fr*(1-m)+B3*m
        ring=np.exp(-((RR-r)/16)**2)[...,None]*(1-k*.6);fr=fr*(1-ring*.8)+np.array((232,226,56)[::1],np.float32)*ring*.8+ring*40
    fr*=GR;fr=avatar(fr,t);o=np.asarray(overlay(t)).astype(np.float32);al=o[...,3:]/255
    return np.clip(fr*(1-al)+o[...,2::-1]*al,0,255).astype(np.uint8)
