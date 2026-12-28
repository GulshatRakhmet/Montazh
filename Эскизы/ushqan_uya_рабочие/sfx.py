import numpy as np,json,wave,sys
sys.path.insert(0,'/home/user/Montazh/.claude/skills/montazh-pro/scripts');import pro
P=json.load(open('w/plan.json'));pr=dict(duration=100.667,mean_db=-27)
print(pro.sfx_track(dict(chunks=[],elements=[dict(kind='plate',s=a,_y=1) for _,a,e in P]+[dict(kind='plate',s=.2,_y=1)]),pr,'sfx.wav'))
