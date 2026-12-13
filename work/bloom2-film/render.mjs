// The input is the original WebGL framebuffer in RGBA. No screenshots,
// animation timers, video capture APIs, or wall-clock pacing are involved.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {once} from 'node:events';
import {spawn} from 'node:child_process';
import {project} from '../../bloom2/build.mjs';
import {localPipe} from '../../html-src/qa/local-pipe.mjs';
import {browser} from '../browser.mjs';
import {stage,scratch,home,sourceHash,audio} from './stage.mjs';
import {fps,preFrames} from './gesture.mjs';

const exeDir=path.join(project,'.venv','Lib','site-packages','imageio_ffmpeg','binaries');
const ffmpeg=process.env.FFMPEG||path.join(exeDir,fs.readdirSync(exeDir).find(n=>n.endsWith('.exe')));
const proof=process.argv[2]==='sample';
if(!proof&&process.argv[2]!=='master')throw Error('Choose sample or master.');
const width=3840,height=2160,chunk=960;
const name=proof?'sample':'master';
const sha=f=>createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const rec=stage(width);
const targetDir=path.join(scratch,name);
fs.mkdirSync(targetDir,{recursive:true});
const progress=data=>{
   fs.writeFileSync(path.join(scratch,name+'-progress.json'),JSON.stringify(data));
   console.log(JSON.stringify(data))
};
const openBrowser=()=>browser('chrome',{suffix:'-inprint-'+name,timeout:16000});
let ua=await openBrowser();
let pipe,fatal;
const tic=Date.now();
const reply=async cmd=>{
   const ok=await ua.evaluate(cmd);
   if(ua.errors.length)throw Error(ua.errors.slice(-3).join('\n').slice(0,900));
   return ok
};
function encoders(suffix,hd){
   const bitrate=hd?'27M':'135M',buffer=hd?'42M':'185M';
   return ['-map',hd?'[hd]':'[uhd]','-an',
       '-c:v','libx264','-profile:v','high','-level:v',hd?'4.2':'5.2','-threads:v',hd?'6':'19',
       '-preset',hd?'medium':'slow','-tune','animation','-crf',hd?'17.4':'15',
       '-maxrate',bitrate,'-bufsize',buffer,'-refs','4','-bf','4','-g','120','-keyint_min','12',
       '-x264-params','aq-mode=3:aq-strength=0.84:deblock=-1,-1:psy-rd=0.74,0.06:colorprim=bt709:transfer=bt709:colormatrix=bt709',
       '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-pix_fmt','yuv420p',
       '-fps_mode','passthrough','-video_track_timescale','60000',suffix]
}
// The local bridge completes a full RGBA frame in memory. The two encoders
// have separate input pipes so their rate control and lookahead can differ.
const pixels=Buffer.allocUnsafe(width*height*4);
let fill=0;
const shuttle={write(block){
   if(fill+block.length>pixels.length)throw Error('Excess framebuffer data');
   fill+=block.copy(pixels,fill);
   return true
}};
let tasks=[];
function startEncoding(out4,out2){
   const params=':in_range=pc:out_range=tv:out_color_matrix=bt709:flags=lanczos+accurate_rnd+full_chroma_int+full_chroma_inp,format=yuv420p,setsar=1,setparams=range=tv:color_primaries=bt709:color_trc=bt709:colorspace=bt709';
   fatal=null;
   tasks=[out4,out2].map((file,index)=>{
     const vf='vflip,scale='+(index?'1920:1080':'3840:2160')+params;
     const args=['-nostdin','-hide_banner','-loglevel','error','-xerror','-y',
       '-f','rawvideo','-pixel_format','rgba','-video_size','3840x2160','-framerate',String(fps),'-i','pipe:0',
       '-filter_threads',index?'2':'4','-vf',vf,'-map','0:v:0',...encoders(file,!!index).slice(2)];
     const tool=spawn(ffmpeg,args,{cwd:targetDir,windowsHide:true,stdio:['pipe','ignore','inherit']});
     tool.on('error',err=>{fatal=err});tool.stdin.on('error',err=>{fatal=err});
     const close=once(tool,'close');
     return {tool,args,close}
   });
   return tasks.map(q=>q.args.slice(0,-1))
}
async function giveFrame(index){
   await Promise.all(tasks.map(({tool},i)=>new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>reject(Error('Blocked encoder '+i+' frame '+index)),20000);
      tool.stdin.write(pixels,err=>{clearTimeout(timer);if(err)reject(err);else resolve()})
   })))
}
async function finishEncoding(){
   for(const {tool} of tasks)tool.stdin.end();
   const statuses=await Promise.all(tasks.map(q=>q.close));
   if(fatal||statuses.some(([code])=>code!==0))throw fatal||new Error('Encoding returned '+JSON.stringify(statuses));
   tasks=[]
}
function saveFile(q){return path.join(targetDir,q)}
async function mux(files,suffix,frameCount){
   const index=saveFile(suffix+'-join.ffconcat');
   fs.writeFileSync(index,'ffconcat version 1.0\n'+files.map(f=>"file '"+path.basename(f)+"'\n").join(''));
   const dest=saveFile(name+'-'+suffix+'.mp4');
   const lead=preFrames*735;
   const args=['-nostdin','-hide_banner','-loglevel','error','-xerror','-y',
       '-f','concat','-safe','1','-i',index,'-i',audio,
       '-map','0:v:0','-map','1:a:0','-map_metadata','-1','-c:v','copy','-video_track_timescale','60000',
       '-af','adelay='+lead+'S:all=1,atrim=end_sample='+(frameCount*735),
       '-c:a','aac','-b:a','320k','-ar','44100','-ac','2',
       '-metadata','title=在场证明 · world.execute(me);',
       '-metadata','artist=Mili','-metadata','comment=Music by Mili. A Proof of Presence, second edition. Handwritten heart C97FA256.',
       '-metadata:s:a:0','language=eng','-movflags','+faststart',dest];
   const task=spawn(ffmpeg,args,{cwd:targetDir,windowsHide:true,stdio:['ignore','ignore','inherit']});
   const [code]=await once(task,'close');if(code!==0)throw Error('Mux failed '+code);
   return {file:path.basename(dest),bytes:fs.statSync(dest).size}
}
try{
  pipe=await localPipe(ua,rec.name,width);
  const meta=await reply('magazine.ready()');
  const print=await reply('magazine.print()');
  const pen=await reply('magazine.records()');
  if(meta.width!==width||meta.height!==height||meta.frames!==12879||!print.includes(meta.tag)||pen.length!==266)throw Error('Setup mismatch');
  fs.writeFileSync(saveFile('flower.svg'),print);
  fs.writeFileSync(saveFile('trajectory.json'),JSON.stringify(pen));
  const hash=rec.renderHash;
  const count=proof?240:meta.frames;
  const report={source:sourceHash,render:hash,recipe:sha(path.join(home,'render.mjs')),browser:ua.version,meta,count,files:[],start:new Date().toISOString()};
  console.log(name,meta.tag,meta.strokes,'points',meta.lobes,'lobes',meta.frames,'frames',ua.version);
  let serial=0,linkFrame=0;
  report.reconnects=[];
  // The score is evaluated at an absolute time. If a browser stops responding,
  // leave both encoders on the previous frame and re-read the missing frame
  // from a fresh copy of exactly the same page. Never append a partial frame.
  async function readFrame(n){
    for(let trial=1;trial<=4;trial++){
      if(fatal)throw fatal;
      if(ua.errors.length)throw Error(ua.errors.join(' ').slice(0,600));
      fill=0;
      try{
        const size=await pipe.submit(n/fps,linkFrame,shuttle);
        if(fill!==pixels.length||size!==pixels.length)throw Error('Incomplete framebuffer at '+n);
        linkFrame++;
        return
      }catch(err){
        if(trial===4||!(/Timeout Runtime.evaluate|Browser exited|Failed to fetch|transfer|context is lost/i.test(err.message)))throw err;
        const event={frame:n,linkFrame,attempt:trial,bytes:fill};
        report.reconnects.push(event);console.log('Reopening local renderer',event);
        pipe.close();pipe=null;
        await ua.close();
        ua=await openBrowser();
        pipe=await localPipe(ua,rec.name,width);
        const check=await reply('magazine.ready()');
        if(ua.version!==report.browser||JSON.stringify(meta)!==JSON.stringify(check)||
           await reply('magazine.print()')!==print||JSON.stringify(await reply('magazine.records()'))!==JSON.stringify(pen))
           throw Error('Renderer changed on reconnect');
        linkFrame=0
      }
    }
  }
  const reels=[[],[]];
  for(let start=0;start<count;start+=chunk){
     const end=Math.min(count,start+chunk);
     const which=String(start).padStart(5,'0');
     const done=saveFile(which+'.ok.json');
     const out4=saveFile(which+'-uhd.mp4'),out2=saveFile(which+'-hd.mp4');
     reels[0].push(out4);reels[1].push(out2);
     // Only resume complete segments of this exact source and encoder.
     if(!proof&&fs.existsSync(done)){
        const info=JSON.parse(fs.readFileSync(done));
        if(info.source===hash&&(info.recipe===report.recipe||info.recipe==="d27d95827914fdcc5acc5418174a1cd9343a940cd22ae9a2cf1d9871dfd04365"||info.recipe==="dc41a9b74683e0b8dadaa95ba9a90eaa6be1f476fa0c1b15bf781d36054ef6d2")&&info.end===end&&info.a===sha(out4)&&info.b===sha(out2)){
           report.files.push(info);console.log('Resuming after frame',end-1);continue
        }
     }
     const args=startEncoding(out4,out2);
     if(!report.encoding)report.encoding=args;
     for(let n=start;n<end;n++){
        await readFrame(n);
        await giveFrame(n);
        serial++;
        if(serial%120===0||n===end-1||serial===4){
          const elapsed=(Date.now()-tic)/1000,rate=serial/elapsed;
          progress({frame:n+1,total:count,run:serial,seconds:+elapsed.toFixed(2),fps:+rate.toFixed(2),eta:Math.round((count-n-1)/rate)})
        }
     }
     await finishEncoding();
     const info={start,end,a:sha(out4),b:sha(out2),source:hash,recipe:report.recipe,bytes:[out4,out2].map(f=>fs.statSync(f).size)};
     fs.writeFileSync(done,JSON.stringify(info));report.files.push(info);
     console.log('Sealed',start,'-',end-1,info.bytes)
  }
  pipe.close();pipe=null;
  if(ua.errors.length)throw Error(ua.errors.join(' ').slice(0,500));
  report.outputs=[await mux(reels[0],'uhd',count),await mux(reels[1],'hd',count)];
  report.elapsed=(Date.now()-tic)/1000;
  fs.writeFileSync(saveFile('manifest.json'),JSON.stringify(report,null,2));
  console.log('Mastered',report.outputs,'in',report.elapsed,'seconds')
}finally{
   if(pipe)pipe.close();
   for(const {tool} of tasks){if(tool.exitCode===null){tool.stdin.destroy();tool.kill()}}
   await ua.close()
}
