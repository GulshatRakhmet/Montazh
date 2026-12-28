import * as THREE from 'three';
const W=1080,H=1920,LIME=0xc8ff3d,V=(x,y,z)=>new THREE.Vector3(x,y,z);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k;
const ss=(a,b,t)=>{const k=cl((t-a)/(b-a));return k*k*(3-2*k)};
const eo=(a,b,t)=>1-Math.pow(1-cl((t-a)/(b-a)),4), ei=(a,b,t)=>Math.pow(cl((t-a)/(b-a)),3);
const back=(a,b,t)=>{const k=cl((t-a)/(b-a))-1;return 1+2.7*k*k*k+1.7*k*k};
const rnd=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const FL=-2.0;
const curve=new THREE.CatmullRomCurve3([[0,2],[0,-4],[1.3,-9],[.9,-14],[-1.3,-20],[-1,-26],[-1,-29.5],[.4,-32],[4,-33],[9,-33.4],[16,-33.6]].map(p=>V(p[0],FL,p[1])),false,'centripetal');
curve.arcLengthDivisions=600;const L=curve.getLength();
const P=d=>{if(d<0)return V(0,FL,2-d);if(d>L){const e=curve.getPointAt(1),t=curve.getTangentAt(1);return e.addScaledVector(t,d-L)}return curve.getPointAt(d/L)};
const T=d=>curve.getTangentAt(cl(d/L));
const G1=13,G2=23.5,G3=41,END=L+.6;
const K=[[2.65,3],[3.5,8.5],[4.4,G1],[4.95,18.5],[5.85,G2],[6.4,30],[6.85,33],[7.45,G3],[8.35,END],[20,END]];
// monotone cubic
const mS=K.slice(1).map((k,i)=>(k[1]-K[i][1])/(k[0]-K[i][0]));
const mm=K.map((k,i)=>i==0?mS[0]:i==K.length-1?0:(mS[i-1]*mS[i]<=0?0:2/(1/mS[i-1]+1/mS[i])));
const D=t=>{if(t<=K[0][0])return K[0][1];let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],u=cl((t-K[i][0])/h),u2=u*u,u3=u2*u;
 return(2*u3-3*u2+1)*K[i][1]+(u3-2*u2+u)*h*mm[i]+(-2*u3+3*u2)*K[i+1][1]+(u3-u2)*h*mm[i+1]};

const gl=document.createElement('canvas');
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);
const sc=new THREE.Scene();sc.background=new THREE.Color(0x050607);sc.fog=new THREE.Fog(0x050607,9,30);
const cam=new THREE.PerspectiveCamera(48,W/H,.1,80);
sc.add(new THREE.AmbientLight(0xffffff,.5));const key=new THREE.DirectionalLight(0xffffff,2.2);key.position.set(-3,6,5);sc.add(key);
const basic=(c,o={})=>new THREE.MeshBasicMaterial({color:c,...o});
const add={transparent:true,blending:THREE.AdditiveBlending,depthWrite:false};
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
const glowT=tex(256,256,x=>{const g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.3,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,256,256)});
function rrPts(w,h,q,z=0){const s=new THREE.Shape();const x=-w/2,y=-h/2;s.moveTo(x+q,y);s.lineTo(x+w-q,y);s.quadraticCurveTo(x+w,y,x+w,y+q);s.lineTo(x+w,y+h-q);s.quadraticCurveTo(x+w,y+h,x+w-q,y+h);s.lineTo(x+q,y+h);s.quadraticCurveTo(x,y+h,x,y+h-q);s.lineTo(x,y+q);s.quadraticCurveTo(x,y,x+q,y);return s}
function frame(w,h,q,th,mat){const p=rrPts(w,h,q).getSpacedPoints(160).slice(0,-1).map(v=>V(v.x,v.y,0));return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p,true),240,th,8,true),mat)}

// ---- floor grid
const grid=new THREE.GridHelper(120,60,0x2a2d30,0x191b1d);grid.position.set(4,FL-.06,-20);sc.add(grid);
// ---- road
function ribbon(fn,a,b,w,n,mat,y=0){const pos=[],idx=[];for(let i=0;i<=n;i++){const d=mix(a,b,i/n),p=fn(d),t=T(d),nx=-t.z,nz=t.x;pos.push(p.x+nx*w/2,FL+y,p.z+nz*w/2,p.x-nx*w/2,FL+y,p.z-nz*w/2);if(i<n){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);mat.side=THREE.DoubleSide;return new THREE.Mesh(g,mat)}
const RW=1.7,road=new THREE.Group();sc.add(road);
road.add(ribbon(P,0,L,RW,300,basic(0x121416),-.03));
for(const s of[-1,1]){const pts=[];for(let i=0;i<=260;i++){const d=L*i/260,p=P(d),t=T(d);pts.push(V(p.x-t.z*s*RW/2,FL,p.z+t.x*s*RW/2))}road.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),500,.028,6),basic(0xffffff)))}
const dashes=[];for(let d=.5;d<L-1;d+=1.3){const m=ribbon(P,d,d+.6,.09,5,basic(0x777c80));m.userData.d=d;road.add(m);dashes.push(m)}
// lime trail
const trailM=new THREE.ShaderMaterial({...add,side:THREE.DoubleSide,uniforms:{h:{value:0},o:{value:1}},vertexShader:'attribute float d;varying float v;varying vec2 q;void main(){v=d;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float h,o;varying float v;void main(){float k=(h-v)/5.;if(k<0.||k>1.)discard;float a=pow(1.-k,2.)*o;gl_FragColor=vec4(vec3(.78,1.,.24)*a,a);}'});
const tr=ribbon(P,0,L,.2,400,trailM,.02);{const a=[];for(let i=0;i<=400;i++){a.push(L*i/400,L*i/400)}tr.geometry.setAttribute('d',new THREE.Float32BufferAttribute(a,1))}sc.add(tr);
// decoy: the expected straight way
const decoy=new THREE.Group();for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.12,.55),basic(0xffffff,{transparent:true}));m.rotation.x=-Math.PI/2;m.position.set(-1,FL+.01,-31.4-i*1.05);decoy.add(m)}sc.add(decoy);
// ---- gates
function symbol(s,sz=300){return tex(512,512,x=>{x.fillStyle='#fff';x.font=`900 ${sz}px Mont`;x.textAlign='center';x.textBaseline='middle';x.fillText(s,256,276)})}
const gates=[];
function gate(d,draw){const g=new THREE.Group(),p=P(d),t=T(d);g.position.copy(p);g.lookAt(p.clone().sub(t));
 const fm=basic(0xffffff),f=frame(2.6,2.85,.42,.045,fm);f.position.y=1.43;g.add(f);
 const pm=basic(0xffffff,{map:draw,transparent:true,depthWrite:false}),pl=new THREE.Mesh(new THREE.PlaneGeometry(1.9,1.9),pm);pl.position.y=1.72;g.add(pl);
 const fill=new THREE.Mesh(new THREE.ShapeGeometry(rrPts(2.6,2.85,.42)),basic(0xffffff,{transparent:true,opacity:.05,depthWrite:false,side:2}));fill.position.y=1.43;g.add(fill);
 const wave=frame(2.6,2.85,.42,.02,basic(LIME,{...add}));wave.position.y=1.43;g.add(wave);
 const n=70,geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(n*3),3));const pts=new THREE.Points(geo,new THREE.PointsMaterial({color:LIME,size:.09,map:glowT,...add}));pts.frustumCulled=false;g.add(pts);
 sc.add(g);const o={g,fm,pm,pl,fill,wave,pts,f,d,n};gates.push(o);return o}
// ---- ball hero
const hero=new THREE.Group(),body=new THREE.Group();hero.add(body);sc.add(hero);
body.add(new THREE.Mesh(new THREE.SphereGeometry(.34,40,28),new THREE.MeshStandardMaterial({color:0x9fdc1c,emissive:LIME,emissiveIntensity:.3,roughness:.75})));
const face=new THREE.Group();body.add(face);const eyes=[];
for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.062,16,12),basic(0x0a0c08));e.scale.set(1,1.55,.5);e.position.set(s*.12,.06,.315);face.add(e);eyes.push(e);const h=new THREE.Mesh(new THREE.SphereGeometry(.02,8,8),basic(0xffffff));h.position.set(s*.12+.02,.1,.35);face.add(h)}
const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:LIME,opacity:.3,...add}));halo.scale.setScalar(2.1);hero.add(halo);
const pool=new THREE.Mesh(new THREE.PlaneGeometry(4,4),basic(LIME,{map:glowT,opacity:.35,...add}));pool.rotation.x=-Math.PI/2;sc.add(pool);
// ---- feed cards
const feed=new THREE.Group();sc.add(feed);const cards=[];const CW=2.1,CH=3.3,GAP=3.75;
let cT;function mkCards(){cT=tex(630,990,x=>{x.fillStyle='#15181a';x.beginPath();x.roundRect(0,0,630,990,70);x.fill();x.fillStyle='#4a4f53';x.beginPath();x.arc(315,360,88,0,7);x.fill();x.beginPath();x.roundRect(175,475,280,190,[95,95,24,24]);x.fill();x.fillStyle='#d8dcdf';x.beginPath();x.roundRect(80,790,390,30,15);x.fill();x.fillStyle='#6d7276';x.beginPath();x.roundRect(80,850,250,30,15);x.fill()});
 for(let i=0;i<9;i++){const g=new THREE.Group();const pl=new THREE.Mesh(new THREE.PlaneGeometry(CW,CH),basic(0xffffff,{map:cT,transparent:true}));g.add(pl);const fm=basic(0xffffff);const f=frame(CW,CH,.24,.026,fm);g.add(f);g.userData={fm,f};feed.add(g);cards.push(g)}}
const nums=[],ringG=new THREE.Group();let ringM;
function mkRing(){ringM=new THREE.ShaderMaterial({transparent:true,depthTest:false,uniforms:{k:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float k;varying vec2 u;void main(){float l=length(u);float w=fwidth(l);float a=smoothstep(.8-w,.8,l)*(1.-smoothstep(.95,.95+w,l));float an=fract(atan(u.x,u.y)/6.28318+1.);vec3 c=an<k?vec3(.78,1.,.24):vec3(.2);float bg=(1.-smoothstep(.95,.95+w,l))*.88;gl_FragColor=vec4(c*a,max(a,bg));}'});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(1.35,1.35),ringM);m.renderOrder=5;ringG.add(m);
 for(const s of['3','2','1','0']){const p=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.2),basic(0xffffff,{map:symbol(s,250),transparent:true,depthTest:false}));p.renderOrder=6;ringG.add(p);nums.push(p)}ringG.position.set(0,.28,.06);feed.add(ringG)}
// ---- finish play button
const fin=new THREE.Group();sc.add(fin);{const p=P(L+.6),t=T(L);fin.position.set(p.x,FL+1.95,p.z);fin.lookAt(fin.position.clone().sub(t))}
const finRingM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:2,uniforms:{k:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float k;varying vec2 u;void main(){float l=length(u);float w=fwidth(l);float a=smoothstep(.88-w,.88,l)*(1.-smoothstep(.98,.98+w,l));float an=fract(atan(u.x,u.y)/6.28318+1.);vec3 c=an<k?vec3(.78,1.,.24):vec3(.3);gl_FragColor=vec4(c,a);}'});
fin.add(new THREE.Mesh(new THREE.PlaneGeometry(3.5,3.5),finRingM));
const triS=new THREE.Shape();triS.moveTo(-.48,.72);triS.lineTo(.8,0);triS.lineTo(-.48,-.72);triS.closePath();
const triM=new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:.5,roughness:.5});
const tri=new THREE.Mesh(new THREE.ExtrudeGeometry(triS,{depth:.22,bevelEnabled:true,bevelSize:.1,bevelThickness:.08,bevelSegments:5}),triM);fin.add(tri);
const finW=[0,1,2].map(()=>{const m=new THREE.Mesh(new THREE.TorusGeometry(1.7,.018,8,96),basic(LIME,{...add}));fin.add(m);return m});
const cN=130,cGeo=new THREE.PlaneGeometry(.09,.15),conf=new THREE.InstancedMesh(cGeo,basic(0xffffff,{side:2}),cN);conf.frustumCulled=false;for(let i=0;i<cN;i++)conf.setColorAt(i,new THREE.Color(i%3?0xffffff:LIME));fin.add(conf);
// ---- dust
{const n=500,a=[];for(let i=0;i<n;i++)a.push(mix(-12,22,rnd(i)),mix(FL,7,rnd(i+900)),mix(6,-46,rnd(i+1800)));const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));sc.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xaab0b4,size:.05,map:glowT,...add})))}

const out=document.getElementById('c').getContext('2d');const sm=document.createElement('canvas');sm.width=270;sm.height=480;const sx=sm.getContext('2d');
const ac=document.createElement('canvas');ac.width=W;ac.height=H;const ax=ac.getContext('2d');
const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e3=new THREE.Euler();
const hit=[4.4,5.85,7.45];
function scrollAt(t){return 5*GAP*(1-eo(0,.75,t))+ -ei(1.95,2.4,t)*16}
function draw(t){
 // feed
 const s=scrollAt(t);feed.visible=t<2.45;
 cards.forEach((c,i)=>{const y=-(s)+ (i-1)*GAP;c.position.set(0,y,0);const f=cl(1-Math.abs(y)/1.6);c.userData.fm.color.setScalar(mix(.18,1,f));c.children[0].material.color.setScalar(mix(.35,1,f));c.rotation.y=.1*Math.sin(t*1.3)*f});
 const y0=t<1.95?0:-scrollAt(t);
 ringG.position.y=.28+y0;ringG.scale.setScalar(back(.65,.95,t));ringG.visible=t>.65;ringM.uniforms.k.value=1-cl((t-.8)/1.15);
 const ni=t<1.18?0:t<1.56?1:t<1.95?2:3,nt=[.8,1.18,1.56,1.95][ni];nums.forEach((n,i)=>{n.visible=i==ni;n.scale.setScalar(1+.5*(1-eo(nt,nt+.25,t)))});
 // hero
 const d=D(t);let p,sq=1,dir=T(d),yaw;
 const R=.34;
 if(t<1.98){const land=ei(.45,.8,t);const y=mix(5,CH/2+R,land);const im=Math.exp(-Math.max(0,t-.8)*9)*Math.cos((t-.8)*26);sq=t>.8?1-.32*im:1.15;p=V(0,y+(t>.8?-R*(1-sq):0),.05);yaw=.35*Math.sin((t-.8)*4)}
 else if(t<2.65){const k=(t-1.98)/.67;const a=V(0,CH/2+R,.05),b=P(D(t)).setY(FL+R);p=a.lerp(b,k);p.y+=3.6*k*(1-k);p.z+=4*k*(1-k);sq=1+.2*Math.sin(k*Math.PI);yaw=Math.PI*ss(.3,1,k)}
 else{p=P(d);const L0=[2.65,3.05,3.45,3.95,4.7,5.0,5.4,6.2,6.5,6.8,7.15,7.8,7.95,8.35],J=[.35,.35,.3,1.0,.3,.3,1.0,.3,.25,.3,.75,.2,2.1];let h=0,k=0;for(let i=0;i<J.length;i++)if(t>=L0[i]&&t<L0[i+1]){k=(t-L0[i])/(L0[i+1]-L0[i]);h=(i==J.length-1?J[i]*Math.sin(k*Math.PI/2):4*J[i]*k*(1-k))}
  if(t>=8.35)h=2.1;sq=t<8.35?1-.22*Math.max(0,1-Math.min(k,1-k)*9)+.08:1;p.y=FL+R+h;yaw=Math.atan2(dir.x,dir.z);for(const[a,b]of[[3.95,4.7],[5.4,6.2],[7.15,7.8]])yaw+=Math.PI*2*ss(a,b,t)}
 if(t>=7.95){const k=ss(7.95,8.35,t);const g=fin.position.clone().addScaledVector(T(L),-.75);g.y+=0;p.lerp(g,k);const off=back(8.45,8.95,t);if(t>8.45){p.y=fin.position.y+off*2.07;p.addScaledVector(T(L),off*.75)}yaw=Math.atan2(dir.x,dir.z)+Math.PI*eo(8.4,8.8,t);if(t>9){p.y+=Math.abs(Math.sin((t-9)*5.2))*.18*(1-ss(9.9,10.4,t))}}
 hero.position.copy(p);body.scale.set(1/Math.sqrt(sq),sq,1/Math.sqrt(sq));body.rotation.set(0,yaw,0);
 const bl=Math.min(1,Math.abs(t-1.45)/.07,Math.abs(t-9.5)/.07);eyes.forEach(e=>e.scale.y=1.55*Math.max(.1,bl));
 const ph=p.y-FL;pool.position.set(p.x,FL+.015,p.z);pool.material.opacity=.42*cl(1.3-ph*.4,0,1)*(t<2?0:1);
 trailM.uniforms.h.value=d;trailM.uniforms.o.value=ss(2.6,2.9,t)*(1-ss(8.3,8.8,t));
 road.visible=t>1.97;tr.visible=t>2.6;
 dashes.forEach(m=>{const k=cl((d-m.userData.d)*1.5);m.material.color.setHex(0x6a6f73).lerp(new THREE.Color(LIME),k*.8)});
 decoy.children.forEach((m,i)=>{m.material.opacity=ss(5.9,6.3,t)*(1-ss(6.8,7.1,t)*.6)*(1-i/11)});
 gates.forEach((g,i)=>{const h=hit[i],a=back(h-1.25,h-.7,t);g.g.visible=t>h-1.25;g.f.scale.setScalar(Math.max(.001,a));g.fill.scale.copy(g.f.scale);
  const k=eo(h,h+.5,t);g.fm.color.setHex(0xffffff).lerp(new THREE.Color(LIME),ss(h-.02,h+.05,t));g.fill.material.opacity=.05+.28*(t>h?1-eo(h,h+.35,t):0);
  g.pl.scale.setScalar(Math.max(.001,a*(1+k*.9)));g.pm.opacity=cl(a)*(1-k);
  g.wave.visible=t>h;g.wave.scale.setScalar(1+k*1.3);g.wave.material.opacity=1-k;
  g.pts.visible=t>h&&t<h+1;const ar=g.pts.geometry.attributes.position,u=t-h;for(let j=0;j<g.n;j++){const an=rnd(j)*6.283,v=1.5+4*rnd(j+50);const e=1-Math.exp(-3*u);ar.setXYZ(j,Math.cos(an)*(.4+v*e*.6),1.5+Math.sin(an)*(.4+v*e*.6)-2*u*u,(rnd(j+99)-.5)*3*e)}ar.needsUpdate=true;g.pts.material.opacity=1-cl(u)});
 // finish
 fin.visible=t>6.95;const F=8.45;finRingM.uniforms.k.value=mix(.0,1,eo(8.35,9.0,t));fin.scale.setScalar(Math.max(.001,ss(6.95,7.5,t))*(1+.13*Math.exp(-Math.max(0,t-F)*7)*(t>F?1:0)));
 tri.rotation.y=.35*Math.sin((t-F)*1.7);triM.emissiveIntensity=.5+(t>F?1.2*Math.exp(-(t-F)*5):0);triM.color.setHex(0xffffff);
 finW.forEach((m,i)=>{const k=eo(F+i*.12,F+.9+i*.12,t);m.visible=t>F+i*.12;m.scale.setScalar(1+k*(1+i*.5));m.material.opacity=1-k});
 conf.visible=t>F;{const u=Math.max(0,t-F);for(let i=0;i<cN;i++){const an=rnd(i+7)*6.283,v=1.2+3.2*rnd(i+70),e=1-Math.exp(-2.6*u);e3.set(u*6*rnd(i+3)+i,u*5*rnd(i+4),i);q.setFromEuler(e3);const z=Math.max(0,1-u/2.1);m4.compose(V(Math.cos(an)*v*e,Math.sin(an)*v*e+.8*e-.55*u*u,.4+2*rnd(i+8)*e),q,V(z,z,z));conf.setMatrixAt(i,m4)}conf.instanceMatrix.needsUpdate=true}
 // camera
 const a=V(.0+.25*Math.sin(t*.8),.55,mix(9.6,8.8,ss(0,1.9,t))),la=V(0,.75,0);
 const dd=Math.min(d,L-1.4);let b=V(0,0,0),n=0;for(let i=0;i<9;i++){b.add(P(dd-8.3+i*.45));n++}b.multiplyScalar(1/n);b.y=FL+2.7;
 let l=V(0,0,0);for(let i=0;i<5;i++)l.add(P(d-.2+i*.55));l.multiplyScalar(.2);l.y=FL+2.3;
 const k=ss(1.98,2.95,t);const pos=a.lerp(b,k),lk=la.lerp(l,k);
 const fk=ss(7.8,8.7,t);if(fk>0){const dirn=T(L),e=fin.position.clone().addScaledVector(dirn,-mix(12,11.3,ss(8.7,10.5,t)));e.y=fin.position.y+.1;pos.lerp(e,fk);lk.lerp(fin.position.clone().setY(fin.position.y+.38),fk)}
 let sh=0;for(const h of[.8,...hit,F])if(t>h)sh+=Math.exp(-(t-h)*9)*.07;pos.x+=sh*Math.sin(t*71);pos.y+=sh*Math.cos(t*83);
 cam.position.copy(pos);cam.up.set(0,1,0);cam.lookAt(lk);cam.fov=48+5*Math.exp(-Math.pow((t-7.15)/.35,2));cam.updateProjectionMatrix();
 r.render(sc,cam)}
const fast=[[0,.6],[1.95,2.95],[4.3,4.75],[5.75,6.2],[6.6,7.9]];
function renderAt(t){t=cl(t,0,10.5);const f=fast.some(([a,b])=>t>=a&&t<=b),N=f?12:1;ax.globalCompositeOperation='copy';
 for(let i=0;i<N;i++){draw(t+(N>1?(i/N-.5)*.6/30:0)<0?0:t+(N>1?(i/N-.5)*.6/30:0));ax.globalAlpha=1/(i+1);ax.globalCompositeOperation=i?'source-over':'copy';ax.drawImage(gl,0,0)}ax.globalAlpha=1;
 out.globalCompositeOperation='copy';out.filter='none';out.globalAlpha=1;out.drawImage(ac,0,0);
 sx.globalCompositeOperation='copy';sx.filter='contrast(1.5) brightness(.8)';sx.drawImage(ac,0,0,270,480);sx.filter='none';
 out.globalCompositeOperation='screen';out.imageSmoothingQuality='high';out.filter='blur(9px)';out.globalAlpha=.38;out.drawImage(sm,0,0,W,H);out.filter='blur(38px)';out.globalAlpha=.42;out.drawImage(sm,0,0,W,H);out.filter='none';out.globalAlpha=1}
window.__hf=window.__hf||{};window.__hf.buildReady=window.__hf.buildReady||{};
let ready=false;
window.__hf.buildReady.scene=document.fonts.load('900 100px Mont','3!?').then(()=>{mkCards();mkRing();
 gate(G1,symbol('!',380));gate(G2,symbol('?',380));gate(G3,tex(512,512,x=>{x.strokeStyle='#fff';x.lineWidth=62;x.lineJoin='round';x.lineCap='round';x.beginPath();x.moveTo(150,410);x.lineTo(150,220);x.lineTo(370,220);x.stroke();x.beginPath();x.moveTo(285,115);x.lineTo(395,220);x.lineTo(285,325);x.stroke()}));
 ready=true;renderAt(window.__hfThreeTime||0)});
window.addEventListener('hf-seek',e=>{if(ready)renderAt(e.detail.time)});
