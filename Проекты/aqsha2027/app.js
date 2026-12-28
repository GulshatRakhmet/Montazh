// ============ Челлендж 2027: 667 950 ₸ — барлық сахналар canvas-та, уақыт t бойынша ============
const W=1080,H=1920,cv=document.getElementById('c');let g=cv.getContext('2d');const LAY=new OffscreenCanvas(W,H).getContext('2d');
const RED='#E5291F',DR='#B3140E',INK='#1E1517',MUT='#8C7F7F',GOLD='#F4AE1C',BG='#F7F2EF';
const M=['Қаңтар','Ақпан','Наурыз','Сәуір','Мамыр','Маусым','Шілде','Тамыз','Қыркүйек','Қазан','Қараша','Желтоқсан'];
const V=[4960,12740,23250,31650,42160,49950,61070,70680,77550,89590,95850,108500];
const CUM=V.reduce((a,v)=>(a.push((a.at(-1)||0)+v),a),[]);
const fmt=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,'\u00a0');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k;
const io=x=>{x=cl(x);return x*x*(3-2*x)},eo=x=>1-Math.pow(1-cl(x),4),back=x=>{x=cl(x);const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const p=(t,s,d)=>cl((t-s)/d);
let TM,IMG={},m,TT={},SUBS=[],EV=[];const ev=(t,k,v=1)=>EV.push([+t.toFixed(3),k,v]);
const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
// ---------- субтитр: сөз|бастапқы уақыт; * = сан
const RAW=[
"Тшш!|1.27 Ешкімге|2.34 айтпа…|2.7",
"Жыл|3.76 соңында|3.94 қолыңда|4.56 / *667_950|5.14 *теңге|6.86","болғанын|7.08 қалайсың|7.5 ба?|7.94",
"Онда|9.09 видеоны|9.28 соңына|9.72 дейін|10.08 көр!|10.36",
"Саған|11.05 керемет|11.32 ақша|11.88 жинау|12.26 әдісін|12.62 айтамын.|12.94",
"1|14.25 қаңтардан|14.54 бастап|15.0","күніне|15.36 *10|15.72 *теңгеден|15.94 жинаймыз.|16.4",
"Әр|17.59 келесі|17.76 күні|18.16 жинайтын|18.42 ақшаңды|19.04", "тағы|19.4 *10|19.76 *теңге|19.94 қосып|20.22 отырасың.|20.6",
"Мысалы:|21.72 / 1|22.04 қаңтар|22.54 —|22.8 *10|22.84 *теңге,|23.02","2|23.48 қаңтар|24.06 —|24.3 *20|24.38 *теңге,|24.62","3|25.63 қаңтар|25.88 —|26.1 *30|26.22 *теңге.|26.44",
"Осылай|27.51 күн|27.66 сайын|27.94 жалғаса|28.24 береді.|28.68",
"Бірақ|30.12 күн|30.67 сайын|30.8 ақша|31.06 саламын|31.3 деп|31.76", "миға|31.9 артық|32.2 нагрузка|32.54 тастамас|33.0 үшін,|33.4",
"жинақты|34.21 бірден|34.68 *12|35.18 *айға|35.42 бөліп|35.86 таста!|36.16",
"Мысалы,|37.33 қаңтар|37.78 айында|38.34 / *4_960|38.7 *теңге,|39.76","ақпанда|40.77 / *12_740|41.18 *теңге|42.42 деп,|42.76",
"бірақ|43.71 желтоқсан|43.9 айында|44.38 төленетін|44.7 ақшаны|45.26","алдын|45.64 ала|46.12 ойластырып|46.26 қоюды|46.88 ұмытпа!|47.24",
"Алдын|48.41 ала|48.6 жоспарлау|48.92 арқылы|49.5","бұл|49.9 сомаға|50.22 оңай|50.62 жетуге|50.92 болады.|51.32",
"Арнайы|52.45 депозит|52.82 ашып,|53.3","сол|53.64 айдың|53.94 ақшасын|54.32 жинап|54.78 отырсаң,|55.1",
"жыл|55.92 соңында|56.08 / *667_950|56.56 *теңгең|57.98","қолыңда|58.82 болады!|59.26",
"Ең|60.49 бастысы|60.66 —|61.1 тәртіп!|61.14","Аздан|62.26 баста,|62.64 бірақ|63.49 тоқтама!|63.76",
"Ақша|65.22 жинай|65.46 алмайтын|65.76 досыңа|66.16 жіберіп|66.5 қой,|66.9","видеоны|67.52 өзіңе|67.84 сақта!|68.2",
"1|69.1 қаңтардан|69.4 бастап|69.88 жинап|70.2 көр,|70.56","жыл|71.22 соңында|71.36 өзіңе|71.78 керемет|72.14 сыйлық|72.62","алуға|72.98 мүмкіндігің|73.4 бар!|73.92"];
function init(tm){TM=tm;
 m=s=>{let o=null;for(const [a,b,c] of tm.tab){if(s<a){o=o??c;break}o=c+Math.min(s,b)-a;if(s<=b)break}o=(o??0)/tm.tempo;return o>tm.brk+.001?o+tm.BREAK:o};
 SUBS=RAW.map(l=>{const pr=l.split(' '),bk=pr.indexOf('/');const w=pr.filter(q=>q!='/').map(q=>{let[a,b]=q.split('|');const n=a[0]=='*';return{w:a.replace('*','').replace('_','\u00a0'),n,t:m(+b)}});return{w,bk,s:w[0].t-.06}});
 SUBS.forEach((s,i)=>{const n=SUBS[i+1];s.e=n?Math.min(n.s,s.w.at(-1).t+1.1):tm.dur-.1;if(n&&n.s-s.e<.35)s.e=n.s});
 const b={A:-1,B:3.72,C:9.02,D:14.2,E:21.62,F:30.06,G:37.27,H:48.35,I:52.38,J:60.43,K:65.17,L:69.04};let ks=Object.keys(b);
 ks.forEach((k,i)=>TT[k]=[i?m(b[k])-.12:-1,i<ks.length-1?m(b[ks[i+1]])-.12:99]);
 events()}
// ---------- көмекшілер
const font=(s,w=800)=>g.font=`${w} ${s}px Mont`;
function txt(s,x,y,sz,c=INK,w=800,al='center',maxw){let z=sz;font(z,w);if(maxw){const q=g.measureText(s).width;if(q>maxw){z*=maxw/q;font(z,w)}}g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y+z*.03);return z}
function rr(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function card(x,y,w,h,r=36,fill='#fff',sh=.12){g.save();g.shadowColor=`rgba(90,20,15,${sh})`;g.shadowBlur=38;g.shadowOffsetY=16;rr(x,y,w,h,r);g.fillStyle=fill;g.fill();g.restore()}
const redG=(x,y,w,h)=>{const q=g.createLinearGradient(x,y,x+w,y+h);q.addColorStop(0,'#F4463A');q.addColorStop(.55,RED);q.addColorStop(1,'#C21C14');return q};
function at(x,y,s,a,f,rot=0){if(a<=.003||s<=.003)return;g.save();g.globalAlpha*=cl(a);g.translate(x,y);g.rotate(rot);g.scale(s,s);f();g.restore()}
function coin(x,y,d,rot=0,a=1){const i=((Math.round(rot*48)%48)+48)%48;g.save();g.globalAlpha*=cl(a);const D=d*1.2;g.drawImage(IMG['coin'+String(i).padStart(2,'0')],x-D/2,y-D/2,D,D);g.restore()}
function jar(x,y,h,k){const w=h*640/760;k=cl(k)*24;const a=Math.floor(k),f=k-a;g.save();g.fillStyle='rgba(80,20,15,.13)';g.filter='blur(14px)';g.beginPath();g.ellipse(x,y-h*.055,w*.38,h*.045,0,0,7);g.fill();g.filter='none';
 g.drawImage(IMG['jar'+String(a).padStart(2,'0')],x-w/2,y-h,w,h);if(f>.02&&a<24){g.globalAlpha*=f;g.drawImage(IMG['jar'+String(a+1).padStart(2,'0')],x-w/2,y-h,w,h)}g.restore()}
const jarTop=(y,h,k)=>y-h*(.13+.62*cl(k));
function sum(v,x,y,sz,c,maxw){txt(fmt(v)+' ₸',x,y,sz,c,900,'center',maxw)}
function limb(pts,w,c){g.beginPath();g.moveTo(...pts[0]);if(pts.length==3){g.lineTo(...pts[1]);g.lineTo(...pts[2])}else g.lineTo(...pts[1]);g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.strokeStyle=c;g.stroke()}
function ik(a,b,l1,l2,dir){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.hypot(dx,dy),l1+l2-1);const an=Math.atan2(dy,dx),q=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));return[a[0]+Math.cos(an+dir*q)*l1,a[1]+Math.sin(an+dir*q)*l1]}
const SK='#E9B08E',SK2='#D7976F',HAIR='#2B1A1A';
// ересек адам: (0,0) = мойын түбі
function person(x,y,s,hand,o={}){const t=o.t||0;g.save();g.translate(x,y);g.scale(s,s);const br=Math.sin(t*2)*2.5,tilt=(o.tilt||0)+Math.sin(t*1.3)*.012;const jk=o.jk||'#A11C1A',jk2=o.jk2||'#85120F';
 g.save();g.rotate(tilt);g.fillStyle=HAIR;g.beginPath();g.moveTo(-98,-150);g.bezierCurveTo(-118,-300,118,-300,100,-150);g.bezierCurveTo(104,-70,128,-30,112,46);g.bezierCurveTo(60,72,-66,72,-112,46);g.bezierCurveTo(-130,-30,-102,-70,-98,-150);g.fill();g.restore();
 // дене
 const q=g.createLinearGradient(-200,0,200,300);q.addColorStop(0,jk);q.addColorStop(1,jk2);g.fillStyle=q;g.beginPath();g.moveTo(-46,8+br);g.bezierCurveTo(-120,28,-196,46,-212,130);g.lineTo(-232,430);g.lineTo(232,430);g.lineTo(212,130);g.bezierCurveTo(196,46,120,28,46,8+br);g.closePath();g.fill();
 g.fillStyle='#FFF8F3';g.beginPath();g.moveTo(-50,6+br);g.lineTo(0,215);g.lineTo(50,6+br);g.closePath();g.fill();
 g.fillStyle=SK2;g.beginPath();g.moveTo(-36,-60);g.lineTo(-40,14+br);g.quadraticCurveTo(0,78+br,40,14+br);g.lineTo(36,-60);g.fill();
 g.fillStyle=jk;g.beginPath();g.moveTo(-50,4+br);g.lineTo(-92,30);g.lineTo(-74,110);g.lineTo(-52,118);g.lineTo(0,232);g.closePath();g.fill();g.beginPath();g.moveTo(50,4+br);g.lineTo(92,30);g.lineTo(74,110);g.lineTo(52,118);g.lineTo(0,232);g.closePath();g.fill();
 g.strokeStyle='rgba(60,5,5,.35)';g.lineWidth=3;g.beginPath();g.moveTo(-50,4+br);g.lineTo(0,232);g.lineTo(50,4+br);g.moveTo(0,232);g.lineTo(0,430);g.stroke();
 // бас
 g.save();g.rotate(tilt);g.fillStyle=SK;g.beginPath();g.moveTo(-74,-160);g.bezierCurveTo(-78,-86,-48,-28,0,-26);g.bezierCurveTo(48,-28,78,-86,74,-160);g.bezierCurveTo(70,-236,-70,-236,-74,-160);g.fill();
 g.fillStyle=HAIR;g.beginPath();g.moveTo(-18,-238);g.bezierCurveTo(-30,-190,-66,-170,-80,-112);g.bezierCurveTo(-112,-180,-84,-262,0,-262);g.bezierCurveTo(88,-262,108,-180,80,-112);g.bezierCurveTo(70,-172,20,-190,-18,-238);g.fill();
 g.strokeStyle=HAIR;g.lineCap='round';g.lineWidth=6;const bl=(t%3.1)<.12||o.joy;for(const e of[-1,1]){if(bl){g.beginPath();g.arc(e*31,-122,11,Math.PI*1.12,Math.PI*1.88);g.stroke()}else{g.fillStyle=HAIR;g.beginPath();g.ellipse(e*31,-126,6.5,8.5,0,0,7);g.fill()}g.lineWidth=5;g.beginPath();g.moveTo(e*18,-152-(o.brow||0));g.quadraticCurveTo(e*32,-161-(o.brow||0),e*46,-151);g.stroke();g.lineWidth=6}
 g.strokeStyle=SK2;g.lineWidth=5;g.beginPath();g.moveTo(1,-116);g.lineTo(5,-95);g.lineTo(-4,-92);g.stroke();
 g.fillStyle='rgba(226,90,70,.20)';for(const e of[-1,1]){g.beginPath();g.ellipse(e*46,-94,15,10,0,0,7);g.fill()}
 if(o.shh){g.fillStyle='#B8473D';g.beginPath();g.ellipse(0,-66,11,8,0,0,7);g.fill()}else if(o.sad){g.strokeStyle='#A6463A';g.lineWidth=5;g.beginPath();g.moveTo(-15,-64);g.quadraticCurveTo(0,-72,15,-62);g.stroke()}
 else if(o.joy){g.fillStyle='#9C2F28';g.beginPath();g.moveTo(-24,-76);g.quadraticCurveTo(0,-34,24,-76);g.closePath();g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(-20,-75);g.quadraticCurveTo(0,-62,20,-75);g.fill()}
 else{g.strokeStyle='#A6463A';g.lineWidth=5.5;g.beginPath();g.moveTo(-19,-73);g.quadraticCurveTo(0,-55,19,-73);g.stroke()}
 g.fillStyle=GOLD;for(const e of[-1,1]){g.beginPath();g.arc(e*77,-100,6,0,7);g.fill()}g.restore();
 // қол
 const arm=(sh,h,dir,coinA)=>{const e=ik(sh,h,178,168,dir);const an=Math.atan2(h[1]-e[1],h[0]-e[0]);const wr=[h[0]-Math.cos(an)*44,h[1]-Math.sin(an)*44];limb([sh,e,wr],82,jk2);limb([sh,e,wr],74,jk);
  g.save();g.translate(...wr);g.rotate(an);g.fillStyle='#FFF8F3';rr(8,-32,22,64,8);g.fill();g.fillStyle=SK;rr(26,-27,56,54,25);g.fill();
  if(o.shh){g.restore();g.save();g.translate(h[0],h[1]);rr(-13,-78,26,88,13);g.fillStyle=SK;g.fill();g.strokeStyle='rgba(170,95,60,.55)';g.lineWidth=3;g.stroke()}
  else{limb([[66,-14],[100,-10]],20,SK);limb([[62,14],[98,10]],19,SK2)}g.restore();if(coinA>0)coin(h[0]+Math.cos(an)*66,h[1]+Math.sin(an)*66,64,0,coinA)};
 if(hand)arm([172,118],hand,o.dir??1,o.coin??0);g.restore()}
function icon(k,x,y,s,c,fill=0,lw=7){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=c;g.fillStyle=c;g.lineWidth=lw;g.lineCap=g.lineJoin='round';g.beginPath();
 if(k=='plane'){g.moveTo(-42,-4);g.lineTo(44,-40);g.lineTo(10,44);g.lineTo(-6,10);g.closePath();g.moveTo(-6,10);g.lineTo(44,-40)}
 if(k=='save'){g.moveTo(-28,-42);g.lineTo(28,-42);g.lineTo(28,42);g.lineTo(0,18);g.lineTo(-28,42);g.closePath()}
 if(k=='heart'){g.moveTo(0,38);g.bezierCurveTo(-70,-8,-36,-58,0,-22);g.bezierCurveTo(36,-58,70,-8,0,38)}
 if(k=='check'){g.moveTo(-22,2);g.lineTo(-6,18);g.lineTo(24,-16)}
 if(k=='plus'){g.moveTo(0,-20);g.lineTo(0,20);g.moveTo(-20,0);g.lineTo(20,0)}
 if(k=='out'){g.moveTo(-20,0);g.lineTo(20,0);g.moveTo(6,-14);g.lineTo(20,0);g.lineTo(6,14)}
 if(k=='cal'){g.roundRect(-22,-18,44,40,7);g.moveTo(-22,-5);g.lineTo(22,-5);g.moveTo(-10,-25);g.lineTo(-10,-13);g.moveTo(10,-25);g.lineTo(10,-13)}
 if(k=='safe'){g.roundRect(-36,-34,72,68,12);g.moveTo(14,0);g.arc(0,0,14,0,6.3);g.moveTo(0,0);g.lineTo(0,9)}
 if(k=='chev'){g.moveTo(-6,-12);g.lineTo(6,0);g.lineTo(-6,12)}
 if(fill)g.fill();g.stroke();g.restore()}
function leaf(x,y,w,h,mon,day,fl=1){g.save();g.translate(x,y);card(-w/2,-h/2,w,h,w*.1);g.save();rr(-w/2,-h/2,w,h,w*.1);g.clip();g.fillStyle=redG(-w/2,-h/2,w,h*.3);g.fillRect(-w/2,-h/2,w,h*.27);g.restore();
 g.fillStyle='#fff';for(const e of[-.28,.28]){g.beginPath();g.arc(e*w,-h/2+h*.045,w*.026,0,7);g.fill()}
 txt(mon,0,-h/2+h*.15,h*.105,'#fff',800,'center',w*.84);if(day!=null){txt(day,0,h*.1,h*.44,INK,900,'center',w*.8);txt('2027',0,h*.4,h*.075,MUT,700)}g.restore()}
function table(y){const q=g.createLinearGradient(0,y,0,y+60);q.addColorStop(0,'#EADAD2');q.addColorStop(1,'rgba(234,218,210,0)');g.fillStyle=q;g.fillRect(0,y,W,90);g.fillStyle='#fff';g.fillRect(0,y,W,5)}
// адам тиын салатын цикл; қайтарады: hand[x,y], coin
function dropper(t,s0,per,px,py,ps,jx,jy,jh,k,o={}){const c=((t-s0)%per+per)%per/per;const rest=[232,225],top=[(jx-70*ps-px)/ps-8,(jy-jh-105-py)/ps];let h,ca=0;if(c<.42){const e=io(c/.42);h=[lerp(rest[0],top[0],e),lerp(rest[1],top[1],e)-Math.sin(e*3.14)*20];ca=1}else if(c<.55){h=top;ca=c<.46?1:0}else{const e=io((c-.55)/.45);h=[lerp(top[0],rest[0],e),lerp(top[1],rest[1],e)];ca=0}
 person(px,py,ps,h,{t,coin:ca,dir:1,...o});
 const f=(c-.46)/.24;if(f>0&&f<1){const y0=jy-jh-100,y1=jarTop(jy,jh,k);coin(jx,lerp(y0,y1,f*f),62*ps,f*1.2)}}
function scenePerson(t,s0,per,py,ps,jh,k,joy){jar(765,1206,jh,k);g.save();g.beginPath();g.rect(0,0,W,1182);g.clip();dropper(t,s0,per,315,py,ps,765,1206,jh,k,{joy});g.restore();const q=g.createLinearGradient(0,1182,0,1240);q.addColorStop(0,'#EBD9D1');q.addColorStop(1,'rgba(235,217,209,0)');g.save();g.globalCompositeOperation='destination-over';g.restore();g.fillStyle=q;g.fillRect(0,1182,W,58);jar(765,1206,jh,k)}
// ---------- сахналар
const SC={
A(t){const q=g.createRadialGradient(540,760,40,540,760,900);q.addColorStop(0,'#6A1512');q.addColorStop(.5,'#2C0C0D');q.addColorStop(1,'#130708');g.fillStyle=q;g.fillRect(0,0,W,H);
 const e=back(p(t,0,.45));const sx=((t*.55)%1.4-.2)*W;g.save();g.translate(540,440);g.scale(lerp(1.25,1,e)+t*.012,lerp(1.25,1,e)+t*.012);font(138,900);g.textAlign='center';g.textBaseline='middle';const gr=g.createLinearGradient(sx-740,0,sx-340,60);gr.addColorStop(0,'#E9A21B');gr.addColorStop(.5,'#FFF3CF');gr.addColorStop(1,'#E9A21B');g.fillStyle=gr;g.shadowColor='rgba(255,170,30,.55)';g.shadowBlur=60;g.fillText('667 950 ₸',0,0);g.restore();
 const b=eo(p(t,0,.5));g.save();g.beginPath();g.rect(0,0,W,1215);g.clip();person(540,lerp(1060,985,b),1.42+t*.02,[lerp(90,6,eo(p(t,.0,.35))),lerp(140,-4,eo(p(t,.0,.35)))],{t:t+.5,shh:1,brow:6,dir:-1,tilt:-.03});g.restore();
 const f=g.createLinearGradient(0,1060,0,1220);f.addColorStop(0,'rgba(24,9,10,0)');f.addColorStop(1,'rgba(24,9,10,1)');g.fillStyle=f;g.fillRect(0,1060,W,162);g.fillStyle='rgba(24,9,10,1)';g.fillRect(0,1218,W,702)},
B(t,s){const k=lerp(.15,.95,io(p(t,s,TT.B[1]-s)));const n=TN.b;const hit=t>=n?1+.1*Math.exp(-(t-n)*7)*Math.cos((t-n)*14):1;
 at(540,400,back(p(t,s+.05,.5))*hit,1,()=>{sum(667950,0,0,150,RED,880)});scenePerson(t,s+.1,1.05,870,.98,430,k,t>n)},
C(t,s){const e=TT.C[1]-.55,f=p(t,s+.25,e-s-.25)*11,i=Math.floor(f),fr=f-i;at(330,690,back(p(t,s,.5)),1,()=>{leaf(0,0,440,540,M[Math.min(11,i+(fr>.45&&i<11?1:0))],'1');
  if(fr>.45&&fr<1&&i<11){const a=(fr-.45)/.55;g.save();g.translate(0,-270);g.transform(1,0,-.1*a,Math.max(.001,1-a),0,0);g.globalAlpha*=1-a*.55;g.translate(0,270);leaf(0,0,440,540,M[i],'1');g.restore()}});
 at(765,980,back(p(t,s+.12,.5)),1,()=>jar(0,0,560,f/11));
 const a=p(t,s+.2,.4);g.save();g.globalAlpha*=a;rr(130,1090,820,20,10);g.fillStyle='#EBDDD8';g.fill();rr(130,1090,Math.max(20,820*f/11),20,10);g.fillStyle=RED;g.fill();coin(130+820*f/11,1100,58,f/3);txt('Қаңтар',130,1150,34,MUT,700,'left');txt('Желтоқсан',950,1150,34,MUT,700,'right');g.restore();
 for(let j=0;j<11;j++){const c=p(f,j+.1,.8);if(c>0&&c<1)coin(765,lerp(330,jarTop(980,560,f/11),c*c),66,c*1.3)}},
D(t,s){const cw=122,ch=68,x0=113,y0=430,d1=TN.d1,adds=TN.dadd;let day=t<d1?0:1;adds.forEach((q,i)=>{if(t>=q)day=i+2});
 at(540,560,lerp(.9,1,eo(p(t,s,.45))),1,()=>{g.translate(-540,-560);card(90,290,900,490,40);txt('Қаңтар 2027',130,345,46,INK,900,'left');['Дс','Сс','Ср','Бс','Жм','Сб','Жс'].forEach((w,i)=>txt(w,x0+cw*(i+.5),403,27,MUT,700));
  for(let d=1;d<=31;d++){const i=d+3,x=x0+cw*(i%7+.5),y=y0+ch*(Math.floor(i/7)+.5);const on=d<=day,cur=d==day;if(on){const q=cur?back(p(t,d==1?d1:adds[d-2],.35)):1;at(x,y,q,1,()=>{rr(-46,-30,92,60,20);g.fillStyle=cur?RED:'#FBD9D5';g.fill()})}txt(d,x,y,36,cur?'#fff':on?RED:INK,on?900:700)}});
 for(let c=0;c<5;c++){const st=c==0?d1:adds[c-1];const x=190+c*175;const a=eo(p(t,s+.15+c*.05,.4));g.save();g.globalAlpha*=a;rr(x-72,1168,144,12,6);g.fillStyle='#E9DAD4';g.fill();g.restore();if(t<st)continue;
  for(let j=0;j<=c;j++){const q=p(t,st+j*.05,.38),y=1128-j*36;coin(x,lerp(y-330,y,q*q),84,(1-q)*1,p(q,0,.3))}
  const l=back(p(t,st+.22,.3));at(x,1128-c*36-78,l,1,()=>{txt((c+1)*10+' ₸',0,0,46,RED,900)});
  if(c>0){const q=p(t,st+.05,.8);if(q>0&&q<1)at(x-88,1010-c*36-q*60,1,1-q,()=>{rr(-58,-26,116,52,26);g.fillStyle=INK;g.fill();txt('+10 ₸',0,0,29,'#fff',800)})}}},
E(t,s){const c=TN.e,go=TN.e4,row=296;let sc=0;if(t>go){const q=t-go;sc=(q*q*1.5+q*.9)*row}
 const G0=g;if(t>go){g=LAY;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H)}
 g.save();g.beginPath();g.rect(0,276,W,934);g.clip();
 for(let i=0;i<16;i++){const y=300+i*row-sc;if(y<-60||y>1300)continue;const st=i<3?c[i]:go-.4+i*.02;const a=back(p(t,st-.05,.42));if(t<st-.05)continue;at(540,y+132,i<3?lerp(.7,1,a):1,i<3?p(t,st-.05,.2):1,()=>{card(-450,-130,900,262,40);leaf(-325,1,176,208,'Қаңтар',null);txt(i+1,-325,32,92,INK,900);
   const n=Math.min(i+1,12);for(let j=0;j<n;j++){const q=i<3?p(t,st+.12+j*.09,.3):1;coin(-150+j*(n>4?Math.min(34,205/(n-1)):52),lerp(-90,0,eo(q)),92,(1-q)*.5,q)}
   const v=i<3?p(t,TN.ev[i],.25):1;at(425,0,1,v,()=>txt((i+1)*10+' ₸',0,0,100,RED,900,'right'))})}
 g.restore();if(t>go){const q=io((t-go)/.25),f=g.createLinearGradient(0,276,0,1210);f.addColorStop(0,`rgba(0,0,0,${1-q})`);f.addColorStop(.07,'#000');f.addColorStop(.91,'#000');f.addColorStop(1,`rgba(0,0,0,${1-q})`);g.globalCompositeOperation='destination-in';g.fillStyle=f;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';g=G0;g.drawImage(LAY.canvas,0,0)}},
F(t,s){const z=TN.f12,k=p(t,z-.55,.6);const pa=1-io(p(t,z-.6,.4));if(pa>0){g.save();g.globalAlpha*=pa;g.beginPath();g.rect(0,0,W,1205);g.clip();person(540,1000,1.12,null,{t,sad:1,brow:-5,tilt:.03*Math.sin(t*5)});g.restore()}
 const N=150,gr=io(k);for(let i=0;i<N;i++){const st=s+.1+(i/N)*1.9;if(t<st||k>=1)continue;const a=i*2.399+t*(.5+rnd(i)*.5),r=250+rnd(i+9)*230;let x=540+Math.cos(a)*r*1.0,y=700+Math.sin(a)*r*.92;const c=i%12,tx=90+150+(c%3)*300,ty=405+Math.floor(c/3)*215;x=lerp(x,tx,gr);y=lerp(y,ty,gr);x=cl(x,120,960);y=Math.max(y,330);if(gr<.5){const dx=x-540,dy=y-845,d=Math.hypot(dx,dy);if(d<215){x=540+dx/d*215;y=845+dy/d*215}y=Math.min(y,1150)}
   at(x,y,back(p(t,st,.3))*lerp(1,.35,gr)*(.75+rnd(i+3)*.45),1,()=>{rr(-34,-34,68,68,18);g.fillStyle=i%5==0?RED:i%5==2?'#F9C9C3':'#fff';g.shadowColor='rgba(90,20,15,.18)';g.shadowBlur=12;g.shadowOffsetY=5;g.fill();g.shadowColor='transparent';txt(1+Math.floor(rnd(i+77)*31),0,0,30,i%5==0?'#fff':INK,800)})}
 for(let c=0;c<12;c++){const q=p(t,z-.08+c*.035,.4);if(q<=0)continue;const x=240+(c%3)*300,y=405+Math.floor(c/3)*215;at(x,y,back(q),1,()=>{card(-138,-94,276,188,30);rr(-60,-66,120,14,7);g.fillStyle='#E9D6D0';g.fill();const f=p(t,z+.45+c*.05,.35);if(f>0&&f<1)coin(0,lerp(-150,-58,f*f),58,f,1-p(f,.75,.25));icon('safe',0,-8,.72,RED,0,8);txt(M[c],0,58,36,INK,800,'center',240)})}},
G(t,s){const g1=TN.g1,g2=TN.g2,br=TN.br,dz=TN.dz;const cell=c=>[240+(c%3)*300,400+Math.floor(c/3)*215];const dim=1-io(p(t,dz-.1,.4));
 const mc=(c,x,y,big,val,hi)=>{const w=lerp(280,780,big),h=lerp(196,470,big);card(x-w/2,y-h/2,w,h,lerp(28,52,big),hi?redG(x-w/2,y-h/2,w,h):'#fff');txt(M[c],x,y-h*.24,lerp(35,76,big),hi?'#fff':INK,800,'center',w*.86);txt(fmt(val)+' ₸',x,y+h*.13,lerp(47,128,big),hi?'#fff':RED,900,'center',w*.87)};
 g.save();g.globalAlpha*=dim;
 [[0,g1,g2-.2,TN.gv[0]],[1,g2,br-.05,TN.gv[1]]].forEach(([c,a,b,v])=>{if(t<a-.1)return;const q=io(p(t,b,.42)),[cx,cy]=cell(c);const e=back(p(t,a-.1,.45));at(lerp(540,cx,q),lerp(660,cy,q),lerp(.6,1,e),p(t,a-.1,.2),()=>{mc(c,0,0,1-q,Math.max(V[c]*.02,V[c]*eo(p(t,v,.9))))});
   if(q<.6)for(let j=0;j<5+c*4;j++){const st=v+j*.05,f=p(t,st,.55),n=5+c*4;if(f>0)coin(540+(j-(n-1)/2)*(c?72:110),lerp(700,985+(j%2)*34*c,eo(f)),lerp(40,96,eo(f)),(1-eo(f))*1.2,(1-q*1.7)*p(f,0,.2))}});
 for(let c=2;c<11;c++){const st=br+.12+(c-2)*.225,[x,y]=cell(c);if(t<st)continue;const e=back(p(t,st,.32));at(x,y,lerp(1.5,1,e),p(t,st,.12),()=>mc(c,0,0,0,V[c]))}
 g.restore();
 if(t>dz-.1){const e=back(p(t,dz-.1,.9)),zz=1+.02*(t-dz);at(540,525,lerp(.5,1,e)*zz*.94,p(t,dz-.1,.25),()=>mc(11,0,0,.92,V[11]*eo(p(t,dz+.1,1.1)),1));
  const bx=130,bw=54,gp=70;for(let c=0;c<12;c++){const q=eo(p(t,dz+.35+c*.09,c==11?1.1:.5)),h=345*V[c]/V[11]*q;rr(bx+c*gp,1165-h,bw,Math.max(h,1),[12,12,0,0]);g.fillStyle=c==11?redG(bx+c*gp,800,bw,360):'#F0B9B2';g.globalAlpha=q;g.fill();g.globalAlpha=1}
  g.fillStyle='#DCCBC5';g.fillRect(118,1165,850,4);g.globalAlpha=p(t,dz+.4,.3);txt('Қаңтар',130,1196,28,MUT,700,'left');g.globalAlpha=1;txt('Желтоқсан',954,1190-0,28,RED,800,'right')}},
H(t,s){const d=TT.H[1]-s-.9,k=io(p(t,s+.2,d))*11;const X=i=>150+i*66,Y=i=>{const a=Math.floor(i),b=Math.min(11,a+1);return 1130-560*lerp(CUM[a],CUM[b],i-a)/667950};
 card(90,470,900,725,44);for(let j=1;j<5;j++){g.fillStyle='#F3E9E5';g.fillRect(130,1130-j*140,820,3)}
 g.beginPath();g.moveTo(X(0),1130);for(let i=0;i<=k+.001;i+=.1)g.lineTo(X(i),Y(i));g.lineTo(X(k),Y(k));g.lineTo(X(k),1130);g.closePath();const q=g.createLinearGradient(0,560,0,1130);q.addColorStop(0,'rgba(229,41,31,.42)');q.addColorStop(1,'rgba(229,41,31,.03)');g.fillStyle=q;g.fill();
 g.beginPath();for(let i=0;i<=k;i+=.1)i?g.lineTo(X(i),Y(i)):g.moveTo(X(i),Y(i));g.lineTo(X(k),Y(k));g.strokeStyle=RED;g.lineWidth=11;g.lineCap=g.lineJoin='round';g.stroke();
 for(let i=0;i<12;i++){const a=back(p(k,i-.2,.7));g.beginPath();g.arc(X(i),1130,17,0,7);g.fillStyle='#EFE1DC';g.fill();if(a>0)at(X(i),1130,a,1,()=>{g.beginPath();g.arc(0,0,24,0,7);g.fillStyle=RED;g.fill();icon('check',-1,0,.55,'#fff',0,9)})}
 coin(X(k),Y(k)-46,104,k/3);const e=back(p(t,s+.1,.45));at(540,385,e*(1+.06*Math.exp(-Math.max(0,k-10.9)*30)*(k>10.8)),1,()=>sum(lerp(0,667950,k>=10.99?1:CUM[Math.floor(k)]/667950),0,0,136,RED,880))},
I(t,s){const a=eo(p(t,s,.6)),n=TN.i,pw=600,ph=1010;const st=s+.75,k=p(t,st,n-st);const tot=t>=n?667950:CUM[Math.min(10,Math.floor(k*11))]*(k>0),pr=k*11;const i=Math.min(10,Math.floor(pr));const val=t>=n?lerp(CUM[10],667950,eo(p(t,n,.55))):k<=0?0:lerp(i?CUM[i-1]:0,CUM[i],eo((pr-i)*1.6));
 g.save();g.beginPath();g.rect(0,0,W,1222);g.clip();const z=lerp(.84,.97,a)*(1+.03*io(p(t,n-.2,1.2)));g.translate(540,803+lerp(420,0,a));g.transform(z,lerp(.05,0,a),lerp(-.1,0,a),z,0,0);g.translate(-pw/2,-480);
 g.save();g.shadowColor='rgba(90,20,15,.28)';g.shadowBlur=70;g.shadowOffsetY=30;rr(-14,-14,pw+28,ph+28,84);g.fillStyle='#1B1516';g.fill();g.restore();rr(0,0,pw,ph,70);g.clip();g.fillStyle='#FBF7F6';g.fillRect(0,0,pw,ph);const q=g.createRadialGradient(pw,60,20,pw,60,420);q.addColorStop(0,'#FBD0CA');q.addColorStop(1,'rgba(251,208,202,0)');g.fillStyle=q;g.fillRect(0,0,pw,500);
 rr(pw/2-75,20,150,36,18);g.fillStyle='#1B1516';g.fill();txt('9:41',72,42,27,INK,800);rr(pw-92,31,44,21,6);g.fill();txt('Депозит',40,125,58,INK,900,'left');icon('chev',338,128,1.1,INK,0,5);
 card(28,185,pw-56,430,42,redG(28,185,pw-56,430),.3);g.save();rr(28,185,pw-56,430,42);g.clip();g.fillStyle='rgba(255,255,255,.08)';g.beginPath();g.arc(pw-60,300,210,0,7);g.fill();g.restore();
 icon('safe',108,256,.85,'#fff',0,7);txt('Менің депозитім',68,342,36,'rgba(255,255,255,.82)',700,'left');const b=1+.05*Math.exp(-Math.max(0,t-n)*5)*(t>=n);at(68,418,b,1,()=>txt(fmt(val)+' ₸',0,0,84,'#fff',900,'left',478));
 rr(60,505,pw-120,78,34);g.fillStyle='rgba(255,255,255,.93)';g.fill();txt('Толық ақпарат',pw/2-14,545,32,INK,700);icon('chev',pw/2+138,545,.9,INK,0,4);
 [['plus','Қосу'],['out','Алу'],['cal','Жоспар'],['dots','Басқа']].forEach(([ic,l],j)=>{const x=28+j*138;const pu=j==0&&k>0&&t<n?1-.07*Math.max(0,Math.sin((pr%1)*6.28)):1;at(x+65,722,pu,1,()=>{card(-62,-68,124,142,28,'#fff',.08);if(ic=='dots')for(const e of[-1,0,1]){g.beginPath();g.arc(e*15,-18,5,0,7);g.strokeStyle=RED;g.lineWidth=4;g.stroke()}else icon(ic,0,-18,.95,RED,0,5);txt(l,0,40,26,INK,700)})});
 // айлар жолағы
 for(let c=0;c<12;c++){const x=52+c*42.5,on=c<(t>=n?12:pr);rr(x,836,32,on?74:74,12);g.fillStyle=on?RED:'#F0E2DE';g.fill()}
 g.restore();
 for(let c=0;c<12;c++){const tt=c<11?st+(n-st)*(c/11):n-.05;for(let j=0;j<3;j++){const f=p(t,tt-.42+j*.07,.42);if(f>0&&f<1){const sx=j%2?980:100;coin(lerp(sx,540+(j-1)*60,io(f)),lerp(300+j*90,660,f)-Math.sin(f*3.14)*130,lerp(100,46,f),f*1.4+j*.2,1-p(f,.85,.15))}}}},
J(t,s){const e=TT.J[1],k=lerp(.05,1,io(p(t,s,e-s-.2)));const dd=p(t,s+.15,e-s-.5)*31;at(540,430,back(p(t,s,.45)),1,()=>{card(-450,-140,900,270,38);const cw=54;for(let d=0;d<31;d++){const x=-390+(d%16)*52+(d>15?26:0),y=d<16?-50:42;const on=dd>d;const q=on?back(p(dd,d,1.6)):1;at(x,y,q,1,()=>{rr(-23,-30,46,60,14);g.fillStyle=on?RED:'#F4E9E5';g.fill();if(on)icon('check',0,0,.62,'#fff',0,9);else txt(d+1,0,0,23,MUT,700)})}});
 scenePerson(t,s+.05,.92,900,.86,440,k,t>TN.j)},
K(t,s){const a=TN.ks,b=TN.kv;const e=back(p(t,s,.45));at(420,745,e,1,()=>{card(-250,-440,500,880,54,redG(-250,-440,500,880),.28);g.save();rr(-250,-440,500,880,54);g.clip();g.fillStyle='rgba(255,255,255,.07)';g.beginPath();g.arc(190,-260,260,0,7);g.fill();g.beginPath();g.arc(-190,330,220,0,7);g.fill();txt('667 950 ₸',0,-290,78,'#fff',900,'center',440);jar(0,370,540,.35+.6*p(t,s,3));g.restore();rr(-210,398,420,10,5);g.fillStyle='rgba(255,255,255,.35)';g.fill();rr(-210,398,420*p(t,s,4),10,5);g.fillStyle='#fff';g.fill()});
 const btn=(y,k,on,st)=>{const q=on?1+.28*Math.exp(-(t-st)*7)*Math.sin((t-st)*16+1.2):1;at(835,y,back(p(t,s+.15,.4))*q,1,()=>{g.save();g.shadowColor='rgba(90,20,15,.16)';g.shadowBlur=26;g.shadowOffsetY=10;g.beginPath();g.arc(0,0,86,0,7);g.fillStyle=on?RED:'#fff';g.fill();g.restore();icon(k,k=='plane'?-3:0,0,1.02,on?'#fff':INK,on&&k=='save',8)});if(on){const r=p(t,st,.6);if(r<1){g.save();g.globalAlpha*=1-r;g.beginPath();g.arc(835,y,86+r*70,0,7);g.strokeStyle=RED;g.lineWidth=7;g.stroke();g.restore()}}};
 btn(720,'plane',t>=a,a);btn(960,'save',t>=b,b);
 const f=p(t,a+.05,.6);at(835,440,back(p(t,s+.35,.4))*(f>=1?1+.12*Math.exp(-(t-a-.65)*6):1),1,()=>{g.save();g.shadowColor='rgba(90,20,15,.16)';g.shadowBlur=26;g.shadowOffsetY=10;g.beginPath();g.arc(0,0,112,0,7);g.fillStyle='#F9D3CC';g.fill();g.restore();g.beginPath();g.arc(0,0,112,0,7);g.clip();person(0,98,.66,null,{t:t+1,joy:f>=1,jk:'#2C4A6B',jk2:'#203851'})});
 if(f>=1)at(915,520,back(p(t,a+.65,.3)),1,()=>{g.beginPath();g.arc(0,0,34,0,7);g.fillStyle='#fff';g.fill();g.beginPath();g.arc(0,0,28,0,7);g.fillStyle=RED;g.fill();icon('check',0,0,.65,'#fff',0,9)});
 if(f>0&&f<1){for(let j=1;j<6;j++){const q=f-j*.06;if(q>0){g.beginPath();g.arc(835-Math.sin(q*3.14)*95,lerp(720,470,q),9-j,0,7);g.fillStyle=`rgba(229,41,31,${.5-j*.08})`;g.fill()}}icon('plane',835-Math.sin(f*3.14)*95,lerp(720,470,f),.85,RED,1,6)}},
L(t,s){const g0=TN.l2,op=TN.lg;const a=1-io(p(t,g0-.2,.35));if(a>0){at(540,740,back(p(t,s,.45)),a,()=>{leaf(0,0,560,680,'Қаңтар','1');const c=back(p(t,TN.l1,.35));if(c>0)at(215,265,c,1,()=>{g.beginPath();g.arc(0,0,82,0,7);g.fillStyle='#fff';g.fill();g.beginPath();g.arc(0,0,70,0,7);g.fillStyle=RED;g.fill();icon('check',0,0,1.7,'#fff',0,8)})});
  for(let j=0;j<8;j++){const f=p(t,TN.l1+j*.06,.7);if(f>0&&f<1)coin(540+(j-3.5)*115,lerp(240,1220,f*f),84,f*1.6+j*.1,a*(1-p(f,.8,.2)))}}
 if(t>g0-.15){const e=back(p(t,g0-.15,.5)),o=eo(p(t,op,.6)),wob=t<op?Math.sin(t*38)*.02*p(t,op-.55,.4):0;
  if(o>0){g.save();g.translate(540,620);for(let i=0;i<14;i++){g.rotate(6.283/14);g.beginPath();g.moveTo(0,0);g.lineTo(-70,-900);g.lineTo(70,-900);g.closePath();const q=g.createRadialGradient(0,0,40,0,0,700);q.addColorStop(0,`rgba(244,174,28,${.26*o})`);q.addColorStop(1,'rgba(244,174,28,0)');g.fillStyle=q;g.fill()}g.restore()}
  const gx=540,gy=910,D=620;at(gx,gy,e,1,()=>{g.fillStyle='rgba(80,20,15,.13)';g.filter='blur(16px)';g.beginPath();g.ellipse(0,205,200,30,0,0,7);g.fill();g.filter='none';if(o<=0)g.drawImage(IMG.gift00,-D/2,-D/2,D,D);else{g.drawImage(IMG.gift01,-D/2,-D/2,D,D)}},wob);
  for(let i=0;i<46;i++){const q=(t-op-rnd(i)*.5)/(1.5+rnd(i+5)*.8);if(q<0||q>1)continue;const vx=(rnd(i+1)-.5)*1150,vy=-(760+rnd(i+2)*560);const x=540+vx*q,y=840+vy*q*1.35+1150*q*q;if(y>1235||x<60||x>1020)continue;if(i%2)coin(x,y,46+rnd(i+3)*46,q*3+rnd(i),1-p(q,.85,.15));else at(x,y,1,1-p(q,.85,.15),()=>{g.fillStyle=[RED,GOLD,'#F6A79E'][i%3];g.fillRect(-9,-14,18,28*Math.cos(q*20+i))},q*9+i)}
  if(o>0){const u=o;at(540+lerp(0,250,u),lerp(gy,560,u)+Math.max(0,0),e,1-p(t,op+.35,.25),()=>g.drawImage(IMG.gift02,-D/2,-D/2,D,D),u*.9);
   const r=back(p(t,op+.08,.55)),pul=1+.018*Math.sin((t-op)*6);at(540,lerp(820,440,r),lerp(.3,1,r)*pul,1,()=>{g.shadowColor='rgba(255,255,255,.9)';g.shadowBlur=30;sum(667950,0,0,158,RED,890)});
   const nk=back(p(t,op+.75,.4));at(540,590,nk,1,()=>{rr(-205,-38,410,76,38);g.fillStyle=INK;g.fill();txt('@zhusupovna.g',0,0,41,'#fff',800)})}}}};
let TN={};
function events(){const q=x=>m(x);TN={b:q(5.14),d1:q(14.4),dadd:[q(17.76),q(18.9),q(19.76),q(20.6)],e:[q(22.04),q(23.48),q(25.63)],ev:[q(22.84),q(24.38),q(26.22)],e4:q(27.51),f12:q(35.18),g1:q(37.78),g2:q(40.77),gv:[q(37.95),q(40.9)],br:TM.brk,dz:q(43.9),i:q(56.56),j:q(63.49),ks:q(66.16),kv:q(68.0),l1:q(69.4),l2:q(71.22),lg:q(72.62)};
 for(const k of 'BCDEFGHIJKL')ev(TT[k][0],k=='B'?'boom':'whoosh',.7);
 ev(.02,'shh0');ev(TN.b,'win',.7);for(let c=0;c<4;c++)ev(TT.B[0]+.1+1.05*(c+.66),'coin',.35);
 for(let i=0;i<11;i++)ev(lerp(TT.C[0]+.25,TT.C[1]-.55,(i+.5)/11),'flip',.45);
 ev(TN.d1+.3,'coin',.8);TN.dadd.forEach((x,i)=>ev(x+.3,'coin',.6+i*.07));TN.e.forEach(x=>ev(x,'pop',.6));TN.ev.forEach((x,i)=>ev(x,'coin',.8));for(let i=0;i<5;i++)ev(TN.e4+.3+i*.24-i*i*.012,'tick',.5);
 for(let i=0;i<16;i++)ev(TT.F[0]+.15+i*.11,'tick',.3);ev(TN.f12,'win',.5);for(let i=0;i<12;i+=2)ev(TN.f12+.7+i*.05,'coin',.25);
 ev(TN.g1,'pop',.5);ev(TN.g2,'pop',.5);TN.gv.forEach(x=>ev(x,'coins',.6));for(let c=0;c<9;c++)ev(TN.br+.14+c*.225,'note',c);
 ev(TN.dz-.1,'boom',.9);ev(TN.dz+.35,'rise',.4);ev(TT.H[1]-.85,'win',.6);
 const st=TT.I[0]+.75;for(let c=0;c<11;c++)ev(st+(TN.i-st)*c/11,'coin',.3+c*.02);ev(TN.i,'win',1);ev(TN.i,'coins',.7);
 for(let i=0;i<8;i++)ev(TT.J[0]+.3+i*.42,'tick',.35);ev(TN.ks,'pop',.8);ev(TN.ks+.1,'whoosh',.6);ev(TN.ks+.65,'ding',.6);ev(TN.kv,'pop',.8);ev(TN.kv+.05,'ding',.5);
 ev(TN.l1,'win',.4);ev(TN.l2-.1,'pop',.5);ev(TN.lg-.5,'rise',.5);ev(TN.lg,'boom',1);ev(TN.lg+.08,'win',1);ev(TN.lg+.15,'coins',1);window.EV=EV;window.TN=TN;window.TT=TT;window.SUBS=SUBS}
function bg(t){g.fillStyle=BG;g.fillRect(0,0,W,H);const b=(x,y,r,c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(247,242,239,0)');g.fillStyle=q;g.fillRect(0,0,W,H)};b(900+Math.sin(t*.4)*90,240,760,'rgba(250,196,188,.62)');b(120+Math.cos(t*.33)*90,1650,800,'rgba(252,222,190,.6)')}
function subs(t){const s=SUBS.find(q=>t>=q.s&&t<q.e);if(!s)return;const dark=t<TT.B[0];const sz=w=>w.n?70:60;const wd=w=>{font(sz(w),w.n?900:800);return g.measureText(w.w).width};const sp=17,ws=s.w.map(wd);const LW=a=>a.reduce((q,i)=>q+ws[i],0)+sp*(a.length-1);
 const all=s.w.map((_,i)=>i);let L=[all];if(s.bk>0)L=[all.slice(0,s.bk),all.slice(s.bk)];else if(LW(all)>694){let best=1e9;for(let i=1;i<all.length;i++){if(s.w[i-1].n&&s.w[i].n)continue;if(s.w[i].w=='—')continue;const a=all.slice(0,i),b=all.slice(i),q=Math.max(LW(a),LW(b))+(b.length==1||a.length==1?120:0);if(q<best){best=q;L=[a,b]}}}
 const mx=Math.max(...L.map(LW)),k=Math.min(1,694/mx);window.minK=Math.min(window.minK??1,k);const e=eo(p(t,s.s,.22));g.save();g.globalAlpha=e;g.translate(540,1330+(1-e)*22);g.scale(k,k);
 L.forEach((a,r)=>{let x=-LW(a)/2;const y=(r-(L.length-1)/2)*84;a.forEach(i=>{const w=s.w[i],q=io(p(t,w.t-.05,.14));font(sz(w),w.n?900:800);g.textAlign='left';g.textBaseline='middle';g.save();g.globalAlpha*=lerp(.3,1,q);g.fillStyle=w.n?(dark?GOLD:RED):(dark?'#fff':INK);const pk=1+.09*Math.sin(cl((t-w.t)/.22)*3.14)*(w.n?1:.4);g.translate(x+ws[i]/2,y);g.scale(pk,pk);g.fillText(w.w,-ws[i]/2,0);g.restore();x+=ws[i]+sp})});g.restore()}
function draw(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.filter='none';bg(t);const TR=.3;
 for(const k in SC){const[a,b]=TT[k];const last=k=='L';if(t<a||t>=b+(last?9:TR*.6))continue;g.save();const i=k=='A'?1:eo((t-a)/TR),o=last?0:io((t-b)/(TR*.6));
  if(k=='A'&&o>0){g.beginPath();g.rect(0,0,W,H)}
  g.globalAlpha=Math.min(k=='A'?1:cl((t-a)/.16),1-o);const z=lerp(k=='B'?1.12:.93,1,i)*(1+.05*o)*(k=='A'?1:1+.012*Math.min(1,(t-a)/5));if(k!='A'||o>0){g.translate(540,740);g.scale(z,z);g.translate(-540,-740)}
  SC[k](t,a);g.restore()}
 const dark=t<TT.B[0];g.globalAlpha=1;rr(98,232,884,6,3);g.fillStyle=dark?'rgba(255,255,255,.18)':'rgba(30,21,23,.10)';g.fill();rr(98,232,Math.max(6,884*cl(t/TM.dur)),6,3);g.fillStyle=RED;g.fill();
 if(t<TN.lg)txt('@zhusupovna.g',540,262,25,dark?'rgba(255,255,255,.62)':'rgba(30,21,23,.5)',700);
 subs(t)}
function guides(){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.setLineDash([16,12]);g.lineWidth=3;g.strokeStyle='#0A84FF';g.beginPath();g.moveTo(78,222);g.lineTo(999,222);g.lineTo(999,1194);g.lineTo(887,1194);g.lineTo(887,1543);g.lineTo(78,1543);g.closePath();g.stroke();g.setLineDash([])}
function cover(){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#F2453A');q.addColorStop(.6,'#D9241B');q.addColorStop(1,'#8F0F0B');g.fillStyle=q;g.fillRect(0,0,W,H);
 g.save();g.translate(540,1000);for(let i=0;i<16;i++){g.rotate(6.283/16);g.beginPath();g.moveTo(0,0);g.lineTo(-95,-1500);g.lineTo(95,-1500);g.closePath();g.fillStyle='rgba(255,255,255,.055)';g.fill()}g.restore();
 rr(300,275,480,82,41);g.fillStyle=INK;g.fill();txt('ЧЕЛЛЕНДЖ 2027',540,316,44,'#fff',900);
 txt('Жыл соңында қолыңда',540,430,68,'#fff',800,'center',860);g.save();g.shadowColor='rgba(90,0,0,.45)';g.shadowBlur=34;g.shadowOffsetY=10;txt('667 950 ₸',540,575,176,'#FFD25A',900,'center',930);g.restore();
 person(345,1155,1.28,null,{t:1,joy:1,jk:'#FFF4EC',jk2:'#F1D9CC'});jar(770,1640,690,1);
 for(const [x,y,d,r] of [[130,760,120,.08],[960,800,92,.9],[90,1080,84,.12],[985,1010,70,.06]])coin(x,y,d,r);
 const f=g.createLinearGradient(0,1480,0,1920);f.addColorStop(0,'rgba(120,10,8,0)');f.addColorStop(.3,'rgba(110,8,6,.9)');f.addColorStop(.42,'#6A0806');f.addColorStop(1,'#5E0705');g.fillStyle=f;g.fillRect(0,1480,W,440);rr(330,1590,420,76,38);g.fillStyle='#fff';g.fill();txt('@zhusupovna.g',540,1628,42,INK,800)}
