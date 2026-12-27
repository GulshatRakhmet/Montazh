import sys,json,os,subprocess,cv2
sys.path.insert(0,'/tmp/claude-0/s/797254821165/scratchpad');from comp import *
a0,a1=float(sys.argv[2]),float(sys.argv[3]);D=S+sys.argv[4]+'/';os.makedirs(D,exist_ok=True);fr=range(round(a0*30),round(a1*30))
if sys.argv[1]=='jobs':
    j=[]
    for i in fr:
        t=i/30;a,b,k=need(t)
        for s in {a,b}-{None}: j.append({'n':f'{i:05d}_{s}','t':t,'S':s,'g':grow(t)})
    json.dump(j,open(S+sys.argv[4]+'.json','w'));print(len(j))
else:
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','1080x1920','-r','30','-i','-','-ss',str(a0),'-t',str(a1-a0),'-i',S+(sys.argv[6] if len(sys.argv)>6 else 'voice/pro.wav'),'-c:v','libx264','-crf','19','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',sys.argv[5]],stdin=subprocess.PIPE)
    for i in fr:
        t=i/30;a,b,k=need(t);r=lambda s:cv2.imread(D+f'{i:05d}_{s}.jpg');p.stdin.write(compose(t,r(a),None if b is None else r(b),k).tobytes())
    p.stdin.close();print('exit',p.wait())
