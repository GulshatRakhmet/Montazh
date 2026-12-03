import json,re
R=json.load(open('assets/audio/timing_raw.json')); K=1.07
KW=['Жібек жолы','Қытайдан','жібек, шай','фарфор','Шығыстан Батысқа','шыны, күміс, жүзім','Отырар','Тараз','Түркістан','саудагерлерге','білім','астрономия','әл-Фараби','болжам','байланыс әлсіз','ғасырлар бойы']
lines=[[[a/K,b/K,s] for a,b,s in L] for L in R['lines']]
S=[0]+[lines[i][0][0]-0.25 for i in range(1,7)]
dur=round(lines[6][-1][1]+2.8,2)
subs=[]
for i,L in enumerate(lines):
  if i in (0,6): continue
  for a,b,s in L:
    cl=re.findall(r'[^,:;—]+[,:;—]?\s*',s); ch=[]; cur=''
    for c in cl:
      if cur and len((cur+c).split())>6: ch.append(cur.strip()); cur=''
      cur+=c
    if cur.strip(): ch.append(cur.strip())
    if len(ch)>1 and len(ch[-1].split())<=2: x=ch.pop(); ch[-1]+=' '+x
    ch2=[]
    for c in ch:
      w=c.split()
      if len(w)>7: h=(len(w)+1)//2; ch2+=[' '.join(w[:h]),' '.join(w[h:])]
      else: ch2.append(c)
    ch=ch2
    tot=sum(len(c) for c in ch); t=a
    for c in ch:
      d=(b-a)*len(c)/tot
      for k in KW:
        c=re.sub(re.escape(k)+r'\w*',lambda m:f'<b>{m.group(0)}</b>',c)
      subs.append([round(t,2),round(t+d+0.12,2),c]); t+=d
for i in range(len(subs)-1):
  subs[i][1]=min(subs[i][1],subs[i+1][0])
open('timing.js','w').write('window.TIMING='+json.dumps({'dur':dur,'s':[round(x,2) for x in S],'subs':subs},ensure_ascii=False)+';')
print(dur,[round(x,2) for x in S]); [print(x) for x in subs]
