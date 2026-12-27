// node shoot.js <width> <outdir> <start> <end> <fps> <part> <parts>
const {chromium}=require('playwright'),fs=require('fs');const[w,out,a,b,fps,k,n]=process.argv.slice(2).map((v,i)=>i==1?v:+v);
(async()=>{fs.mkdirSync(out,{recursive:true});const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await br.newPage();
p.on('console',m=>{if(m.type()=='error'||/ERROR|THREE/.test(m.text()))console.log(m.text().slice(0,700))});p.on('pageerror',e=>{console.log('PE',e.message,e.stack);process.exit(2)});
await p.goto('http://127.0.0.1:8777/index2.html?w='+w);await p.waitForFunction('window.ready',null,{timeout:40000});
for(let i=Math.round(a*fps);i<Math.round(b*fps);i++){if(i%n!=k)continue;const t0=Date.now(),d=await p.evaluate(t=>window.frame(t),i/fps);fs.writeFileSync(`${out}/${String(i).padStart(5,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'));if(i%30==0)console.log(i,Date.now()-t0,'ms')}await br.close()})()
