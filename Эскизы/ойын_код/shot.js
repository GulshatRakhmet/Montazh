const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const[,,out,...ts]=process.argv;fs.mkdirSync(out,{recursive:true});const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log(e));
await p.goto('file://'+__dirname+'/game.html');console.log('dur',await p.evaluate(()=>window.ready));
let list=ts.map(Number).map((t,i)=>[i,t]);if(ts[0]=='all'){const k=+ts[1],n=+ts[2];list=[];for(let i=k;i<Math.round(+ts[3]*30);i+=n)list.push([i,i/30])}
const s=Date.now();for(const[i,t]of list){const d=await p.evaluate(t=>window.frame(t),t);fs.writeFileSync(`${out}/${String(i).padStart(4,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'))}
console.log('ms/frame',(Date.now()-s)/list.length);await b.close()})()
