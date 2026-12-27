import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const Q=new URLSearchParams(location.search),W=+(Q.get('w')||1080),H=W*16/9,TL=await (await fetch('timeline.json')).json();
await Promise.all([document.fonts.load('80px R','АҚӨәі 0a'),document.fonts.load('80px P','АҚӨәі 0a@')]);
const rn=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});rn.setPixelRatio(1);rn.setSize(W,H);
rn.shadowMap.enabled=true;rn.shadowMap.type=T.PCFShadowMap;rn.toneMapping=T.NoToneMapping;
const sc=new T.Scene();sc.background=new T.Color('#1a1440');const cam=new T.PerspectiveCamera(36,W/H,.1,200);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(t,a,b)=>{const x=cl((t-a)/(b-a));return x*x*x*(x*(6*x-15)+10)},mix=(a,b,k)=>a+(b-a)*k;
// ---- toon material + ink outline
const gd=new T.DataTexture(new Uint8Array([120,120,120,255,205,205,205,255,255,255,255,255]),3,1);gd.minFilter=gd.magFilter=T.NearestFilter;gd.needsUpdate=true;
const mc={};const M=(c,o)=>o?new T.MeshToonMaterial({color:c,gradientMap:gd,...o}):mc[c]??=new T.MeshToonMaterial({color:c,gradientMap:gd});
const ink=new T.MeshBasicMaterial({color:'#140d2a',side:T.BackSide});
const hull={};const inkN=t=>hull[t]??=(()=>{const m=new T.MeshBasicMaterial({color:'#140d2a',side:T.BackSide});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normalize(normal)*'+t.toFixed(4)+';')};m.customProgramCacheKey=()=>'h'+t;return m})();
const add=(p,m,x=0,y=0,z=0)=>{m.position.set(x,y,z);p.add(m);return m};
function box(p,w,h,d,c,x,y,z,t=.016,r=0){const g=r?new RoundedBoxGeometry(w,h,d,3,r):new T.BoxGeometry(w,h,d),m=new T.Mesh(g,typeof c=='string'?M(c):c);m.castShadow=m.receiveShadow=true;add(p,m,x,y,z);if(t){const o=new T.Mesh(r?new RoundedBoxGeometry(w+2*t,h+2*t,d+2*t,3,r+t):new T.BoxGeometry(w+2*t,h+2*t,d+2*t),ink);m.add(o)}return m}
function sol(p,g,c,x=0,y=0,z=0,t=.012){const m=new T.Mesh(g,typeof c=='string'?M(c):c);m.castShadow=m.receiveShadow=true;add(p,m,x,y,z);if(t)m.add(new T.Mesh(g,inkN(t)));return m}
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
function plane(p,w,h,tex,x,y,z,basic){const m=new T.Mesh(new T.PlaneGeometry(w,h),basic?new T.MeshBasicMaterial({map:tex,transparent:true}):new T.MeshToonMaterial({map:tex,gradientMap:gd,transparent:true}));m.receiveShadow=!basic;return add(p,m,x,y,z)}
// ---- light
sc.add(new T.HemisphereLight('#fff6e6','#8f86d8',1.75));
const sun=new T.DirectionalLight('#fff0d2',2.1);sc.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-7,right:7,top:8,bottom:-8,near:1,far:40});sun.shadow.bias=-.0008;sun.shadow.normalBias=.02;
// ---- building (floor n occupies y=(n-1)*F ..)
const F=3.35,CW=2.7,CH=2.95,CD=2.1,bd=new T.Group();sc.add(bd);
const doors=['#e2574c','#2f9e8f','#f2a33a','#4c7de0','#b05cc9','#7fb23c','#e56f9b','#37a3c9','#c98a3a','#d0453f'],walls=['#8f86cf','#7e9ad8','#9d86c9','#79a9c4'],rooms=['#e9a15b','#5db3a4','#d9728a','#6f8de0','#c7b04e'];
box(bd,CW+.5,F*24,.2,'#221a52',0,F*9,-1.75,0);
for(const s of[-1,1])box(bd,.3,F*24,.5,'#f0e2c0',s*(CW/2+.27),F*9,.95,.016).castShadow=false;
for(const s of[-1,1])box(bd,.07,F*24,.07,'#4b4391',s*(CW/2+.02),F*9,-1.3,0);
for(let n=0;n<13;n++){const y=(n-1)*F,f=new T.Group();f.position.y=y;bd.add(f);const L=-(CW/2+.42),R=CW/2+.42;
 for(const s of[-1,1])box(f,7,.34,3,'#f0e2c0',s*(CW/2+.42+3.5),-.18,-.35,.016);
 // corridor right
 box(f,7,F,.1,walls[(n+8)%4],R+3.5,F/2-.17,-1.6,0);box(f,7,.95,.05,'#4a4399',R+3.5,.47,-1.53,.01);
 const dc=doors[(n+9)%10],d=box(f,1.15,2.25,.1,dc,R+1.15,1.14,-1.45,.05);box(d,.8,.75,.04,dc,0,.55,.05,.012);box(d,.8,.85,.04,dc,0,-.45,.05,.012);sol(d,new T.SphereGeometry(.055,16,12),'#ffd34d',-.45,-.02,.1,.01);
 plane(d,.42,.34,cv(168,136,(g,w,h)=>{g.fillStyle='#1c1440';g.beginPath();g.roundRect(4,4,w-8,h-8,26);g.fill();g.fillStyle='#fff';g.font='92px R';g.textAlign='center';g.textBaseline='middle';g.fillText(n,w/2,h/2+6)}),0,.6,.1,true);
 box(f,.8,.03,.5,['#d0453f','#2f9e8f','#f2a33a'][(n+3)%3],R+1.15,.02,-1.1,.01);
 sol(f,new T.CylinderGeometry(.34,.26,.12,28),M('#fff7d8',{emissive:'#fff0b0',emissiveIntensity:.6}),R+1.2,F-.42,-.6,.014);
 if(n%2==0){sol(f,new T.CylinderGeometry(.2,.15,.36,20),'#f2efe6',R+2.3,.2,-1.1);for(let k=0;k<7;k++){const l=sol(f,new T.SphereGeometry(.16,14,10),k%2?'#3fae6a':'#2c8f58',R+2.3+Math.sin(k*2.4)*.2,.62+k*.1,-1.1+Math.cos(k*2.4)*.12,.012);l.scale.set(.62,1.35,.5);l.rotation.z=-Math.sin(k*2.4)*.7}}
 else box(f,.62,.8,.05,'#ffe9b0',R+2.45,1.65,-1.52,.03);
 // flat left
 box(f,7,F,.1,rooms[(n+10)%5],L-3.5,F/2-.17,-1.6,0);
 const w=box(f,1.2,1.3,.06,'#aee6ff',L-1.05,1.85,-1.52,.02);box(w,.06,1.3,.05,'#fff6e2',0,0,.03,.006);box(w,1.2,.06,.05,'#fff6e2',0,.1,.03,.006);for(const s of[-1,1])box(w,.24,1.6,.08,doors[(n+13)%10],s*.62,-.02,.07,.014);
 box(f,1.25,.42,.7,doors[(n+15)%10],L-1.05,.42,-1.05,.016,.1);box(f,1.25,.55,.2,doors[(n+15)%10],L-1.05,.78,-1.33,.016,.08)}
// ---- cabin
const cab=new T.Group();sc.add(cab);const cw='#8fabff';
box(cab,CW,CH,.08,cw,0,CH/2,-1.05,0);for(const s of[-1,1]){box(cab,.08,CH,CD,'#b9c8ff',s*(CW/2-.04),CH/2,0,0).castShadow=false;box(cab,.13,CH+.1,.13,'#f7f3ff',s*(CW/2),CH/2,1.02,.016)}
for(const x of[-.8,-.1,.6])box(cab,.012,CH-1,.01,'#4a5bb8',x,1.9,-1.005,0);
box(cab,CW,.8,.03,'#5868c9',0,.4,-1,.008);
box(cab,CW+.2,.2,CD+.1,'#f7f3ff',0,-.1,0,.02);{const c=box(cab,CW+.2,.2,CD+.1,'#f7f3ff',0,CH+.08,0,.02);c.castShadow=c.receiveShadow=false}
const ft=cv(512,512,(g)=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#d8593f':'#e9704f';g.fillRect(i*64,j*64,64,64)}});const fl=new T.Mesh(new T.PlaneGeometry(CW-.1,CD),new T.MeshToonMaterial({map:ft,gradientMap:gd}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;add(cab,fl,0,.006,0);
box(cab,1.3,.05,.8,M('#fffbe6',{emissive:'#fff6cf',emissiveIntensity:.9}),0,CH-.04,0,.016).castShadow=false;
const mir=box(cab,.95,1.15,.03,'#cfeaff',-.62,1.72,-.99,.04);mir.material=M('#d6efff',{emissive:'#9fcdf5',emissiveIntensity:.25});for(const[k,q]of[[-.15,.13],[.07,.05]]){const s=new T.Mesh(new T.PlaneGeometry(q,1.0),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.6}));s.rotation.z=-.5;add(mir,s,k,.02,.03).scale.y=.75}
const rail=sol(cab,new T.CylinderGeometry(.03,.03,CW-.2,12),'#ffd34d',0,.95,-.86,.01);rail.rotation.z=Math.PI/2;
sol(cab,new T.CylinderGeometry(.02,.02,60,8),'#0f0a28',0,CH+30,-.2,0);box(cab,.5,.2,.5,'#ffd34d',0,CH+.28,-.2,.016);
// buttons 1..20: a short man reaches only the 10th
const BY=n=>.62+n*.077;
const pan=box(cab,.3,1.75,.04,'#4a56ad',.92,1.43,-.985,.016,.02);
const bt=on=>cv(240,1400,(g,w,h)=>{const sy=h/1.75;for(let n=1;n<=20;n++){const y=h/2-(BY(n)-1.43)*sy,o=n==on;if(o){g.shadowColor='#ffd34d';g.shadowBlur=26}g.fillStyle=o?'#ffd34d':'#f4f1ff';g.beginPath();g.arc(w/2,y,27,0,7);g.fill();g.shadowBlur=0;g.lineWidth=4;g.strokeStyle='#140d2a';g.stroke();g.fillStyle='#1c1440';g.font='32px R';g.textAlign='center';g.textBaseline='middle';g.fillText(n,w/2,y+2)}});
plane(cab,.3,1.75,bt(10),.92,1.43,-.955);
box(cab,.46,.24,.05,'#1c1440',.92,2.5,-.98,.016,.03);
const dts={};const dig=(n,m=1)=>dts[n+'_'+m]??=cv(184,96,(g,w,h)=>{g.fillStyle='#ffb52e';g.font='74px R';g.textAlign='center';g.textBaseline='middle';g.fillText((m?'▲ ':'')+n,w/2,h/2+5)});const dsp=plane(cab,.44,.22,dig(1),.92,2.5,-.945,true);
// ---- the man: small, glasses, tubeteika, vest and bow tie
const man=new T.Group();cab.add(man);man.position.set(-.12,.01,.25);const SK='#f3b98c',VS='#f4603e',SH='#fff4de',TR='#35508f',HR='#33221f';
const hip=new T.Group();add(man,hip,0,.4,0);
const cap=(r,l)=>new T.CapsuleGeometry(r,l,8,18);
const legs=[-1,1].map(s=>{const g=new T.Group();add(hip,g,s*.095,.02,0);sol(g,cap(.085,.24),TR,0,-.17,0);const sh=sol(g,new T.SphereGeometry(.1,20,14),'#6b3a26',0,-.355,.05);sh.scale.set(.95,.6,1.55);return g});
const body=new T.Group();hip.add(body);
sol(body,new T.LatheGeometry([[0,-.06],[.15,-.05],[.195,.03],[.205,.13],[.18,.27],[.135,.37],[.07,.42],[0,.43]].map(p=>new T.Vector2(...p)),32),SH).scale.z=.82;
const vest=sol(body,new T.LatheGeometry([[.19,-.03],[.213,.04],[.222,.13],[.196,.27],[.155,.355]].map(p=>new T.Vector2(...p)),40,.24,Math.PI*2-.48),M(VS,{side:T.DoubleSide}),0,0,0,0);vest.scale.z=.84;
{const v=new T.Mesh(vest.geometry,inkN(.01));v.scale.z=.84;body.add(v)}
for(const y of[.05,.13,.21])sol(body,new T.SphereGeometry(.013,10,8),'#33221f',.0,y,.172,0);
const bow=add(body,new T.Group(),0,.375,.115);for(const s of[-1,1]){const b=sol(bow,new T.ConeGeometry(.045,.085,4),'#1f8f86',s*.04,0,0,.009);b.rotation.z=s*Math.PI/2;b.scale.z=.6}sol(bow,new T.SphereGeometry(.022,12,10),'#1f8f86',0,0,.01,.008);
const arms=[-1,1].map(s=>{const a=new T.Group();add(body,a,s*.185,.33,0);sol(a,cap(.055,.13),SH,0,-.09,0);const e=new T.Group();add(a,e,0,-.19,0);sol(e,cap(.05,.1),SH,0,-.06,0);const h=sol(e,new T.SphereGeometry(.062,20,16),SK,0,-.175,0);sol(e,new T.SphereGeometry(.026,12,10),SK,-s*.045,-.16,.035,.009);return{a,e}});
const hd=new T.Group();add(body,hd,0,.42,0);const HS=.245;
const skull=sol(hd,new T.SphereGeometry(HS,40,32),SK,0,.22,0,.014);skull.scale.set(1,1.04,.94);
const hair=sol(hd,new T.SphereGeometry(HS+.014,40,20,0,Math.PI*2,0,1.75),HR,0,.235,-.028,.01);hair.rotation.x=-.42;
for(const s of[-1,1]){const e=sol(hd,new T.SphereGeometry(.055,18,14),SK,s*.243,.19,.0,.01);e.scale.set(.6,1,.9);box(hd,.02,.1,.05,HR,s*.226,.235,.06,0)}
sol(hd,new T.SphereGeometry(.036,18,14),'#eb9f74',0,.165,.238,.009);
const eyes=[-1,1].map(s=>{const g=new T.Group();add(hd,g,s*.088,.235,.198);const w=sol(g,new T.SphereGeometry(.056,22,18),M('#ffffff',{emissive:'#ffffff',emissiveIntensity:.25}),0,0,0,.007);w.scale.z=.55;const p=new T.Group();add(g,p,0,0,.026);const q=new T.Mesh(new T.SphereGeometry(.029,18,14),new T.MeshBasicMaterial({color:'#1b1020'}));q.scale.z=.45;p.add(q);add(p,new T.Mesh(new T.SphereGeometry(.009,8,8),new T.MeshBasicMaterial({color:'#fff'})),.01,.012,.014);
 const lid=new T.Mesh(new T.TorusGeometry(.04,.008,8,18,Math.PI),new T.MeshBasicMaterial({color:'#1b1020'}));add(g,lid,0,-.012,.03);
 const br=sol(hd,cap(.012,.062),HR,s*.09,.325,.205,.005);br.rotation.z=Math.PI/2;
 const gl=new T.Mesh(new T.TorusGeometry(.074,.0085,10,32),M('#2b1d4f'));add(hd,gl,s*.088,.232,.236);return{g,w,p,lid,br,s}});
{const b=new T.Mesh(cap(.007,.02),M('#2b1d4f'));b.rotation.z=Math.PI/2;add(hd,b,0,.24,.25)}
const mus=[-1,1].map(s=>{const m=sol(hd,cap(.019,.055),HR,s*.036,.118,.232,.007);m.rotation.z=Math.PI/2+s*.32;m.rotation.y=-s*.25;return m});
const mouth=new T.Mesh(new T.SphereGeometry(.05,20,14),new T.MeshBasicMaterial({color:'#7a1f2b'}));add(hd,mouth,0,.072,.2);
const orn=cv(1024,160,(g,w,h)=>{g.fillStyle='#167a74';g.fillRect(0,0,w,h);g.fillStyle='#ffd34d';g.fillRect(0,0,w,14);g.fillRect(0,h-16,w,16);g.strokeStyle='#ffd34d';g.lineWidth=11;g.lineCap='round';for(let i=0;i<8;i++){const x=i*128+64;for(const s of[-1,1]){g.beginPath();g.moveTo(x,126);g.lineTo(x,84);g.bezierCurveTo(x,34,x+s*50,30,x+s*48,66);g.bezierCurveTo(x+s*46,92,x+s*20,88,x+s*24,68);g.stroke()}}});
const tk=add(hd,new T.Group(),0,.365,-.02);tk.rotation.x=-.1;const tb=new T.CylinderGeometry(.198,.232,.13,40,1,true);add(tk,new T.Mesh(tb,new T.MeshToonMaterial({map:orn,gradientMap:gd})),0,.03,0).castShadow=true;tk.children[0].add(new T.Mesh(tb,inkN(.012)));
const top=sol(tk,new T.SphereGeometry(.199,36,12,0,Math.PI*2,0,Math.PI/2),'#167a74',0,.095,0,.012);top.scale.y=.36;sol(tk,new T.SphereGeometry(.022,12,10),'#ffd34d',0,.172,0,.008);
man.scale.setScalar(1.06);
// ---- 2D layer
const c2=document.createElement('canvas');c2.width=W;c2.height=H;const g=c2.getContext('2d');document.body.append(c2);const K=W/1080;
const rr=(x,y,w,h,r,f,s,l)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=l;g.stroke()}};
const font=(f,s)=>{g.font=s+'px '+f};
function pop(t,a,d=.28){const x=cl((t-a)/d);return x==0?0:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2)}
function subs(t){for(const p of TL.phrases){if(t<p.a-.02||t>=p.b)continue;const o=1-sm(t,p.b-.12,p.b);
 // measure rows: [{f:'P'|'R',w:[[word,time]..]}]
 const rows=p.rows.map(r=>{let s=r.f=='R'?p.size||104:78;font(r.f,s);const tx=r.w.map(x=>x[0]).join(' ');let w=g.measureText(tx).width;if(w>690){s*=690/w;font(r.f,s);w=g.measureText(tx).width}return{...r,s,W:w}});
 const hs=rows.map(r=>r.f=='R'?r.s*1.02:r.s*1.05),tot=hs.reduce((a,b)=>a+b,0);let y=1330-tot/2;const wide=Math.max(...rows.map(r=>r.W));
 rows.forEach((r,i)=>{const cy=y+hs[i]/2;y+=hs[i];const x0=r.f=='R'?540-r.W/2:(i==0?540-wide/2+6:540+wide/2-r.W-6);font(r.f,r.s);g.textBaseline='middle';g.textAlign='left';let x=x0;const sp=g.measureText(' ').width;
  for(const[w,a]of r.w){const ww=g.measureText(w).width;if(t>=a-.02){g.save();
    if(r.f=='P'){const k=cl((t-a+.02)/.24);g.beginPath();g.rect(x-30,cy-r.s,(ww+60)*k,r.s*2);g.clip();g.globalAlpha=o;g.lineJoin='round';g.shadowColor='rgba(20,10,50,.9)';g.shadowBlur=18*K;g.strokeStyle='#1c1440';g.lineWidth=13;g.strokeText(w,x,cy);g.shadowBlur=0;g.fillStyle='#fff';g.fillText(w,x,cy)}
    else{const k=pop(t,a-.02,.26);g.globalAlpha=o*cl((t-a+.04)/.08);g.translate(x+ww/2,cy);g.scale(.72+.28*k,.72+.28*k);g.lineJoin='round';const gold=r.gold;g.shadowColor='rgba(20,10,50,.85)';g.shadowBlur=26*K;g.strokeStyle='#1c1440';g.lineWidth=20;g.strokeText(w,-ww/2,0);g.shadowColor=gold?'rgba(255,190,40,.75)':'rgba(255,240,190,.6)';g.shadowBlur=26*K;g.fillStyle=gold?'#ffd34d':'#fffdf2';g.fillText(w,-ww/2,0)}
    g.restore()}x+=ww+sp}})}}
function hud(t,fl){const n=Math.min(20,Math.floor(fl+.5));
 g.textAlign='center';g.textBaseline='middle';font('R',30);g.save();g.globalAlpha=.92;g.shadowColor='rgba(20,10,50,.8)';g.shadowBlur=10*K;g.lineJoin='round';g.lineWidth=9;g.strokeStyle='#1c1440';g.strokeText('@zhusupovna.g',540,246);g.fillStyle='#fff';g.fillText('@zhusupovna.g',540,246);g.restore();
 // floor badge
 const fr=Math.abs(fl+.5-Math.round(fl+.5)),b=1+.07*Math.max(0,1-Math.abs(fl+.5-n-.0)/.25)*(n>1?1:0);g.save();g.translate(540,350);g.scale(b,b);rr(-122,-68,244,136,34,'#1c1440','#ffd34d',7);g.fillStyle='#cfc6ff';font('R',27);g.fillText('ҚАБАТ',0,-38);g.fillStyle='#ffd34d';font('R',84);const tw=g.measureText(n).width;const mv=TL.go<t&&fl<9.99;g.fillText(n,mv?24:0,20);if(mv){const y=20-5*Math.sin(t*9);g.beginPath();g.moveTo(24-tw/2-50,y+16);g.lineTo(24-tw/2-14,y+16);g.lineTo(24-tw/2-32,y-16);g.fill()}g.restore();
 // ruler
 const X=112,y0=1080,y1=500,Y=f=>y0+(y1-y0)*(f-1)/19;rr(X-20,y1-26,40,y0-y1+52,20,'#1c1440','#0d0824',4);for(let i=1;i<=20;i++){g.fillStyle=i%10==0?'#fff':'#6d63b5';g.beginPath();g.arc(X,Y(i),i%10==0?7:4,0,7);g.fill()}
 const lab=(f,s,hi)=>{font('R',30);const w=g.measureText(s).width+34;rr(X+34,Y(f)-25,w,50,16,hi?'#ffd34d':'#1c1440','#0d0824',4);g.fillStyle=hi?'#1c1440':'#fff';g.fillText(s,X+34+w/2,Y(f)+2)};
 lab(10,'10',0);const h=pop(t,TL.home,.35);if(h>0){g.save();const q=X+34,yy=Y(20);g.translate(q,yy);g.scale(.8+.35*h,.8+.35*h);g.translate(-q,-yy);lab(20,'20 · үйі',1);g.restore();const pu=((t-TL.home)*1.2)%1;g.strokeStyle=`rgba(255,211,77,${1-pu})`;g.lineWidth=5;g.beginPath();g.arc(X,Y(20),10+pu*34,0,7);g.stroke()}else lab(20,'20',0);
 g.fillStyle='#ff5a3c';g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.arc(X,Y(fl),16,0,7);g.fill();g.stroke()}
const kf=(t,k)=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][1],k[i][1],sm(t,k[i-1][0],k[i][0]));return k.at(-1)[1]};
function fpos(t){const a=TL.go,b=TL.arrive,r=.9;if(t<=a)return 1;if(t>=b)return 10;const v=9/(b-a-r),u=t-a;if(u<r)return 1+v*u*u/(2*r);const w=b-t;if(w<r)return 10-v*w*w/(2*r);return 1+v*(u-r/2)}
window.frame=(t,q=.92)=>{const fl=fpos(t),y=(fl-1)*F;cab.position.y=y;const mv=TL.go<t&&t<TL.arrive?1:0;
 dsp.material.map=dig(Math.min(20,Math.floor(fl+.5)),mv);
 // acting
 const br=Math.sin(t*2.6),bob=mv*Math.sin(t*9)*.006;body.scale.set(1-br*.006,1+br*.012,1);man.position.y=.01+bob;const sq=Math.sin(cl((t-TL.go)/.45)*Math.PI)*.05;man.scale.set(1.06*(1+sq),1.06*(1-sq),1.06);
 hd.rotation.y=kf(t,TL.look);hd.rotation.x=kf(t,TL.nod)+Math.sin(t*1.9)*.015;hd.rotation.z=Math.sin(t*1.7)*.045;body.rotation.z=Math.sin(t*1.7)*.02;
 const hi=kf(t,TL.wave);arms[0].a.rotation.z=-.16-br*.02;arms[0].e.rotation.x=-.12;arms[1].a.rotation.z=mix(.16+br*.02,2.15,hi);arms[1].a.rotation.x=mix(0,-.25,hi);arms[1].e.rotation.z=hi*(.55+.42*Math.sin(t*15));
 legs.forEach(l=>l.rotation.x=0);const jy=kf(t,TL.joy);
 let bl=0;for(const b of TL.blink)bl=Math.max(bl,1-Math.abs(t-b)/.085);bl=Math.max(bl,0);
 for(const e of eyes){const cs=jy>.55;e.w.visible=e.p.visible=!cs;e.lid.visible=cs;e.g.scale.y=cs?1:Math.max(.08,1-bl);e.p.position.x=kf(t,TL.look)*.05;e.p.position.y=-kf(t,TL.nod)*.05;e.br.position.y=.322+.022*jy+.018*kf(t,TL.surp);e.br.rotation.z=Math.PI/2-e.s*.16}
 mouth.scale.set(.75+.35*jy,.12+.85*jy,.5);mouth.position.y=.078-.012*jy;mus.forEach((m,i)=>m.rotation.z=Math.PI/2+(i?1:-1)*mix(.32,.12,jy));
 // camera
 const c=TL.cam;const cx=kf(t,c.x),cy=kf(t,c.y),cz=kf(t,c.z),tx=kf(t,c.tx),ty=kf(t,c.ty),lag=mv*.0;cam.position.set(cx,y+cy+Math.sin(t*23)*.003*mv,cz);cam.lookAt(tx,y+ty+lag,0);cam.fov=36;cam.updateProjectionMatrix();
 sun.position.set(-5,y+8,11);sun.target.position.set(0,y+1.2,0);
 rn.render(sc,cam);g.setTransform(1,0,0,1,0,0);g.drawImage(rn.domElement,0,0);g.setTransform(K,0,0,K,0,0);
 const gr=g.createLinearGradient(0,1080,0,1920);gr.addColorStop(0,'rgba(20,12,50,0)');gr.addColorStop(.35,'rgba(20,12,50,.3)');gr.addColorStop(1,'rgba(20,12,50,.42)');g.fillStyle=gr;g.fillRect(0,1080,1080,840);
 hud(t,fl);subs(t);return c2.toDataURL('image/jpeg',q)};
window.ready=true;
