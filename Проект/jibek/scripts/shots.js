// node shots.js outdir t1,t2,... [safe]
const {chromium}=require('playwright');const path=require('path');
(async()=>{const [out,ts,safe]=process.argv.slice(2);const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
pg.on('pageerror',e=>console.log('ERR',e.message));
await pg.goto('file://'+path.resolve(__dirname,'../index.html'));await pg.waitForFunction('window.ready');
if(safe)await pg.evaluate('showSafe(true)');let i=0;
for(const t of ts.split(',')){await pg.evaluate(`seek(${t})`);await pg.screenshot({path:`${out}/sk${i++}.png`})}
await b.close()})();
