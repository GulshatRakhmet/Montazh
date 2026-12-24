const PR=['hermes','may','jmm','enzo','pink','dalia','bag'];const NM={hermes:'Hermes',may:'Maybach',jmm:'Jacques Marie Mage',enzo:'JMM Enzo',pink:'Көзілдірік',dalia:'John Dalia',bag:'Loewe'};
const ph=(n,w,h,r=14)=>`<img src="a/${n}.png" style="width:${w}px;height:${h}px;object-fit:cover;object-position:50% ${n=='enzo'?88:50}%;border-radius:${r}px">`;
const SUB=(txt,y,t,o={})=>T(txt,y,o.sz||36,t,{c:'c',...o,s:'font-weight:500;color:#C9DACF;letter-spacing:0;line-height:1.3;'+(o.s||'')});
const BIG=(y,html,t,o={})=>E(78,y,921,o.h||150,`<div class="full c" style="font-weight:800;font-size:${o.sz||44}px;line-height:1.25;color:${o.col||'#14251c'};padding:0 26px"><div>${html}</div></div>`,t,o.fx||'pop',{c:'card',...o});
const Gd=s=>`<span style="color:#1f7a45">${s}</span>`,Rd=s=>`<span style="color:#D93A2E">${s}</span>`;
const NUM=(n,t)=>P(78,300,190,58,n+'-себеп','#D93A2E',t,29);
const BADGE=(x,y,m,t,o={})=>E(x,y,72,72,`<div class="ic" style="width:72px;height:72px;border-radius:50%;color:#fff;background:${m=='x'?RD:G}">${L(m,42,3)}</div>`,t,'pop',o);
// тауар карточкасы
const IT=(x,y,w,n,t,foot='',o={})=>E(x,y,w,0,`<div style="padding:12px">${ph(n,w-24,Math.round((w-24)*.78),12)}${foot?`<div style="font-weight:700;font-size:${o.fs||24}px;margin-top:12px;color:#191919;line-height:1.2;min-height:30px">${foot}</div>`:''}</div>`,t,o.fx||'pop',{c:'win',...o});
// ── шыдамсыз адам ──
function man(t,m){const s=Math.sin,A=m=='angry'||m=='throw',H=m=='happy',C=m=='calm',D=m=='dream',W=m=='wait';
 const sk=A?'#F0967F':'#F2C6A0',sk2=A?'#DB7A64':'#DDA97F';
 const bob=A?s(t*22)*2.5:W?s(t*2.2)*3:H?-Math.abs(s(t*5))*12:s(t*1.8)*4, rot=A?s(t*17)*2:W?s(t*1.1)*7:D?6:H?s(t*5)*4:s(t*1.2)*2;
 const tap=i=>W?-Math.abs(s(t*11+i*.75))*13:A?-Math.abs(s(t*14))*26:0;
 const blink=(t%3.1)<.12?.1:1, look=W?s(t*1.1)*11:D?6:0;
 const eye=(x)=>H?`<path d="M${x-15} 196Q${x} 178 ${x+15} 196" fill="none" stroke="#2b2320" stroke-width="7" stroke-linecap="round"/>`:C?`<path d="M${x-15} 192Q${x} 204 ${x+15} 192" fill="none" stroke="#2b2320" stroke-width="6" stroke-linecap="round"/>`:`<ellipse cx="${x}" cy="194" rx="17" ry="${19*blink}" fill="#fff"/><circle cx="${x+look*.7}" cy="${194+(W?4:D?-7:0)}" r="${9*blink}" fill="#2b2320"/>`;
 const br=A?[14,-14]:W?[-7,4]:D?[-6,-6]:[0,0];
 const mouth=A?`<path d="M292 254Q320 232 348 254L344 268Q320 252 296 268Z" fill="#7b2b22"/>`:W?`<path d="M298 256Q312 ${246+s(t*5)*3} 324 256T346 252" fill="none" stroke="#8a4a35" stroke-width="7" stroke-linecap="round"/>`:H||D?`<path d="M286 238Q320 ${H?286:270} 354 238Z" fill="#8a2f28"/><path d="M294 241H346V247H294Z" fill="#fff"/>`:`<path d="M298 248Q320 262 342 248" fill="none" stroke="#8a4a35" stroke-width="7" stroke-linecap="round"/>`;
 let ex='';if(A)for(let i=0;i<3;i++){const p=(t*1.3+i/3)%1;for(const d of[-1,1])ex+=`<circle cx="${320+d*(108+p*70)}" cy="${170-p*95}" r="${9+p*18}" fill="#fff" opacity="${(1-p)*.75}"/>`}
 if(W){const p=(t*.7)%1;ex+=`<path d="M402 ${120+p*50}q-13 22 0 30q13-8 0-30Z" fill="#8FD0F2" opacity="${1-p*.7}"/>`}
 const thr=m=='throw'?-60+Math.sin(t*7)*22:0;
 const arm=(d)=>{if(H)return `<path d="M${320+d*105} 400Q${320+d*190} 330 ${320+d*170} ${235+s(t*10)*10}" fill="none" stroke="#D9A940" stroke-width="50" stroke-linecap="round"/><circle cx="${320+d*170}" cy="${212+s(t*10)*10}" r="29" fill="${sk}"/>`;
  if(m=='throw'&&d>0)return `<g transform="rotate(${thr*.35} 425 400)"><path d="M425 400Q515 390 530 290" fill="none" stroke="#D9A940" stroke-width="50" stroke-linecap="round"/><circle cx="532" cy="262" r="29" fill="${sk}"/></g>`;
  return `<path d="M${320+d*105} 400Q${320+d*180} 450 ${320+d*160} 492" fill="none" stroke="#D9A940" stroke-width="50" stroke-linecap="round"/><g>${[0,1,2,3].map(i=>`<rect x="${320+d*160-31+i*15}" y="${482+tap(d>0?i:i+2)}" width="14" height="38" rx="7" fill="${i%2?sk:sk2}"/>`).join('')}<ellipse cx="${320+d*160}" cy="${486+(A?tap(0):0)}" rx="30" ry="19" fill="${sk}"/></g>`};
 return `<svg viewBox="0 0 640 600" width="100%" height="100%"><ellipse cx="320" cy="560" rx="290" ry="20" fill="rgba(0,0,0,.25)"/>${ex}<path d="M185 520C180 390 235 335 320 335S460 390 455 520Z" fill="#E8BF67"/><path d="M285 340Q320 385 355 340" fill="none" stroke="#C99A35" stroke-width="10" stroke-linecap="round"/>
 <g transform="translate(0 ${bob}) rotate(${rot} 320 300)"><rect x="290" y="265" width="60" height="85" rx="26" fill="${sk2}"/><circle cx="226" cy="202" r="21" fill="${sk2}"/><circle cx="414" cy="202" r="21" fill="${sk2}"/><path d="M228 180C228 100 412 100 412 180V210C412 268 372 300 320 300S228 268 228 210Z" fill="${sk}"/><path d="M218 184C205 88 278 62 330 72C400 62 440 110 422 184C410 168 408 146 396 134C350 150 290 146 262 130C238 146 232 166 218 184Z" fill="#2E211B"/>
 <g fill="none" stroke="#2E211B" stroke-width="9" stroke-linecap="round"><path d="M264 164H304" transform="rotate(${br[0]} 284 164)"/><path d="M336 164H376" transform="rotate(${br[1]} 356 164)"/></g>${eye(284)}${eye(356)}<path d="M320 206Q312 226 322 228" fill="none" stroke="${sk2}" stroke-width="7" stroke-linecap="round"/>${mouth}</g>
 ${arm(-1)}${arm(1)}<rect x="40" y="512" width="560" height="26" rx="13" fill="#8A5A36"/><rect x="80" y="536" width="22" height="26" fill="#6d4730"/><rect x="538" y="536" width="22" height="26" fill="#6d4730"/>
 <rect x="215" y="${392}" width="210" height="122" rx="14" fill="#26332c"/><rect x="190" y="506" width="260" height="12" rx="6" fill="#3a4a41"/></svg>`}
const MAN=(x,y,w,mf,t,o={})=>{E(x,y,w,w*600/640,'',t,'up',{...o,f:(tt,d)=>{d.innerHTML=man(tt,typeof mf=='string'?mf:mf(tt))}});E(x+w*.4,y+w*600/640*.725,w*.2,0,`<img src="a/EBay_logo.svg" style="width:100%;background:#fff;border-radius:8px;padding:5px 7px">`,t,'up',o)};
const CLK=(x,y,s,sp,t,o={})=>E(x,y,s,s,'',t,'pop',{...o,f:(tt,d)=>{d.innerHTML=`<svg viewBox="0 0 100 100" width="${s}"><circle cx="50" cy="50" r="46" fill="#FCFAF5" stroke="#E8BF67" stroke-width="7"/>${[...Array(12)].map((_,i)=>`<path d="M50 12V17" transform="rotate(${i*30} 50 50)" stroke="#9aa69f" stroke-width="2.500"/>`).join('')}<path d="M50 50V29" transform="rotate(${tt*sp/6} 50 50)" stroke="#14251c" stroke-width="5.500" stroke-linecap="round"/><path d="M50 50V18" transform="rotate(${tt*sp} 50 50)" stroke="#D93A2E" stroke-width="3.500" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#14251c"/></svg>`}});
const CHART=(x,y,w,h,pts,col,t,dur,o={})=>E(x,y,w,h,'',t,'fade',{...o,f:(tt,d)=>{const p=cl((tt-q(t))/dur),n=pts.length,X=i=>20+i*(w-60)/(n-1),Y=v=>h-24-v*(h-60);let D='',lx=X(0),ly=Y(pts[0]);const e=p*(n-1);for(let i=0;i<n;i++){if(i<=e){D+=(i?'L':'M')+X(i)+' '+Y(pts[i]);lx=X(i);ly=Y(pts[i])}else{const r=e-(i-1);if(r>0){lx=X(i-1)+(X(i)-X(i-1))*r;ly=Y(pts[i-1])+(Y(pts[i])-Y(pts[i-1]))*r;D+=`L${lx} ${ly}`}break}}
 d.innerHTML=`<svg viewBox="0 0 ${w} ${h}" width="${w}">${[.25,.5,.75,1].map(v=>`<path d="M10 ${Y(v)}H${w-10}" stroke="${o.grid||'#e6eae7'}" stroke-width="2"/>`).join('')}<path d="${D}" fill="none" stroke="${col}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${lx}" cy="${ly}" r="13" fill="${col}" stroke="#fff" stroke-width="5"/></svg>`}});
const CNT=(x,y,w,h,f,t,o={})=>E(x,y,w,h,'',t,o.fx||'fade',{...o,f:(tt,d)=>{d.innerHTML=f(tt)}});
const BUB=(x,y,w,h,html,t,o={})=>E(x,y,w,h,`<div class="full c" style="background:${o.bg||'#FCFAF5'};color:${o.col||'#14251c'};border-radius:36px;font-weight:700;font-size:${o.sz||34}px;line-height:1.25;padding:0 22px;box-shadow:0 14px 34px rgba(0,0,0,.3)"><div>${html}</div></div><svg viewBox="0 0 40 34" width="44" style="position:absolute;bottom:-30px;${o.tail||'left:50px'}"><path d="M0 0H40L${o.tip??8} 34Z" fill="${o.bg||'#FCFAF5'}"/></svg>`,t,'pop',o);
const PIL=(y,t1,t2,t3)=>[['repeat','Жүйелілік',t1],['anchor','Тұрақтылық',t2],['hourglass','Шыдамдылық',t3]].forEach(([i,n,t],k)=>E(78+k*314,y,293,300,`<div class="full" style="flex-direction:column;gap:26px"><div class="ic ${k==1?'ig':'iy'}" style="width:120px;height:120px;border-radius:32px">${L(i,70)}</div><b style="font-size:31px">${n}</b></div>`,t,'pop',{c:'card'}));

// 1 тақырып
scene(0,9.6,'');
T('НЕГЕ ТАУАРЫМ<br><span class="g">ӨТПЕЙ ЖАТЫР?</span>',300,100,3.2,{c:'c',s:'font-weight:900;white-space:nowrap;'});
E(78,590,921,720,`<div class="bar" style="height:88px">${EB(48)}<span style="font-size:29px;font-weight:700;color:#191919">Seller Hub</span></div>`,3.9,'up',{c:'win'});
E(110,705,420,40,'<div style="color:#666;font-size:27px;font-weight:700">Сатылым</div>',4.4,'fade');CNT(110,745,400,90,()=>`<div style="font-size:74px;font-weight:800;color:#191919">0</div>`,4.5);
CHART(330,690,640,230,[.12,.16,.1,.14,.1,.13,.1],'#D93A2E',4.7,2);
['may','jmm','hermes'].forEach((n,i)=>{E(110+i*290,950,270,320,ph(n,270,215)+`<div style="margin-top:16px;font-size:26px;font-weight:700;color:#D93A2E">0 сатылды</div>`,5+i*.35,'pop')});
// 2
scene(9.6,14.9,'Кіріспе');
T('eBay-да <span class="g">сауда бастадық</span>',300,64,9.8);
R(480,'user','ig','Әр адам','сауда бастағаннан кейін',12.2,{h:150});AR(495,650,90,GD,12.7);R(760,'dollar-sign','iy','Ақша тапқысы келеді','',13,{h:150});
P(240,980,600,96,`${L('circle-check',46)}Бұл — қалыпты жағдай`,G,14,38);
// 3
scene(14.9,20.75,'Кіріспе');
E(290,320,500,210,`<div class="full">${EB(170)}</div>`,15,'pop',{c:'card'});T('маркетплейс <span class="g">талап етеді:</span>',580,56,16.9,{c:'c'});PIL(700,17.4,18.2,19);
BIG(1050,'eBay — жүйелілік, тұрақтылық<br>және шыдамдылықты талап етеді',19.5,{h:180,sz:42});
// 4
scene(20.75,27.35,'Кіріспе');
T('Мұндай мақсатпен<br><span class="r">келмеген дұрыс</span>',300,74,20.9);
R(560,'dollar-sign','iy','«Бірден миллион тауып кетуім керек»','',22.1,{h:170,bs:'font-size:37px'});R(770,'clock','iy','«Тез арада үлкен ақша тауып кетуім керек»','',23.9,{h:170,bs:'font-size:37px'});
BADGE(950,525,'x',26);BADGE(950,735,'x',26.4);
// 5
scene(27.35,34.35,'Кіріспе');
T('eBay — <span class="g">қосымша</span><br>табыс көзі',300,80,27.5);
[['book-open','Жайлап үйреніп',30.9],['package','Асықпай тауар сатып',31.8],['trending-up','Тәжірибе жинақтаймыз',32.8]].forEach(([i,n,t],k)=>{R(560+k*215,i,k==2?'iy':'ig',n,'',t,{h:145,bs:'font-size:40px',end:'check'});if(k<2)AR(510,712+k*215,56,GD,t+.6)});
// 6 арман
scene(34.35,42.45,'Кіріспе');
T('Менің жеке <span class="g">тәжірибемде</span>',300,60,34.5);
MAN(190,720,700,t=>t<q(40.9)?'dream':'wait',35.4);
BUB(90,440,410,190,'Бірден<br><span style="color:#1f7a45">үлкен табыс!</span>',36.9,{sz:42,tail:'left:250px'});BUB(580,440,410,190,'Тез<br><span style="color:#1f7a45">нәтиже!</span>',38.3,{sz:42,tail:'left:90px',tip:2});
P(290,1410,500,90,'Шыдамсыздық',RD,41,42);
// 7
scene(42.45,45.85,'5 себеп');
T('Тауар <span class="g">неге өтпейді?</span>',320,74,42.6,{c:'c'});
[1,2,3,4,5].forEach(i=>E([110,415,720,262,567][i-1],i<4?520:800,250,250,`<div class="full" style="flex-direction:column;gap:8px"><div style="font-weight:900;font-size:110px;color:#1f6b45;line-height:1">${i}</div><div style="font-weight:700;font-size:28px;color:#5e6d64">себеп</div></div>`,43+i*.3,'pop',{c:'card'}));
// 8
scene(45.85,56.95,'1-себеп');
NUM(1,45.9);T('Тауар санының <span class="g">аз болуы</span>',378,62,46.3);
IT(150,500,360,'may',49.3,'1-тауар');IT(570,500,360,'jmm',49.6,'2-тауар');
MAN(270,890,540,'wait',50.4);CLK(110,1000,170,200,51.6);
BUB(620,900,380,150,'Неге тауарым<br>өтпей жатыр?',54.8,{sz:35,tail:'left:40px',tip:0});P(90,1420,900,80,'салады да, соның сатылуын күтіп отырады',GD,52.6,32,{is:'color:#14251c'});
// 9 салыстыру
scene(56.95,61.25,'1-себеп');
T('Мүмкіндігі <span class="g">бірдей емес</span>',300,66,57);
E(78,420,448,790,`<div class="bar" style="font-weight:700;color:#191919;font-size:28px"><span style="color:#a06d10">${L('user',38)}</span>1–2 тауар</div>`,57.1,'up',{c:'win'});E(552,420,448,790,`<div class="bar" style="font-weight:700;color:#191919;font-size:28px"><span style="color:#1f7a45">${L('user',38)}</span>7–8 тауар</div>`,58,'up',{c:'win'});
['may','jmm'].forEach((n,i)=>E(98+i*208,520,198,150,ph(n,198,150),57.3+i*.15,'pop'));
['hermes','bag','enzo','dalia','pink','may','jmm','hermes'].forEach((n,i)=>E(572+(i%2)*208,520+Math.floor(i/2)*168,198,150,ph(n,198,150),58.2+i*.12,'pop'));
E(78,1260,921,150,`<div class="full" style="font-weight:900;font-size:62px;gap:26px"><span>1–2 тауар</span><span style="color:#D93A2E">≠</span><span style="color:#1f7a45">7–8 тауар</span></div>`,59.8,'pop',{c:'card'});
// 10
scene(61.25,72.75,'1-себеп');
T('Сатылу уақыты <span class="g">әртүрлі</span>',300,66,61.4);
const line=(y,nm,ic,t0,k,times,lab)=>{E(78,y,921,400,`<div style="display:flex;align-items:center;gap:18px;padding:22px 26px"><div class="ic ${ic}">${L('user')}</div><b style="font-size:34px;font-weight:700">${nm}</b></div>`,t0,'up',{c:'card'});PR.slice(0,6).forEach((n,i)=>{if(i<=k)E(104+i*146,y+125,136,120,ph(n,136,120,12),times[i],'pop',{});if(i<=k)E(104+i*146,y+252,136,34,`<div class="c" style="font-weight:700;font-size:24px;color:#5e6d64">${i+1}</div>`,times[i],'fade')});
 E(98+k*146,y+119,148,132,'',lab[1],'ring',{s:'border:7px solid #2E9A5B;border-radius:18px'});P(lab[2],y+305,lab[3],70,`${L('check',38,3)}${lab[0]}`,G,lab[1]+.1,30)};
line(430,'Бірінші адам','ig',61.5,0,[62.4],['1-тауары 2–3 күнде сатылды',64.2,104,570]);line(870,'Екінші адам','iy',65.2,5,[65.6,65.8,66,66.2,66.5,67.4],['5–6-тауарынан бастап сатылды',68.4,370,610]);
BIG(1320,'Саудада бұл — '+Gd('қалыпты жағдай'),70.6,{h:120,sz:44});
// 11
scene(72.75,81.5,'1-себеп');
T('Бір тауарға <span class="r">қарап отырмаймыз</span>',300,49,72.9);T('<span class="g">2–3 күн сайын</span> біртіндеп қосамыз',385,46,76.8);
[...Array(9)].forEach((_,i)=>E(78+(i%3)*314,480+Math.floor(i/3)*255,293,237,`<div style="padding:12px 18px;font-weight:700;font-size:27px;color:#5e6d64">${i+1}-күн</div>`,73+i*.05,'fade',{c:'card'}));
[[0,'may',73.7],[2,'jmm',77.6],[5,'hermes',78.6],[8,'bag',79.4]].forEach(([i,n,t])=>{E(78+(i%3)*314+18,480+Math.floor(i/3)*255+58,257,162,ph(n,257,162),t,'pop')});
BIG(1270,'Бір тауарға ғана сеніп қалмаңыз.<br>'+Gd('Аккаунтты біртіндеп толықтырыңыз'),80,{h:170,sz:42});
// 12
scene(81.5,88.85,'2-себеп');
NUM(2,81.6);T('<span class="g">Просмотрды</span> бақылау',378,72,82.2);
E(78,510,921,700,`<div class="bar" style="height:88px">${EB(48)}<span style="font-size:29px;font-weight:700;color:#191919">Listing performance</span></div>`,82.8,'up',{c:'win'});
[['Impressions','#D9A02E'],['Views','#0968f6']].forEach(([n,v],i)=>{E(110+i*330,622,320,50,`<div style="color:#191919;font-size:30px;font-weight:700;display:flex;gap:14px;align-items:center"><span style="width:24px;height:24px;border-radius:50%;background:${v}"></span>${n}</div>`,83.4+i*.4,'fade')});
CHART(100,690,880,330,[.35,.5,.46,.7,.66,.85,1],'#D9A02E',83.6,2.4);CHART(100,690,880,330,[.05,.16,.12,.3,.26,.48,.64],'#0968f6',84,2.4,{grid:'transparent'});
['may','jmm','enzo'].forEach((n,i)=>{E(112,1035+i*56,70,48,ph(n,70,48,8),84.6+i*.2,'fade');E(205,1050+i*56,730,20,`<div style="height:20px;border-radius:10px;background:#edf0ed"></div>`,84.6+i*.2,'fade');E(205,1050+i*56,[70,240,690][i],20,`<div style="height:20px;border-radius:10px;background:${[RD,GD,G][i]}"></div>`,85+i*.2,'fade',{s:'transform-origin:left'})});
BIG(1260,'Алдыңғы сабақта толық айтылды',86.4,{h:110,sz:38});
// 13
scene(88.85,94.25,'2-себеп');
T('Просмотр <span class="r">аз ба,</span> <span class="gr">көп пе?</span>',300,68,89);
E(78,420,921,628,`<img src="a/v2.jpg" style="width:921px">`,89.1,'up',{c:'win',s:'height:auto;',o:91});HL(92,896,220,116,89.7,{o:91});E(78,420,921,669,`<img src="a/v3.jpg" style="width:921px">`,91.05,'up',{c:'win',s:'height:auto;',o:92.05});HL(92,916,220,116,91.25,{o:92.05});
E(78,420,921,646,`<img src="a/v4.jpg" style="width:921px">`,92.1,'up',{c:'win'});HL(150,890,215,130,92.35);
[[12,'#D93A2E',89.8,91],[64,'#b9801a',91.05,92.05],[342,'#1f7a45',92.3,undefined]].forEach(([v,c,t,o])=>E(78,1130,921,170,`<div class="full c" style="font-weight:900;font-size:78px;gap:22px"><span style="color:${c}">${v}</span><span style="font-size:42px;color:#5e6d64">просмотр</span></div>`,t,'pop',{c:'card',o}));
// 14
scene(94.25,102.1,'2-себеп');
T('Просмотр <span class="g">көп болса —</span>',300,72,94.4);
E(78,430,921,560,`<div class="bar"><span style="color:#0968f6">${L('eye',42)}</span><b style="color:#191919;font-size:30px">Views</b></div>`,95.4,'up',{c:'win'});CHART(100,530,880,430,[.1,.2,.18,.38,.5,.72,.96],'#0968f6',96.2,3);
AR(495,1005,90,GD,98.4);E(78,1110,921,230,`<div class="full" style="flex-direction:column;gap:22px"><b style="font-size:44px">сату мүмкіндігі де көбейеді</b><div style="height:44px"></div></div>`,98.5,'up',{c:'card'});
CNT(138,1236,800,44,t=>`<div style="height:44px;border-radius:22px;background:#e6eae7"><div style="height:44px;border-radius:22px;background:${G};width:${80+720*io(cl((t-q(98.9))/1.6))*.9}px"></div></div>`,98.8);
// 15
scene(102.1,110.6,'2-себеп');
T('Бұрын <span class="r">нарушение</span> болса',300,60,102.6);
R(430,'triangle-alert','ir','Аккаунтта нарушение болған','',103.5,{h:150,bs:'font-size:39px'});AR(495,595,84,CO,105.8);
E(78,700,921,470,`<div class="bar"><span style="color:#D93A2E">${L('eye',42)}</span><b style="color:#191919;font-size:30px">Views</b></div>`,106,'up',{c:'win'});CHART(100,790,880,360,[.92,.86,.7,.62,.4,.3,.16],'#D93A2E',106.6,2.4);
BIG(1230,'просмотрдың аз болуына '+Rd('әсер етуі мүмкін'),108.6,{h:130,sz:34});
// 16
scene(110.6,116.65,'2-себеп');
T('Нені <span class="g">бақылаймыз?</span>',300,78,110.9,{c:'c'});
[['shopping-bag','Сатылым',112.6,78],['eye','Просмотр',114.3,552]].forEach(([i,n,t,x])=>E(x,500,448,420,`<div class="full" style="flex-direction:column;gap:34px"><div class="ic ${x>100?'iy':'ig'}" style="width:170px;height:170px;border-radius:44px">${L(i,100)}</div><b style="font-size:46px">${n}</b></div>`,t,'pop',{c:'card'}));
T('+',640,100,114.2,{c:'c g'});BIG(1000,'Тек сатылымды емес,<br>'+Gd('просмотрды да бақылаңыз'),114.9,{h:220,sz:54});
// 17
scene(116.65,126.05,'2-себеп');
T('<span class="g">14 күн</span> — бақылау мерзімі',300,64,117);
[...Array(14)].forEach((_,i)=>{const x=78+(i%7)*133,y=440+Math.floor(i/7)*150;E(x,y,121,136,`<div class="full" style="font-weight:800;font-size:46px;color:#a9b4ad">${i+1}</div>`,117.2+i*.05,'fade',{c:'card'});E(x,y,121,136,`<div class="full" style="font-weight:800;font-size:46px;color:#fff;background:${i==13?GD:G};border-radius:22px">${i+1}</div>`,118.7+i*.36,'pop')});
E(78,790,921,560,`<div class="bar"><b style="color:#191919;font-size:30px">Views · 14 күн</b></div>`,119.6,'up',{c:'win'});CHART(100,890,880,430,[.08,.14,.3,.26,.45,.6,.58,.8],'#0968f6',119.9,4.2);
P(200,1390,680,96,'14 КҮН — БАҚЫЛАУ МЕРЗІМІ',GD,123.6,40,{is:'color:#14251c'});
// 18
scene(126.05,135.05,'2-себеп');
T('14 күннен кейін',300,72,126.2);
E(78,430,921,628,`<img src="a/v2.jpg" style="width:921px">`,126.4,'up',{c:'win',s:'height:auto;',o:131,k:[['x',130.2,130.95,0,1100],['s',130.2,130.95,1,.7]]});HL(92,906,220,116,128.3,{o:130.2});
P(240,1100,600,86,`${L('trending-down',44)}Просмотр жиналмады`,RD,128.9,34,{o:130.8});P(290,1210,500,86,`${L('trash-2',44)}Алып тастаймыз`,RD,130,34,{o:131});
E(78,430,921,360,`<div style="display:flex;gap:30px;padding:28px;align-items:center">${ph('dalia',400,300)}<div><b style="font-size:42px">Жаңа тауар</b><div class="pill" style="background:${G};font-size:28px;padding:14px 26px;margin-top:20px">${L('plus',34,3)}Орнына салынды</div></div></div>`,130.75,'up',{c:'win'});
E(78,850,921,360,`<div style="display:flex;gap:30px;padding:28px;align-items:center">${ph('enzo',400,300)}<div><b style="font-size:38px">342 просмотр</b><div class="pill" style="background:#0968f6;font-size:28px;padding:14px 26px;margin-top:20px">${L('eye',34)}Бақылауда қалады</div></div></div>`,131.6,'up',{c:'win'});
// 19
scene(135.05,142.95,'3-себеп');
NUM(3,135.2);T('<span class="g">Best Offer</span> функциясы',378,70,135.6);
const form=(t,on,y=510)=>{E(78,y,921,720,`<div class="bar" style="height:88px">${EB(48)}<span style="font-size:29px;font-weight:700;color:#191919">Complete your listing</span></div><div style="padding:30px 34px"><div style="display:flex;gap:24px;align-items:center">${ph('enzo',170,130)}<div style="font-weight:700;font-size:32px">Jacques Marie Mage ENZO</div></div><div style="font-weight:800;font-size:38px;margin-top:34px">Pricing</div><div style="font-size:26px;color:#666;margin-top:14px">Price</div><div style="border:2px solid #8f8f8f;border-radius:14px;height:92px;margin-top:10px;font-size:38px;line-height:88px;padding-left:26px">$ 300.00</div></div>`,t,'up',{c:'win'});
 E(112,y+580,853,110,`<div style="display:flex;align-items:center;height:100%"><div style="flex:1"><div style="font-weight:700;font-size:34px;color:#191919">Allow offers</div><div style="font-size:25px;color:#666;margin-top:6px">Разрешить предложения</div></div></div>`,t,'up');
 CNT(835,y+600,130,70,tt=>{const p=on===null?0:io(cl((tt-q(on))/.3));return `<div style="width:124px;height:66px;border-radius:33px;background:${p>.5?'#2E9A5B':'#b9beba'};position:relative"><div style="position:absolute;top:6px;left:${6+58*p}px;width:54px;height:54px;border-radius:50%;background:#fff"></div></div>`},t)};
form(136.3,141.4);HL(96,1080,885,130,138.7);CUR(560,1330,885,1120,139.8,141.3);
P(190,1290,700,90,`${L('circle-check',46)}Міндетті түрде қосулы тұрады`,G,141.6,36);
// 20
scene(142.95,151.1,'3-себеп');
T('Баға жазатын жердің<br><span class="g">астында</span> тұрады',300,68,143.2);form(143.3,149.8,500);
HL(96,820,885,150,146.1,{o:147.1});HL(96,1070,885,130,147.1);AR(640,960,110,CO,147,0);CUR(560,1330,885,1110,148,149.7);
P(140,1290,800,100,'«Разрешить предложения» = Best Offer',GD,148.7,34,{is:'color:#14251c'});
// 21
scene(151.1,160.3,'3-себеп');
T('Сатудың <span class="g">70–80%-ы</span> осы арқылы',300,47,151.3);
E(78,410,921,646,`<img src="a/v4.jpg" style="width:921px">`,151.4,'up',{c:'win',s:'height:auto;',o:156.4});HL(560,547,250,62,152.5,{o:153.8});HL(350,594,262,46,154,{o:156.4});P(190,1110,700,96,'«Или Лучшая цена» = Best Offer',GD,154.3,36,{is:'color:#14251c',o:156.4});
CNT(290,420,500,500,t=>{const p=io(cl((t-q(156.5))/1.1))*.8;return `<svg viewBox="0 0 200 200" width="500"><circle cx="100" cy="100" r="78" fill="none" stroke="rgba(255,255,255,.13)" stroke-width="30"/><circle cx="100" cy="100" r="78" fill="none" stroke="#E8BF67" stroke-width="30" stroke-dasharray="${p*490} 490" transform="rotate(-90 100 100)"/><text x="100" y="109" text-anchor="middle" font-family="M" font-weight="900" font-size="26" fill="#fff">70–80%</text></svg>`},156.45);
BIG(980,'сауда '+Gd('ұсыныс')+' арқылы жүреді',157.6,{h:140,sz:48});E(78,1150,921,263,`<img src="a/off5.png" style="width:921px">`,158.4,'up',{c:'win'});HL(88,1160,650,92,158.9);
// 22 келіссөз
scene(160.3,169.05,'3-себеп');
T('Сатып алушы <span class="g">бағасын ұсынады</span>',300,49,160.5);
E(290,410,500,400,`<div style="padding:22px">${ph('enzo',456,260)}<div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px"><div style="font-size:27px;color:#666;font-weight:700">Сатушының бағасы</div><div style="font-weight:900;font-size:50px">$300</div></div></div>`,161.1,'up',{c:'win'});
R(890,'user','iy','1-сатып алушы','Make offer',164.6,{w:440,h:130});R(890,'user','ig','2-сатып алушы','Make offer',165.1,{x:559,w:440,h:130});
BUB(120,1070,360,130,'$250-ге бер',166.6,{sz:48,bg:'#E8BF67',tail:'left:60px;top:-30px;bottom:auto;transform:scaleY(-1)'});BUB(600,1070,360,130,'$270-ке бер',167.5,{sz:48,bg:'#8FDC94',tail:'left:60px;top:-30px;bottom:auto;transform:scaleY(-1)'});
P(240,1260,600,96,`${L('handshake',50)}Сатушы қабылдай алады`,G,168.1,36);
// 23
scene(169.05,177.0,'3-себеп');
T('Функция <span class="r">қосылмаса</span>',300,76,169.2);
E(78,430,921,170,`<div style="display:flex;align-items:center;height:100%;padding:0 36px"><div style="flex:1"><div style="font-weight:700;font-size:38px">Allow offers</div><div style="font-size:27px;color:#666;margin-top:6px">Разрешить предложения</div></div><div style="width:124px;height:66px;border-radius:33px;background:#b9beba;position:relative"><div style="position:absolute;top:6px;left:6px;width:54px;height:54px;border-radius:50%;background:#fff"></div></div></div>`,169.6,'up',{c:'win'});
R(680,'user','iy','Сатып алушы','ұсыныс жібере алмайды',172.1,{h:150});E(700,712,270,86,`<div class="pill full" style="background:#c9cdca;color:#7d857f;font-size:30px">${L('ban',36,2.4)}Make offer</div>`,172.9,'pop');
[['enzo','Сіздің тауар',78,173.9,1],['jmm','Басқа тауар',559,174.6,0]].forEach(([n,l,x,t,g])=>{E(x,900,440,430,`<div style="padding:20px">${ph(n,400,300)}<div style="font-weight:700;font-size:32px;margin-top:20px">${l}</div></div>`,t,'up',{c:'win',s:g?'filter:grayscale(.9);opacity:.8':''})});
E(230,1010,130,130,`<div class="ic iy" style="width:130px;height:130px;border-radius:50%;box-shadow:0 0 0 8px #0d3024">${L('user',76)}</div>`,174.2,'pop',{k:[['x',175.2,176.3,0,484]]});
P(290,1375,500,86,'Басқа тауарға өтіп кетті',RD,176.2,32);
// 24
scene(177.0,182.0,'3-себеп');
T('Нақты <span class="g">ұсыныстар</span>',300,74,177.1);
E(78,430,921,436,`<img src="a/off6.png" style="width:921px">`,177.4,'up',{c:'win',o:179.35});HL(88,706,855,96,177.9,{o:179.35});E(78,920,921,320,`<div style="padding:22px;display:flex;gap:28px;align-items:center">${ph('dalia',380,276)}<div style="font-size:40px;font-weight:700;line-height:1.35">$300 тауарға<br><span style="color:#1f7a45">$195 ұсыныс</span></div></div>`,177.7,'up',{c:'win',o:179.35});
E(78,430,921,538,`<img src="a/accept.png" style="width:921px">`,179.4,'up',{c:'win'});HL(66,450,330,72,179.8);E(78,1020,921,300,`<div style="padding:22px;display:flex;gap:28px;align-items:center">${ph('bag',250,256)}<div style="font-size:36px;font-weight:700;line-height:1.35"><span style="color:#1f7a45">Ұсыныс қабылданды</span><br>функция міндетті қосулы!</div></div>`,180.1,'up',{c:'win'});
// 25
scene(182.0,192.45,'4-себеп');
NUM(4,182.1);T('Әр адамның <span class="g">үйрену<br>қабілеті әртүрлі</span>',378,68,183);
['Бірінші адам','Екінші адам','Үшінші адам'].forEach((n,i)=>{const y=640+i*230;E(78,y,921,190,`<div style="display:flex;gap:22px;align-items:center;padding:26px 28px 0"><div class="ic ${['ig','iy','ir'][i]}">${L('user')}</div><b style="font-size:35px">${n}</b></div><div style="margin:20px 28px 0;height:32px;border-radius:16px;background:#e6eae7"></div>`,185+i*.5,'up',{c:'card'});CNT(106,y+112,865,32,t=>`<div style="height:32px;border-radius:16px;width:${40+825*io(cl((t-q(186.4))/[2.2,5,3.6][i]))*[1,.62,.8][i]}px;background:${[G,GD,'#5BA7DB'][i]}"></div>`,186.2)});
T('Осыны түсінуіміз керек',1340,44,191,{c:'c g'});
// 26 екі жол
scene(192.45,210.95,'4-себеп');
T('Екеуі де <span class="g">нәтижеге</span> жетеді',300,62,192.6,{});
const road=(y,nm,cl0,col,st,t0,kf)=>{E(78,y,921,430,`<div style="display:flex;gap:20px;align-items:center;padding:22px 28px"><div class="ic ${cl0}">${L('user')}</div><b style="font-size:36px">${nm}</b></div><div style="position:absolute;left:100px;right:100px;top:190px;height:12px;border-radius:6px;background:#dfe5e1"></div>`,t0,'up',{c:'card'});
 const n=st.length,X=i=>178+i*(721/(n-1));
 CNT(178,y+190,721,12,t=>{let p=0;for(const[a,b]of kf)p+=io(cl((t-q(a))/b));return `<div style="height:12px;border-radius:6px;background:${col};width:${p/(n-1)*100}%"></div>`},t0);
 st.forEach(([i,l],k)=>{E(X(k)-42,y+154,84,84,`<div class="full" style="border-radius:50%;background:#edf1ee;color:#93a099;border:5px solid #dfe5e1">${L(i,42)}</div>`,t0,'up');E(X(k)-42,y+154,84,84,`<div class="full" style="border-radius:50%;background:${col};color:#fff">${L(i,42)}</div>`,k?kf[k-1][0]+kf[k-1][1]:t0+.5,'pop');E(X(k)-88,y+256,176,120,`<div class="c" style="font-weight:700;font-size:25px;line-height:1.2;color:#14251c">${l}</div>`,t0,'fade')})};
road(430,'Бірінші адам: тез','ig',G,[['book-open','Курсты бастайды'],['graduation-cap','Тез түсінеді'],['package','Тауар салады'],['dollar-sign','Сатылым']],192.8,[[194.5,.8],[197.2,.8],[199,.7]]);
road(910,'Екінші адам: біртіндеп','iy','#D9A02E',[['book-open','Курсты бастайды'],['graduation-cap','Біртіндеп меңгереді'],['package','Тауар салады'],['sprout','Тәжірибе жинайды'],['dollar-sign','Сатылым']],200.4,[[201.6,1],[203.8,.9],[205.2,.9],[206.6,.8]]);
BIG(1370,'Әркімнің даму қарқыны '+Gd('әртүрлі')+'<br><span style="font-size:33px;font-weight:700">Өзіңізді өзгелермен салыстырмаңыз</span>',208,{h:160,sz:42});
// 27 шыдамсыз
scene(210.95,218.9,'5-себеп');
NUM(5,211.1);T('<span class="r">Шыдамсыздық</span>',378,96,212);
MAN(170,620,740,'wait',212.4);CLK(90,560,200,420,213.6);E(765,560,230,200,`<div class="full card" style="flex-direction:column;border-radius:26px"><b style="font-size:76px;font-weight:900;color:#1f6b45;line-height:1">5</b><b style="font-size:25px">жыл тәжірибе</b></div>`,214.3,'pop');
CNT(240,1370,600,90,t=>`<div class="pill full" style="background:${GD};color:#14251c;font-size:36px">${L('clock',42)}Қашан сатылады${'.'.repeat(1+Math.floor(t*3)%3)}</div>`,216.9,{fx:'pop'});
// 28 үш күн
scene(218.9,231.35,'5-себеп');
T('«Үш күнде <span class="g">өтіп кету керек!</span>»',300,51,220.3);
MAN(300,850,680,t=>t<q(226.7)?'wait':t<q(229)?'angry':t<q(230.2)?'throw':'wait',219.1);
const box=(n,t,o,thr)=>{E(90,430,360,400,`<div style="padding:16px">${ph(n,328,250)}<div style="font-weight:700;font-size:28px;margin-top:16px;display:flex;justify-content:space-between"><span>eBay-да</span><span style="color:#D93A2E">0 сатылды</span></div></div>`,t,'pop',{c:'win',o,k:thr?[['x',thr,thr+.8,0,20],['y',thr,thr+.8,0,640],['s',thr,thr+.8,1,.12]]:[]})};
box('may',221.9,230,229.1);
E(90,1290,180,200,`<div class="full" style="color:#C9DACF">${L('trash-2',170,1.6)}</div>`,219.2,'fade');
[['1-күн','просмотр аз',223.2,'eye'],['2-күн','сатылым жоқ',224.8,'shopping-bag'],['3-күн','алып тастайды!',227.4,'trash-2']].forEach(([a,b,t,i],k)=>E(490,430+k*135,509,118,`<div class="ic ${k==2?'ir':'iy'}">${L(i)}</div><div><b>${a}</b><i style="${k==2?'color:#D93A2E;font-weight:700':''}">${b}</i></div>`,t,'up',{c:'card row'}));
box('jmm',230.05,undefined);P(90,360,0,0,'',G,230);P(150,790,250,64,'Жаңа тауар',G,230.4,28);
// 29 тағы
scene(231.35,236.85,'5-себеп');
T('Тағы да <span class="r">қайталанады</span>',300,74,231.5);
MAN(300,850,680,t=>{const p=((t-q(231.4))%1.6);return p<.8?'angry':'throw'},231.4);
E(90,1290,180,200,`<div class="full" style="color:#C9DACF">${L('trash-2',170,1.6)}</div>`,231.4,'fade');
[['jmm',231.5,233.3],['hermes',233.35,234.9],['dalia',234.95,236.6]].forEach(([n,a,b])=>box(n,a,b,b-.75));
CNT(520,440,479,360,t=>{const d=1+Math.floor(cl((t-q(231.6))/2.2)*4.99);return `<div class="full" style="flex-direction:column"><div style="font-weight:900;font-size:190px;color:#D93A2E;line-height:1">${d}</div><div style="font-weight:700;font-size:44px">күн</div></div>`},231.6,{c:'card',fx:'pop'});
E(430,450,70,70,'',236.8,'fade');
// 30
scene(236.85,243.5,'5-себеп');
T('Өзімізді <span class="g">қолға аламыз</span>',300,68,237,{c:'c'});
MAN(190,470,700,t=>t<q(239.6)?'wait':'calm',237);
BIG(1200,'Тауарға '+Gd('уақыт беріңіз!'),240.3,{h:200,sz:66});
// 31
scene(243.5,253.85,'5-себеп');
T('Тәжірибемде <span class="g">байқағаным</span>',300,62,243.8);
MAN(210,430,660,t=>t<q(251)?'wait':'angry',244.3);
E(78,1090,921,250,`<div class="bar">${EB(42)}<b style="font-size:29px;color:#191919">Сатылым</b></div><div style="display:flex;align-items:center;gap:30px;padding:24px 34px"><div style="font-weight:900;font-size:110px;line-height:1;color:#D93A2E">0</div><div style="font-size:38px;font-weight:700;line-height:1.25">қырсыққанда<br>бір тауары да сатылмайды</div></div>`,249.4,'up',{c:'win'});
P(290,1110,500,86,'Менің көзқарасыммен',GD,247.3,34,{is:'color:#14251c',o:249.3});
// 32 канал
scene(253.85,264.2,'Поставщик каналы');
T('Каналда — <span class="g">сұраныстағы</span><br>тауарлар',300,66,254.1);
E(90,500,560,575,`<img src="a/ch1.png" style="width:560px">`,254.8,'up',{c:'win',s:'height:auto;'});
E(440,960,560,372,`<img src="a/sold.png" style="width:560px">`,258.6,'pop',{c:'win',s:'height:auto;'});HL(446,1178,430,62,259.4);
P(690,560,300,90,'Канал',GD,255.2,38,{is:'color:#14251c'});P(690,850,300,90,`${L('check',44,3)}Сатылды`,G,259,36);
BIG(1390,'Жай ғана кез келген тауарды салмаймыз',261.2,{h:110,sz:36});
// 33
scene(264.2,270.4,'Поставщик каналы');
T('Барлығы — <span class="g">зерттелген</span> тауарлар',300,49,264.4);
['hermes','pink','dalia','bag'].forEach((n,i)=>{const x=78+(i%2)*474,y=430+Math.floor(i/2)*440;IT(x,y,447,n,264.6+i*.3,'',{});BADGE(x+390,y-20,'check',265.6+i*.4)});
P(140,1330,800,100,`${L('trending-up',50)}Сұраныстағы тауарлар`,G,268.7,42);
// 34
scene(270.4,282.5,'Сатылым тарихы');
T('Бір тауар — <span class="g">6 аккаунт</span>',300,68,270.7);
[0,1,2,3,4,5].forEach(i=>{const x=78+(i%3)*314,y=420+Math.floor(i/3)*330;E(x,y,293,305,`<div style="padding:14px">${ph('hermes',265,175)}<div style="display:flex;gap:10px;align-items:center;font-weight:700;font-size:27px;margin-top:14px"><span style="color:#1f7a45">${L('user',34)}</span>${i+1}-аккаунт</div></div>`,272.1+i*.18,'up',{c:'win'});
 if(i<5)P(x+25,y+130,243,58,'Сатылды',G,273.7+i*.22,27);else P(x+15,y+130,263,58,'Міндетті емес',GD,276.4,27,{is:'color:#14251c'})});
E(78,1090,921,270,`<div style="padding:22px 30px">${[['Тез',.16,'#2E9A5B'],['Бірнеше күннен кейін',.5,'#D9A02E'],['Ұзақ уақыттан кейін',.92,'#5BA7DB']].map(([l,w,c])=>`<div style="display:flex;align-items:center;height:75px"><div style="width:360px;font-weight:700;font-size:28px">${l}</div><div style="flex:1;height:26px;border-radius:13px;background:#e6eae7"><div style="width:${w*100}%;height:26px;border-radius:13px;background:${c}"></div></div></div>`).join('')}</div>`,278.6,'up',{c:'card'});
BIG(1385,'Әр аккаунттың сатылым тарихы '+Gd('әртүрлі'),280,{h:110,sz:38});
// 35 таяқша
scene(282.5,287.95,'Ең бастысы');
T('<span class="g">Волшебная палочка</span>',310,80,282.7,{c:'c'});
E(300,480,480,480,`<div class="full" style="color:#E8BF67">${L('wand-sparkles',400,1.4)}</div>`,283,'pop',{k:[['s',284.6,285.2,1,1.08],['s',285.3,286,1.08,1],['o',287,287.4,1,.5]]});
E(340,520,400,400,`<div class="full" style="color:#D93A2E">${L('ban',400,1.8)}</div>`,287,'ring');T('<span class="r">ЖОҚ</span>',980,150,287.1,{c:'c',s:'font-weight:900;'});
// 36
scene(287.95,300.6,'Ең бастысы');
T('Барлығына <span class="g">бірдей</span>',300,76,288.1);
[['graduation-cap','Бір сабақ каналы',290.3],['info','Бірдей информация',292],['store','Бір поставщик каналы',294.4]].forEach(([i,n,t],k)=>R(440+k*190,i,k==1?'iy':'ig',n,'',t,{h:160,bs:'font-size:42px',end:'check'}));
BIG(1060,'Волшебная палочка жоқ —<br>'+Gd('нәтиже жүйелі жұмыстан келеді'),297.2,{h:230,sz:46});
// 37
scene(300.6,307.4,'Ең бастысы');
T('Әркімде <span class="g">әртүрлі</span>',300,80,300.8);
[['Саудаға бейімделу',302],['Түсіну',303.4],['Нәтижеге жету',304.3]].forEach(([n,t],i)=>{const y=470+i*270;E(78,y,921,230,`<div style="padding:28px 34px"><b style="font-size:42px;font-weight:700">${n}</b></div>`,t,'up',{c:'card'});[[G,.95],[GD,.6],['#5BA7DB',.78]].forEach(([c,w],j)=>CNT(112,y+110+j*36,850,22,tt=>`<div style="height:22px;border-radius:11px;background:${c};width:${30+820*[[.95,.6,.78],[.7,.9,.5],[.55,.8,.95]][i][j]*io(cl((tt-q(t)-.3)/1.2))}px"></div>`,t+.2))});
// 38
scene(307.4,314.8,'Қорытынды');
T('eBay-да <span class="g">жұмыс істеу үшін</span>',300,58,307.7,{c:'c'});E(290,430,500,190,`<div class="full">${EB(150)}</div>`,309,'pop',{c:'card'});PIL(700,311.6,312.7,313.7);
BIG(1050,'Ең алдымен осы '+Gd('үш қасиет керек'),313.9,{h:130,sz:44});
// 39
scene(314.8,325.35,'Қорытынды');
T('Салып қойып <span class="r">отырмаймыз</span>',300,57,315.2);
E(78,430,921,370,`<div class="bar">${EB(42)}<b style="font-size:29px;color:#191919">Тауар карточкасы</b></div><div style="display:flex;gap:30px;padding:26px;align-items:center">${ph('enzo',320,236)}<div style="flex:1;font-size:32px;font-weight:700;line-height:1.9"><div style="display:flex;gap:14px;align-items:center;color:#1f7a45">${L('check',36,3)}<span style="color:#191919">Карточка салынды</span></div></div></div>`,316,'up',{c:'win'});
AR(495,825,90,GD,322.2);E(78,935,921,430,`<div class="bar"><span style="color:#0968f6">${L('eye',42)}</span><b style="font-size:30px;color:#191919">Просмотрын бақылаймыз</b></div>`,322.6,'up',{c:'win'});CHART(100,1020,880,330,[.1,.24,.2,.42,.5,.74,.9],'#0968f6',322.8,1.8);
// 40
scene(325.35,331.3,'Қорытынды');
T('eBay-ға <span class="g">қалай қараймыз?</span>',300,59,325.5);
R(450,'dollar-sign','ir','Бірден үлкен ақша табатын мүмкіндік','',326.1,{h:180,bs:'font-size:38px',end:'x'});
E(78,690,921,640,`<div style="padding:34px;display:flex;align-items:center;gap:22px"><div class="ic ig">${L('sprout')}</div><b style="font-size:42px;font-weight:700;flex:1">Біртіндеп дамитын бизнес</b><div class="ic ig" style="width:54px;height:54px">${L('check',34,2.6)}</div></div>`,328.6,'up',{c:'card'});
[.2,.32,.46,.64,.82,1].forEach((h,i)=>E(130+i*140,1290-430*h,118,430*h,`<div style="height:100%;border-radius:16px 16px 0 0;background:${i==5?GD:G}"></div>`,329+i*.22,'rise'));
// 41
scene(331.3,338.87,'Қорытынды');
T('Ең бастысы —<br><span class="g">шыдамдылық</span>',300,100,331.8,{c:'c'});
MAN(170,620,740,t=>t<q(335.2)?'calm':'happy',332.2);P(290,1370,500,100,`${L('check',50,3)}Сатылды!`,G,335.3,44);
// 42 инфографика
scene(338.87,1e4,'Қорытынды');
T('Неге тауар <span class="g">өтпей қалады?</span>',290,62,339);
['Тауар санының аз болуы','Просмотрды бақыламау','Best Offer функциясын қоспау','Үйрену процесіне уақыт бермеу','Шыдамсыздық таныту'].forEach((s,i)=>E(78,395+i*132,921,116,`<div class="ic" style="background:${GD};border-radius:50%;font-weight:800;font-size:36px;color:#14251c">${i+1}</div><b style="font-size:37px;flex:1">${s}</b>`,339.6+i*.8,'up',{c:'card row'}));
T('eBay — жылдам нәтиже емес,<br><span class="g">жүйелі жұмыс!</span>',1085,56,344.4,{c:'c'});
[['Жүйелілік',346.2],['+',346.6],['Тұрақтылық',346.7],['+',347.1],['Шыдамдылық',347.2]].forEach(([s,t],i)=>s=='+'?E(i==1?363:666,1275,50,80,`<div class="full g" style="font-weight:900;font-size:54px">+</div>`,t,'pop'):P([78,0,410,0,716][i],1275,[285,0,258,0,283][i],80,s,'#1f6b45',t,33));
E(240,1385,600,130,`<div class="full" style="background:${GD};border-radius:30px;color:#14251c;font-weight:900;font-size:64px">= Нәтиже</div>`,348.2,'pop');

