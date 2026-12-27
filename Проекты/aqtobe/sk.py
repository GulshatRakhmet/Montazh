import sys,json,subprocess,os,cv2,numpy as np
sys.path.insert(0,'/tmp/claude-0/s/797254821165/scratchpad');from comp import *
TS=[1.7,4.6,10.9,15.6,19.6,22.6,25.6,30.2,33.4]
D=S+'sk/';os.makedirs(D,exist_ok=True)
if sys.argv[1]=='jobs':
    j=[]
    for t in TS:
        a,b,k=need(t);j.append({'n':f'{t}_{a}','t':t,'S':a,'g':grow(t)})
        if b is not None:j.append({'n':f'{t}_{b}','t':t,'S':b,'g':grow(t)})
    json.dump(j,open(S+'sk.json','w'))
else:
    c=[]
    for t in TS:
        a,b,k=need(t);r=lambda s:cv2.imread(D+f'{t}_{s}.jpg')
        f=compose(t,r(a),r(b) if b is not None else None,k);cv2.imwrite(S+f'fr_{t}.jpg',f);c.append(cv2.copyMakeBorder(cv2.resize(f,(540,960),interpolation=cv2.INTER_AREA),6,6,6,6,cv2.BORDER_CONSTANT,value=(20,20,20)))
    cv2.imwrite(S+'sheet_sk.jpg',np.vstack([np.hstack(c[i:i+3]) for i in(0,3,6)]),[1,88])
