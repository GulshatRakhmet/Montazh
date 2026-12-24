import json,re,difflib
M=json.load(open('map.json'))
def mp(t):
    segs=M['segs']
    for a,b,o in segs:
        if t<a: return M['lead']+o/M['sp']
        if t<=b: return M['lead']+(o+t-a)/M['sp']
    a,b,o=segs[-1];return M['lead']+(o+b-a)/M['sp']
def rd(f):
    o=[]
    for l in open(f):
        for a,b,c in re.findall(r'(\S+?)<([\d.]+)-([\d.]+)>',l): o.append([a,float(b),float(c)])
    return o
w=json.load(open('w.json'));r1=rd('r1');r2=rd('r2');r3=rd('r3')
def rep(w,new,s,e): return [x for x in w if not s<=x[1]<e]+[x for x in new if s<=x[1]<e]
w=rep(w,r1,90.6,102.2);w=rep(w,r2,138.6,143.1);w=rep(w,r3,158.5,161.6)
w=[x for x in w if not 161.6<=x[1]<165.2]+[['ибейдің',164.17,164.5],['проверкасы',164.5,164.98],['болған',164.98,165.28]]
w=[x for x in w if not 206.8<=x[1]<210.2]+[['танымал',206.95,207.42],['емес',207.42,207.7],['брендтермен',207.7,208.42],['танымал',208.8,209.25],['емес',209.25,209.45],['брендтерді',209.45,209.95],['салып',209.95,210.22]]
w.sort(key=lambda x:x[1])
norm=lambda s:re.sub(r'[^a-zа-яәіңғүұқөһё]','',s.lower())
eq={'ebay':'ебей','dior':'диор','chanel':'шанель','gucci':'гуччи'}
def nn(s):
    s=norm(s)
    for a,b in eq.items(): s=s.replace(a,b)
    return s
caps=[]
toks=[]
for li,l in enumerate(open('text.txt').read().strip().split('\n')):
    for ri,row in enumerate(l.split('|')):
        for t in row.split(' '):
            toks.append((li,ri,t))
A=[nn(t[2]) for t in toks];B=[nn(x[0]) for x in w]
n,m=len(A),len(B);D=[[0]*(m+1) for _ in range(n+1)];T={}
for i in range(n+1): D[i][0]=-.35*i
for j in range(m+1): D[0][j]=-.35*j
for i in range(1,n+1):
    for j in range(1,m+1):
        s=difflib.SequenceMatcher(None,A[i-1],B[j-1]).ratio() if A[i-1] and B[j-1] else 0
        c=[(D[i-1][j-1]+2*s-.75,0),(D[i-1][j]-.35*(A[i-1]!=''),1),(D[i][j-1]-.35,2)]
        D[i][j],T[i,j]=max(c)
i,j=n,m;tm=[None]*n
while i and j:
    k=T[i,j]
    if k==0: tm[i-1]=(w[j-1][1],w[j-1][2],w[j-1][0]);i-=1;j-=1
    elif k==1:i-=1
    else:j-=1
miss=0
R=[]
for k,(li,ri,t) in enumerate(toks):
    if tm[k]: a,b=mp(tm[k][0]),mp(tm[k][1])
    else:
        miss+=A[k]!='';p=R[-1][4] if R else .6
        q=next((mp(tm[z][0]) for z in range(k+1,n) if tm[z]),p)
        a=p; b=max(p,min(q,p+.3)) 
    R.append([li,ri,t,round(a,3),round(b,3),tm[k][2] if tm[k] else '--'])
out=[]
for r in R:
    if not out or out[-1]['i']!=r[0]: out.append(dict(i=r[0],rows=[]))
    c=out[-1]
    while len(c['rows'])<=r[1]: c['rows'].append([])
    c['rows'][r[1]].append([r[2],r[3]])
    c.setdefault('s',r[3]);c['e']=r[4]
for a,b in zip(out,out[1:]): a['e']=b['s'] if b['s']-a['e']<.6 else a['e']+.3
out[-1]['e']+=.4
json.dump(dict(caps=out,voice_end=M['voice_end']),open('caps.json','w'),ensure_ascii=False)
print('miss',miss)
for c in out: print(c['i'],f"{c['s']:.2f}-{c['e']:.2f}",' / '.join(' '.join(f"{x[0]}" for x in r) for r in c['rows']))
print([ (r[2],r[5],r[3]) for r in R if difflib.SequenceMatcher(None,nn(r[2]),nn(r[5])).ratio()<.5])
