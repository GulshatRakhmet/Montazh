import * as T from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
const Q=new URLSearchParams(location.search),W=+(Q.get('w')||720),H=W*16/9;
let sd=7;const R=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296},rr=(a,b)=>a+(b-a)*R(),pick=a=>a[Math.floor(R()*a.length)];
await document.fonts.load('100px M','АҚТӨБЕ');
const rn=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});rn.setSize(W,H);document.body.append(rn.domElement);
rn.toneMapping=T.ACESFilmicToneMapping;
const sc=new T.Scene(),cam=new T.PerspectiveCamera(58,W/H,1,2600);
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
// ---- sky
const skyM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{n:{value:1}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 d;uniform float n;float h(vec3 p){return fract(sin(dot(p,vec3(12.98,78.2,37.7)))*43758.5);}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 day=mix(vec3(.55,.62,.70),vec3(.30,.42,.60),pow(y,.6));
vec3 c=mix(vec3(.30,.13,.16),vec3(.055,.05,.15),smoothstep(0.,.16,y));c=mix(c,vec3(.008,.014,.05),smoothstep(.1,.6,y));
float cl=ns(v*vec3(5.,16.,5.))*.6+ns(v*vec3(11.,34.,11.))*.4;c+=vec3(.12,.07,.13)*smoothstep(.45,.85,cl)*smoothstep(.75,.05,y);
vec3 g=floor(v*230.);float s=step(.9965,h(g));c+=s*vec3(.8,.85,1.)*h(g+3.)*smoothstep(.12,.4,y);
gl_FragColor=vec4(mix(day,c,n),1.);}`});
const sky=new T.Mesh(new T.SphereGeometry(2000,48,32),skyM);sc.add(sky);
const pm=new T.PMREMGenerator(rn),es=new T.Scene();es.add(new T.Mesh(new T.SphereGeometry(500,32,16),skyM));
skyM.uniforms.n.value=1;const envN=pm.fromScene(es).texture;skyM.uniforms.n.value=0;const envD=pm.fromScene(es).texture;
const hemi=new T.HemisphereLight(0xffffff,0x888888,1),sun=new T.DirectionalLight(0xffffff,1);sun.position.set(-120,220,160);sc.add(hemi,sun);
// ---- facades
const CO=8,FL=10;
function facade(kind){const lit=[],wall={panel:'#a7a196',brick:'#8c5a45',glass:'#34465c',white:'#c9c6c0',beige:'#b89d78'}[kind];
 const cw=64,ch=64,w=CO*cw,h=FL*ch;for(let i=0;i<CO*FL;i++)lit.push(R()<(kind=='glass'?.42:.5)?pick(['#ffd08a','#ffbf6b','#ffe2b0','#ffcf90','#cfe2ff']):0);
 const rect=kind=='glass'?[3,5,58,52]:[13,14,38,36];
 const map=cv(w,h,(g)=>{g.fillStyle=wall;g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){g.fillStyle=`rgba(${R()<.5?0:255},${R()<.5?0:240},${R()<.5?0:220},.035)`;g.fillRect(R()*w,R()*h,rr(2,22),rr(1,8))}
  if(kind=='brick'){g.strokeStyle='rgba(30,10,5,.22)';for(let y=0;y<h;y+=8){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}}
  for(let r=0;r<FL;r++)for(let c=0;c<CO;c++){const x=c*cw,y=r*ch;g.fillStyle='rgba(0,0,0,.20)';g.fillRect(x,y+61,cw,3);if(kind=='panel')g.fillRect(x,y,2,ch);
   g.fillStyle=kind=='glass'?'#1b2a3c':'#e4e0d8';g.fillRect(x+rect[0]-3,y+rect[1]-3,rect[2]+6,rect[3]+6);g.fillStyle='#141c27';g.fillRect(x+rect[0],y+rect[1],rect[2],rect[3]);
   if(kind!='glass'&&c%4==1){g.fillStyle='#777068';g.fillRect(x+6,y+42,52,16);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(x+6,y+58,52,4)}}});
 const em=cv(w,h,(g)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);lit.forEach((l,i)=>{if(!l)return;const x=(i%CO)*cw+rect[0],y=Math.floor(i/CO)*ch+rect[1];const gr=g.createLinearGradient(0,y,0,y+rect[3]);gr.addColorStop(0,l);gr.addColorStop(1,'#7a4a1c');g.globalAlpha=rr(.45,1);g.fillStyle=gr;g.fillRect(x,y,rect[2],kind!='glass'&&(i%CO)%4==1?26:rect[3]);g.globalAlpha=1;g.fillStyle='rgba(20,14,10,.85)';g.fillRect(x+rect[2]/2-1,y,3,rect[3]);if(R()<.4){g.fillStyle='rgba(60,25,10,.55)';g.fillRect(x,y,rect[2]*.28,rect[3])}})});
 [map,em].forEach(t=>t.wrapS=t.wrapT=T.RepeatWrapping);
 return new T.MeshStandardMaterial({map,emissiveMap:em,emissive:0xffffff,emissiveIntensity:0,roughness:kind=='glass'?.18:.82,metalness:kind=='glass'?.55:0})}
const fac=['panel','brick','glass','white','beige'].map(facade),roof=new T.MeshStandardMaterial({color:0x34343a,roughness:.95}),grey=new T.MeshLambertMaterial({color:0xb9bdc4});
const city=new T.Group(),toy=new T.Group(),night=new T.Group(),bl=[];sc.add(city,toy,night);
function bld(x,z,w,h,d,m){const g=new T.BoxGeometry(w,h,d);g.translate(0,h/2,0);const u=g.attributes.uv,ou=Math.floor(R()*CO)/CO,ov=Math.floor(R()*FL)/FL;const F=3.3,C=3.6;
 for(let i=0;i<24;i++){const f=Math.floor(i/4),ln=f<2?d:w;if(f==2||f==3)continue;u.setXY(i,u.getX(i)*Math.max(2,Math.round(ln/C))/CO+ou,u.getY(i)*Math.round(h/F)/FL+ov)}
 const b=new T.Mesh(g,[m,m,roof,roof,m,m]);b.position.set(x,0,z);b.userData={m:b.material,del:Math.min(1,Math.abs(x)/260+R()*.35)};
 for(let k=0;k<2;k++){const s=new T.Mesh(new T.BoxGeometry(rr(2,w*.3),rr(1.5,4),rr(2,d*.3)),roof);s.position.set(rr(-w*.3,w*.3),h+1,rr(-d*.3,d*.3));b.add(s)}
 const p=new T.Mesh(new T.BoxGeometry(w+.8,.9,d+.8),roof);p.position.y=h+.2;b.add(p);city.add(b);bl.push(b);return b}
const signs=['ДӘРІХАНА','НАН','КОФЕ','ДҮКЕН','ТОЙХАНА','КІТАП','ГҮЛДЕР','АСХАНА'],sc2=['#ff4d6d','#31d7ff','#ffd23f','#5dff9b','#ff8a3d','#c58bff'],signM=[];
for(const sx of[-1,1])for(let r=0;r<5;r++)for(let i=0;i<22;i++){const z=290-i*30;if(i%5==4)continue;const x=sx*(38+r*40+rr(-2,2)),w=rr(19,25),d=rr(19,26);let h=pick([17,17,30,30,30,40,53])*(r==0?.85:1.05);if(r>1&&R()<.18)h=rr(65,95);
 const b=bld(x,z,w,h,d,h>60?fac[2]:pick(fac));
 if(r==0){const t=pick(signs),c=pick(sc2);const tex=cv(512,96,(g,W1,H1)=>{g.font='70px M';g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(t,W1/2,H1/2+4,W1-20)});
  const m=new T.MeshBasicMaterial({map:tex,transparent:true,side:T.DoubleSide,depthWrite:false});signM.push(m);
  const s=new T.Mesh(new T.PlaneGeometry(14,2.6),m);s.position.set(x-sx*(w/2+.4),6.4,z);s.rotation.y=-sx*Math.PI/2;night.add(s);
  const s2=new T.Mesh(new T.PlaneGeometry(11,2.1),m);s2.position.set(x-sx*w*.12,6.6,z+d/2+.4);night.add(s2);
  const v=new T.Mesh(new T.PlaneGeometry(d-1,3.6),new T.MeshBasicMaterial({color:pick([0xffc37a,0xffe0b0,0xbfe0ff])}));signM.push(v.material);v.position.set(x-sx*(w/2+.2),2.4,z);v.rotation.y=-sx*Math.PI/2;night.add(v)}}
// ---- ground, road
const asph=cv(1024,1024,(g,w,h)=>{g.fillStyle='#2b2c30';g.fillRect(0,0,w,h);for(let i=0;i<26000;i++){const v=rr(20,75)|0;g.fillStyle=`rgba(${v},${v},${v+4},.35)`;g.fillRect(R()*w,R()*h,rr(1,3),rr(1,4))}});asph.wrapS=asph.wrapT=T.RepeatWrapping;asph.repeat.set(30,40);
const gm=new T.MeshStandardMaterial({map:asph,roughness:.95}),grd=new T.Mesh(new T.PlaneGeometry(1600,1900),gm);grd.rotation.x=-Math.PI/2;grd.position.set(0,-.12,-250);sc.add(grd);
const RW=32,RL=900,rtex=cv(512,2048,(g,w,h)=>{g.drawImage(asph.image,0,0,w,h);g.drawImage(asph.image,0,0,w,h);const X=m=>w/2+m*w/RW;g.fillStyle='#e8e6da';for(const m of[-14.6,14.6])g.fillRect(X(m)-2,0,4,h);g.fillStyle='#e9c25a';g.fillRect(X(-.35)-2,0,3,h);g.fillRect(X(.35)-1,0,3,h);g.fillStyle='#e8e6da';for(const m of[-9.6,-5,5,9.6])for(let y=0;y<h;y+=170)g.fillRect(X(m)-2,y,4,70)});rtex.wrapT=T.RepeatWrapping;rtex.repeat.set(1,10);
const road=new T.Mesh(new T.PlaneGeometry(RW,RL),new T.MeshStandardMaterial({map:rtex,roughness:.9}));road.rotation.x=-Math.PI/2;road.position.set(0,.02,-90);sc.add(road);
const walk=new T.MeshStandardMaterial({color:0x6b6a68,roughness:.9});for(const s of[-1,1]){const w=new T.Mesh(new T.BoxGeometry(7,.5,RL),walk);w.position.set(s*(RW/2+3.5),.1,-90);city.add(w)}
const wet=new Reflector(new T.PlaneGeometry(RW,RL),{textureWidth:W*.75|0,textureHeight:H*.75|0,clipBias:.002,shader:{name:'wet',uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},map:{value:rtex}},
vertexShader:'uniform mat4 textureMatrix;varying vec4 vu;varying vec2 u;varying vec3 wp;void main(){u=uv;vu=textureMatrix*vec4(position,1.);wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`uniform sampler2D tDiffuse,map;varying vec4 vu;varying vec2 u;varying vec3 wp;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=vu.xy/vu.w;float w=n(wp.xz*vec2(.22,.09))*.65+n(wp.xz*vec2(.7,.4))*.35;float pud=smoothstep(.38,.62,w);vec2 rip=(vec2(n(wp.xz*3.),n(wp.xz*3.+9.))-.5)*.010*(1.2-pud);
vec3 c=vec3(0.);float sw=0.;for(int i=0;i<11;i++){float k=float(i)-5.;float g=exp(-k*k*.07);c+=texture2D(tDiffuse,p+rip+vec2(rip.x*k*.25,k*.0048*(1.25-pud))).rgb*g;sw+=g;}c/=sw;
vec3 a=texture2D(map,u*vec2(1.,10.)).rgb*vec3(.20,.21,.27);float fr=clamp(1.-normalize(cameraPosition-wp).y,0.,1.);gl_FragColor=vec4(a*(1.-.5*pud)+min(c,vec3(6.))*mix(.22,.80,pud)*(.35+.65*fr*fr),1.);}`}});
wet.rotation.x=-Math.PI/2;wet.position.set(0,.05,-90);sc.add(wet);
// ---- lamps, trees, cars
const add=(tex,c,o)=>new T.MeshBasicMaterial({map:tex,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,fog:false});
const rad=cv(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'#fff');q.addColorStop(.35,'#777');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,128,128)});
const pole=new T.MeshStandardMaterial({color:0x25262a,metalness:.6,roughness:.5}),bulb=new T.MeshBasicMaterial({color:0xffd9a0}),pool=add(rad,0xff9a45,.30);
const trunk=new T.MeshStandardMaterial({color:0x4a3626}),leaf=[0x2f4a2c,0x3c5930,0x57612e].map(c=>new T.MeshStandardMaterial({color:c,roughness:1,flatShading:true}));
const pg=new T.CylinderGeometry(.13,.2,11,6),ag=new T.BoxGeometry(3.6,.18,.18),bg=new T.BoxGeometry(1.5,.25,.6),lg=new T.IcosahedronGeometry(1.9,1),pq=new T.PlaneGeometry(24,24);
for(let z=300;z>-330;z-=26)for(const s of[-1,1]){const g=new T.Group();g.position.set(s*17.2,0,z);const p=new T.Mesh(pg,pole);p.position.y=5.5;const a=new T.Mesh(ag,pole);a.position.set(-s*1.7,11,0);const b=new T.Mesh(bg,bulb);b.position.set(-s*3.2,10.85,0);g.add(p,a);city.add(g);b.position.add(g.position);night.add(b);
 const q=new T.Mesh(pq,pool);q.rotation.x=-Math.PI/2;q.position.set(s*13,.3,z);night.add(q);
 for(const dz of[9,17]){const t=new T.Group();t.position.set(s*21,0,z-dz);const k=rr(.8,1.25);const tr=new T.Mesh(new T.CylinderGeometry(.16,.24,3,5),trunk);tr.position.y=1.5;t.add(tr);for(let i=0;i<4;i++){const l=new T.Mesh(lg,pick(leaf));l.position.set(rr(-1,1),rr(3.4,5.6),rr(-1,1));l.scale.setScalar(rr(.6,1));t.add(l)}t.scale.setScalar(k);city.add(t)}}
const cars=[],hl=new T.MeshBasicMaterial({color:0xfff4dc}),tl=new T.MeshBasicMaterial({color:0xff2416}),beam=add(rad,0xffe2b0,.35),glassM=new T.MeshStandardMaterial({color:0x0c1016,roughness:.1,metalness:.6});
for(let i=0;i<46;i++){const dir=i%2?1:-1,g=new T.Group(),c=new T.MeshStandardMaterial({color:pick([0xe8e8ea,0xd8d8dc,0x15171b,0x8c1f24,0x2a4a7a,0x9a9da3]),metalness:.5,roughness:.3});
 const b=new T.Mesh(new T.BoxGeometry(1.9,.75,4.5),c);b.position.y=.75;const t=new T.Mesh(new T.BoxGeometry(1.65,.62,2.3),glassM);t.position.set(0,1.4,-.2);const rf=new T.Mesh(new T.BoxGeometry(1.5,.08,1.9),c);rf.position.set(0,1.74,-.2);g.add(b,t,rf);
 for(const s of[-.65,.65]){const h=new T.Mesh(new T.BoxGeometry(.45,.24,.1),hl);h.position.set(s,.85,2.28);const l=new T.Mesh(new T.BoxGeometry(.5,.2,.1),tl);l.position.set(s,.9,-2.28);h.userData.l=l.userData.l=1;g.add(h,l)}
 const q=new T.Mesh(new T.PlaneGeometry(5,12),beam);q.rotation.x=-Math.PI/2;q.position.set(0,.12,7.5);q.userData.l=1;g.add(q);
 g.rotation.y=dir>0?0:Math.PI;const lane=pick([2.6,7.3,12]);cars.push({g,dir,x:-dir*lane,z0:rr(-300,340),v:rr(11,17)});city.add(g)}
// ---- mosque
const mos=new T.Group();mos.position.set(0,0,-440);const stone=new T.MeshStandardMaterial({color:0xeeeae0,roughness:.6}),gold=new T.MeshStandardMaterial({color:0xe2a93a,metalness:.75,roughness:.28}),up=cv(8,256,g=>{const q=g.createLinearGradient(0,256,0,0);q.addColorStop(0,'#ffe0ae');q.addColorStop(.45,'#c98f52');q.addColorStop(1,'#5b4a52');g.fillStyle=q;g.fillRect(0,0,8,256)});stone.emissiveMap=up;stone.emissive=new T.Color(0xffffff);stone.emissiveIntensity=0;gold.emissive=new T.Color(0xffa030);gold.emissiveIntensity=0;
const mk=(g,m,x,y,z)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);mos.add(o);return o},arch=new T.MeshStandardMaterial({color:0x26435e,roughness:.4,emissive:0xffc070,emissiveIntensity:0});
const dome=(r,x,y,z)=>{const pts=[];for(let i=0;i<=24;i++){const a=i/24;pts.push(new T.Vector2(r*Math.cos(a*Math.PI/2)*(1+.12*Math.sin(a*Math.PI)),r*1.18*Math.sin(a*Math.PI/2)))}mk(new T.LatheGeometry(pts,40),gold,x,y,z);mk(new T.CylinderGeometry(.12*r/6,.2*r/6,r*.55,6),gold,x,y+r*1.4,z)};
mk(new T.BoxGeometry(76,24,60),stone,0,12,0);mk(new T.BoxGeometry(52,12,44),stone,0,30,0);mk(new T.CylinderGeometry(18,18,9,40),stone,0,40,0);dome(18.5,0,44,0);for(const x of[-1,1])for(const z of[-1,1]){mk(new T.CylinderGeometry(6,6,5,24),stone,x*27,26,z*20);dome(6.3,x*27,28,z*20)}
mk(new T.BoxGeometry(24,31,5),stone,0,15.5,31);
const ash=(w,h)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2,h*.62);s.quadraticCurveTo(-w/2,h*.88,0,h);s.quadraticCurveTo(w/2,h*.88,w/2,h*.62);s.lineTo(w/2,0);return new T.ShapeGeometry(s,16)};mk(ash(15,26),arch,0,0,33.7);for(const i of[-30,-22,22,30]){mk(ash(5,15),arch,i,3,30.2)}for(let i=-3;i<4;i++)mk(ash(4,8),arch,i*7,25.3,22.2);
for(const x of[-1,1])for(const z of[-1,1]){const X=x*47,Z=z*36;mk(new T.BoxGeometry(9,20,9),stone,X,10,Z);mk(new T.CylinderGeometry(2.7,3.4,44,20),stone,X,42,Z);mk(new T.CylinderGeometry(4.6,3.2,2.4,20),stone,X,45,Z);mk(new T.CylinderGeometry(4.3,2.8,2.4,20),stone,X,64,Z);mk(new T.CylinderGeometry(2.1,2.3,10,20),stone,X,70,Z);mk(new T.ConeGeometry(3,12,20),gold,X,81,Z)}
city.add(mos);const halo=new T.Mesh(new T.PlaneGeometry(330,260),add(rad,0xb0683a,.22));halo.position.set(0,45,-490);night.add(halo);
// ---- АҚТӨБЕ sign
const LT=cv(2048,400,(g,w,h)=>{g.font='330px M';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText('АҚТӨБЕ',w/2,h/2-10,w-60)});
const sgF=new T.MeshBasicMaterial({map:LT,alphaTest:.5,color:0xffffff}),sgB=new T.MeshStandardMaterial({map:LT,alphaTest:.5,color:0xb01f30}),sg=new T.Group();for(let i=0;i<9;i++){const p=new T.Mesh(new T.PlaneGeometry(56,10.9),i==8?sgF:sgB);p.position.set(0,8,i*.22);sg.add(p)}const bs=new T.Mesh(new T.BoxGeometry(58,2.6,5),walk);bs.position.y=1.3;sg.add(bs);sg.position.set(0,0,-352);city.add(sg);
// ---- toy version
const tc=[0xe8b04a,0x4b8fd6,0xd9605a,0x6cb86a,0xd8d4c8].map(c=>new T.MeshLambertMaterial({color:c}));
for(const s of[-1,1])for(let r=0;r<3;r++)for(let i=0;i<13;i++){const h=rr(12,34),b=new T.Mesh(new T.BoxGeometry(20,h,20),pick(tc));b.position.set(s*(36+r*46),h/2,280-i*52);toy.add(b)}
const tg=new T.Mesh(new T.PlaneGeometry(1600,1900),new T.MeshLambertMaterial({color:0x7fae6a}));tg.rotation.x=-Math.PI/2;tg.position.set(0,0,-250);const trd=new T.Mesh(new T.PlaneGeometry(RW,RL),new T.MeshLambertMaterial({color:0x777b82}));trd.rotation.x=-Math.PI/2;trd.position.set(0,.1,-90);toy.add(tg,trd);
for(let z=340;z>-500;z-=22){const l=new T.Mesh(new T.BoxGeometry(1,.1,9),tc[4]);l.position.set(0,.2,z);toy.add(l)}
{const b=new T.Mesh(new T.BoxGeometry(70,30,40),tc[4]);b.position.set(0,15,-440);const d=new T.Mesh(new T.SphereGeometry(18,10,6),tc[0]);d.position.set(0,32,-440);toy.add(b,d);for(const s of[-1,1]){const m=new T.Mesh(new T.CylinderGeometry(4,4,64,6),tc[4]);m.position.set(s*44,32,-430);const c=new T.Mesh(new T.ConeGeometry(6,12,6),tc[0]);c.position.set(s*44,70,-430);toy.add(m,c)}}
const tcars=[];for(let i=0;i<14;i++){const c=new T.Mesh(new T.BoxGeometry(3,2,6),pick(tc));toy.add(c);tcars.push([c,i%2?1:-1,rr(-300,340)])}
// ---- post
const rt=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:4,depthTexture:new T.DepthTexture(W,H)});const cp=new EffectComposer(rn,rt);cp.addPass(new RenderPass(sc,cam));
const dof=new ShaderPass({uniforms:{tDiffuse:{value:null},tDepth:{value:null},f:{value:120},a:{value:1},px:{value:new T.Vector2(1/W,1/H)}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse,tDepth;uniform float f,a;uniform vec2 px;float z(vec2 p){float d=texture2D(tDepth,p).x*2.-1.;return 2.*2600./(2601.-d*2599.);}
float coc(float d){return clamp(abs(d-f)/d*a-.10*a,0.,1.);}void main(){float d0=z(u),c0=coc(d0);vec3 s=texture2D(tDiffuse,u).rgb;float w=1.;float M=px.y*float(${H})*.0088;for(int i=1;i<56;i++){float r=sqrt(float(i)/56.),t=float(i)*2.39996;vec2 o=vec2(cos(t),sin(t)*.5625)*r*M;vec2 q=u+o*1.;float d=z(q),c=coc(d);if(d>d0)c=min(c,c0*1.3);float k=smoothstep(r-.12,r+.02,c);vec3 q3=min(texture2D(tDiffuse,q).rgb,vec3(9.));s+=q3*k;w+=k;}gl_FragColor=vec4(s/w,1.);}`});
const dr=dof.render.bind(dof);dof.render=(r,wb,rb,...x)=>{dof.uniforms.tDepth.value=rb.depthTexture;dr(r,wb,rb,...x)};cp.addPass(dof);
const bloom=new UnrealBloomPass(new T.Vector2(W/2,H/2),.34,.5,.95);cp.addPass(bloom);cp.addPass(new OutputPass());
const gr=new ShaderPass({uniforms:{tDiffuse:{value:null},k:{value:1},t:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float k,t;void main(){vec3 c=texture2D(tDiffuse,u).rgb;float l=dot(c,vec3(.3,.6,.1));vec3 g=mix(vec3(l),c,1.14);g+=mix(vec3(-.012,.004,.030),vec3(.03,.008,-.025),smoothstep(.1,.7,l));g=mix(g,g*g*(3.-2.*g),.35);g*=1.-.30*smoothstep(.45,1.,length((u-.5)*vec2(.8,1.1))*1.35);g+=(fract(sin(dot(u+t,vec2(12.9,78.2)))*43758.5)-.5)*.022;gl_FragColor=vec4(mix(c,g,k),1.);}`});cp.addPass(gr);
const ease=x=>{x=Math.min(1,Math.max(0,x));return 1-Math.pow(1-x,3)};
window.frame=(t,S,grow=1)=>{ // S: 0 toy 1 city 2 hdri 3 reflections 4 bloom 5 dof
 const u=t/34.4,z=265-430*u-20*u*u;cam.position.set(Math.sin(t*.32)*5,46-21*(u*u*(3-2*u)),z);cam.up.set(Math.sin(t*.32+1)*.018,1,0);cam.lookAt(Math.sin(t*.27)*3,17+9*u,z-150);
 sky.position.copy(cam.position);toy.visible=S==0;city.visible=S>0;const N=S>=2;grd.visible=S>0;road.visible=S>0&&S<3;wet.visible=S>=3;night.visible=N;
 skyM.uniforms.n.value=N?1:0;sc.environment=N?envN:(S==1?envD:null);sc.environmentIntensity=N?2.6:.5;sc.fog=S==0?null:N?new T.FogExp2(0x1d1524,.0021):new T.FogExp2(0x98a3b0,.0022);
 hemi.color.set(N?0x5566aa:0xffffff);hemi.groundColor.set(N?0x6b4326:0x888888);hemi.intensity=N?1.0:S==0?2.2:1.3;sun.color.set(N?0x7f97d8:0xffffff);sun.intensity=N?.8:S==0?1.6:1.3;rn.toneMappingExposure=N?1.15:.8;
 const L=S>=4;fac.forEach(m=>m.emissiveIntensity=N?(L?1.9:.75):0);stone.emissiveIntensity=N?(L?.95:.6):0;gold.emissiveIntensity=N?(L?.3:.15):0;arch.emissiveIntensity=N?(L?1.6:.6):0;
 bulb.color.setRGB(1,.72,.40).multiplyScalar(L?3.6:1.3);hl.color.setRGB(1,.92,.75).multiplyScalar(L?6:1.4);tl.color.setRGB(1,.06,.03).multiplyScalar(L?5:1.2);pool.opacity=L?.36:.2;halo.visible=L;sgF.color.setRGB(1,.97,.92).multiplyScalar(N?(L?1.15:.95):.7);
 signM.forEach(m=>{m.userData.c??=m.color.clone();m.color.copy(m.userData.c).multiplyScalar(L?1.35:.8)});
 bl.forEach(b=>{b.material=S==1?grey:b.userData.m;const k=S==1?ease(grow*2-b.userData.del):1;b.scale.y=Math.max(.001,k);b.visible=k>.002});
 cars.forEach(c=>{let q=c.z0+c.dir*c.v*t;q=((q+340)%680+680)%680-340;c.g.position.set(c.x,0,q);c.g.children.forEach(o=>{if(o.userData.l)o.visible=N})});
 tcars.forEach(([c,d,z0])=>{c.position.set(-d*7,1.2,((z0+d*13*t+340)%680+680)%680-340)});
 dof.enabled=S>=5;{const e=Math.min(1,Math.max(0,(t-26.9)/1.2)),k=(t<3?1:e*e*(3-2*e));dof.uniforms.f.value=80+(cam.position.z+400-80)*k;dof.uniforms.a.value=1-.35*k};bloom.enabled=L;gr.uniforms.k.value=S>=5?1:0;gr.uniforms.t.value=t%7;cp.render();return rn.domElement.toDataURL('image/jpeg',.95)};
window.ready=1;
