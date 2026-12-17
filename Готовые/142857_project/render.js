// node render.js frames out_dir t1 t2 ...   |   node render.js video start_frame end_frame > raw.mjpeg
const { chromium } = require('playwright');
const SPD=+(process.env.SPD||1);
(async()=>{
 const [mode,...a]=process.argv.slice(2);
 const b=await chromium.launch({args:['--allow-file-access-from-files']});
 const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
 p.on('pageerror',e=>console.error('ERR',e.message));
 await p.goto('file://'+__dirname+'/index.html');await p.evaluate(()=>window.READY);
 await p.evaluate(()=>document.fonts.ready);
 const st=await p.$('#stage');
 if(mode==='frames'){const [out,...ts]=a;for(const t of ts){await p.evaluate(t=>render(+t),t);await st.screenshot({path:`${out}/f_${(+t).toFixed(2).padStart(7,'0')}.jpg`,type:'jpeg',quality:85})}}
 else{const [f0,f1]=a.map(Number);for(let f=f0;f<f1;f++){await p.evaluate(t=>render(t),f*SPD/30);const buf=await p.screenshot({type:'jpeg',quality:93,clip:{x:0,y:0,width:1080,height:1920}});process.stdout.write(buf)}}
 await b.close()})();
