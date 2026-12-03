// node render.js out.mp4 [fps]  — кадры из index.html -> mp4 с assets/audio/mix.wav
const {chromium}=require('playwright');const path=require('path');const {spawn}=require('child_process');
(async()=>{
 const out=process.argv[2], fps=+(process.argv[3]||30);
 const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
 pg.on('pageerror',e=>console.log('ERR',e.message));
 await pg.goto('file://'+path.resolve(__dirname,'../index.html'));await pg.waitForFunction('window.ready');
 const dur=await pg.evaluate('TIMING.dur');const N=Math.round(dur*fps);
 const ff=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-',
  '-i',path.resolve(__dirname,'../assets/audio/mix.wav'),'-map','0:v','-map','1:a',
  '-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-profile:v','high','-r',String(fps),
  '-c:a','aac','-b:a','192k','-movflags','+faststart','-t',String(dur),out],{stdio:['pipe','inherit','inherit']});
 for(let i=0;i<N;i++){
  await pg.evaluate(`seek(${(i/fps).toFixed(4)})`);
  const buf=await pg.screenshot({type:'jpeg',quality:95});
  if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
  if(i%150===0)console.log('frame',i,'/',N);
 }
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',out);
})();
