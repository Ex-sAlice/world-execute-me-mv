// Native playback of the actual local MP4 in isolated, muted browser profiles.
import {browser,delay} from '../browser.mjs';
import {sourceTV,smallTV,scratch} from './stage.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const options=new Set(process.argv.slice(2));
const sample=options.has('--sample');
const continuous=options.has('--continuous');
const length=sample?4:12879/60;
const engines=options.has('--chrome')?['chrome']:options.has('--edge')?['edge']:['chrome','edge'];
const formats=options.has('--hd')?['hd']:options.has('--uhd')?['uhd']:['uhd','hd'];
const mode=continuous?'continuous':'seek';
const report=[];
fs.mkdirSync(scratch,{recursive:true});
const logfile=path.join(scratch,(sample?'sample':'master')+'-play-'+mode+'.json');

for(const engine of engines)for(const format of formats){
 const file=sample?path.join(scratch,'sample','sample-'+format+'.mp4'):(format==='uhd'?sourceTV:smallTV);
 const b=await browser(engine,{suffix:'-inprint-play-'+mode,timeout:30000});
 try{
    await b.load(file);
    const run=b.evaluate;
    const preload=await run('window.film=document.querySelector("video");film.pause();film.muted=true;const initial=film.getVideoPlaybackQuality().totalVideoFrames;film.currentTime=0;initial');
    const state=()=>run('({position:film.currentTime,duration:film.duration,width:film.videoWidth,height:film.videoHeight,audio:film.webkitAudioDecodedByteCount||0,decoded:film.getVideoPlaybackQuality().totalVideoFrames,dropped:film.getVideoPlaybackQuality().droppedVideoFrames,ready:film.readyState,ended:film.ended,paused:film.paused,error:film.error?.message})');
    let meta=await state();
    for(let j=0;!meta.error&&(!meta.width||!meta.duration)&&j<160;j++){
       await delay(50);meta=await state()
    }
    console.log(b.version,format,meta.width,meta.height,meta.duration);
    assert(!meta.error);
    assert(Math.abs(meta.duration-length)<.018);
    assert.equal(meta.width,format==='uhd'?3840:1920);
    assert.equal(meta.height,format==='uhd'?2160:1080);
    const observations=[];
    if(!continuous){
       const targets=sample?[0,1.73,2.1,length-.56]:
         [0,1.72,2.03,15.67,42.57,55.94,60.64,88.61,104.84,127.40,159.68,184.54,209.46,length-.56];
       for(const t of targets){
          const before=await state();
          await run('(async()=>{film.currentTime='+t+';await film.play();return 1})()',true);
          await delay(790);
          let obs=await state();
          for(let j=0;!obs.error&&(!obs.ended&&t===targets.at(-1)||obs.position<t+.38)&&j<100;j++){
             await delay(50);obs=await state()
          }
          assert(!obs.error&&obs.position>t+.36&&obs.decoded>before.decoded&&obs.ready>=2,JSON.stringify(obs));
          observations.push({from:t,...obs});
          await run('film.pause()');
          assert((await state()).paused)
       }
    }else{
       await run('(async()=>{await film.play();return 1})()',true);
       const started=Date.now();
       for(let j=0;Date.now()-started<(length+35)*1000;j++){
          await delay(sample?500:5000);
          const obs=await state();
          assert(!obs.error);
          if(j>0)assert(obs.position>observations.at(-1).position);
          observations.push(obs);
          if(j%6===5)console.log(mode,b.version,format,obs.position.toFixed(2),obs.decoded,obs.dropped);
          if(obs.ended)break
       }
    }
    const end=observations.at(-1);
    assert(end.audio>0&&end.ended&&end.decoded>50);
    if(continuous){
       // Loading the browser's native movie page may decode the first few frames
       // before we can pause it. A seek to 0 re-decodes them for the actual run.
       console.log('Playback from zero, preload',preload,'total',end.decoded,'dropped',end.dropped);
       assert(end.decoded>=length*60-2&&end.decoded<=length*60+preload+16);
    }
    assert.equal(b.errors.length,0);
    report.push({engine:b.version,filename:path.basename(file),mode,preload,observations});
    console.log(mode,'natural end',end.position,'frames',end.decoded,'dropped',end.dropped);
    fs.writeFileSync(logfile,JSON.stringify(report,null,2)+'\n')
 }finally{await b.close()}
}
