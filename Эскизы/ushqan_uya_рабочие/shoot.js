// node shoot.js out part parts [still]
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path');
const[out,k,n,still]=process.argv.slice(2);const P=JSON.parse(fs.readFileSync(__dirname+'/plan.json'));fs.mkdirSync(out,{recursive:true});
(async()=>{const s=http.createServer((q,r)=>{const f=path.join(__dirname,'pub',decodeURIComponent(decodeURIComponent(q.url.slice(1)))||'index.html');fs.existsSync(f)&&fs.statSync(f).isFile()?(r.setHeader('Content-Type',f.endsWith('.js')?'text/javascript':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'),r.end(fs.readFileSync(f))):(r.statusCode=404,r.end())}).listen(0);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const g=await b.newPage();g.on('pageerror',e=>console.log('ERR',e.message));g.on('console',m=>m.type()=='error'&&console.log(m.text()));await g.goto(`http://localhost:${s.address().port}/index.html`);await g.evaluate('ready');
let c=0,t0=Date.now();for(let j=0;j<P.length;j++){const[id,a,e]=P[j];if(still&&j%n!=k)continue;const fr=still?[Math.round((a+(e-a)*(id=='days'?.5:.62))*30)]:[];if(!still)for(let f=Math.ceil(a*30);f<e*30;f++)if(f%n==k)fr.push(f);
for(const f of fr){const d=await g.evaluate(([i,t,u])=>shot(i,t,u),[id,f/30-a,e-a]);fs.writeFileSync(`${out}/${still?id:String(f).padStart(5,'0')}.png`,Buffer.from(d,'base64'));c++}}
console.log(c,'frames',(Date.now()-t0)/c|0,'ms');await b.close();s.close()})();
