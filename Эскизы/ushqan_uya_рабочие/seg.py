import subprocess,cv2,numpy as np,sys,os
from comp import *
cv2.setNumThreads(1)
k=int(sys.argv[1]);K=4;NF_=3020;a=NF_*k//K;b=NF_*(k+1)//K
V='/home/user/Montazh/Исходники/ushqan_uya.mp4'
d=subprocess.Popen(['ffmpeg','-v','error','-ss',f'{max(0,(a-.25)/30):.5f}','-i',V,'-an','-vf','scale=in_color_matrix=bt709:in_range=tv:out_range=full:flags=accurate_rnd+full_chroma_int+full_chroma_inp,format=bgr24','-fps_mode','passthrough','-frames:v',str(b-a),'-f','rawvideo','-'],stdout=subprocess.PIPE)
e=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s','1080x1920','-r','30','-i','-','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=yuv420p','-c:v','libx264','-preset','medium','-threads','2','-crf','17','-maxrate','6300k','-bufsize','12600k','-profile:v','high','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-color_range','tv',f'seg{k}.mp4'],stdin=subprocess.PIPE)
last=None;miss=0
for i in range(a,b):
  r=d.stdout.read(1080*1920*3)
  if len(r)==1080*1920*3:last=np.frombuffer(r,np.uint8).reshape(1920,1080,3)
  else:miss+=1
  p=f'seq/{i:05d}.png';o=cv2.imread(p,-1) if os.path.exists(p) else None
  e.stdin.write(frame(last,i/30,o).tobytes())
e.stdin.close();print(k,b-a,'miss',miss,'rc',e.wait())
