"""Тайминги по записи пользователя: words.json (whisper) + dikt.txt -> timing.js"""
import json,re
W=json.load(open('assets/audio/words.json'))
P=[l.strip() for l in open('dikt.txt',encoding='utf-8') if l.strip()]
# начало абзацев (индексы слов whisper): найдены по распознаванию
starts=[0.30,4.10,5.62,10.66,15.92,24.52,32.70,39.95]
ends=[3.95,5.40,10.10,15.45,24.10,32.20,39.40,42.75]
words=W+[[40.0,42.7,'__last']]
KW=['Жібек жолы','жібек, шай','қағаз','саудасы баяулап','байланыс','әлсіз','Отырар','Тараз','Түркістан','орталығына','ғылым, білім, дін','өнер','идеялар','мүлде басқаша','тек тауар']
def mark(c):
  ph=[]
  for k in sorted(KW,key=len,reverse=True):
    if k in c:
      c=c.replace(k,f'\x00{len(ph)}\x00',1); ph.append(k)
  for i,k in enumerate(ph): c=c.replace(f'\x00{i}\x00',f'<b>{k}</b>')
  return c
subs=[]
for i,p in enumerate(P):
  if i in (0,7): continue
  a,b=starts[i],ends[i]
  ww=[w for w in W if a-0.15<=w[0]<b]
  cl=re.findall(r'[^,.?!…]+[,.?!…]*\s*',p); ch=[];cur=''
  for c in cl:
    if cur and len((cur+c).split())>6: ch.append(cur.strip()); cur=''
    cur+=c
  if cur.strip(): ch.append(cur.strip())
  ch2=[]
  for c in ch:
    w=c.split()
    while len(w)>7: h=min(6,(len(w)+1)//2); ch2.append(' '.join(w[:h])); w=w[h:]
    ch2.append(' '.join(w))
  if len(ch2)>1 and len(ch2[-1].split())<=1: x=ch2.pop(); ch2[-1]+=' '+x
  n=sum(len(c.split()) for c in ch2); k=0
  for j,c in enumerate(ch2):
    m=len(c.split())
    t0=ww[min(len(ww)-1,round(k*len(ww)/n))][0] if j else a
    t1=ww[min(len(ww)-1,round((k+m)*len(ww)/n)-1)][1] if j<len(ch2)-1 else b
    subs.append([round(t0,2),round(t1+0.1,2),mark(c)]); k+=m
for i in range(len(subs)-1): subs[i][1]=min(subs[i][1],subs[i+1][0])
dur=45.4
win={'s1':[0,4.05],'s2':[4.05,7.0],'s3':[7.0,10.55],'s6':[10.55,15.8],'s4':[15.8,24.4],'s5':[24.4,32.55],'s8':[32.55,39.8],'s7':[39.8,dur]}
marks={'silk':7.08,'tea':7.66,'paper':8.2,'otr':17.0,'tar':17.75,'tur':18.25,'ghost':22.8,'sci':28.55,'bil':29.3,'din':29.9,'oner':30.28,'idea':31.1,'split':37.6}
open('timing.js','w').write('window.TIMING='+json.dumps({'dur':dur,'win':win,'marks':marks,'subs':subs},ensure_ascii=False)+';')
for s in subs: print(s)
