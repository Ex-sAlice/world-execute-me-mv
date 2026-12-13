// Check the browser decoder using the audio track of this file only.
// This reads no device input or system loopback. The test browser is muted.
import {browser,delay,loadPage,waitFor,assert,cache,path,fs,hash,target} from './common.mjs';
const engine=process.argv[2]||'chrome';
const b=await browser(engine,{suffix:'-inbloom2-audio',timeout:30000});
try{
 await b.viewport(1088,612);
 await loadPage(b);
 const probed=await b.evaluate('audio.volume===1&&!audio.muted&&audio.playbackRate===1&&typeof audio.captureStream==="function"');
 assert(probed);
 await b.click(160,440);
 await waitFor(b,'!audio.paused&&audio.currentTime>.14');
 const report=await b.evaluate(String.raw`
 (async()=>{
   const stream=audio.captureStream();
   const track=stream.getAudioTracks()[0];
   const ac=new AudioContext({sampleRate:44100});
   const sample=ac.createMediaStreamSource(stream);
   const sink=ac.createGain(), probe=ac.createAnalyser();
   sink.gain.value=0;
   sample.connect(probe);probe.fftSize=2048;probe.connect(sink);sink.connect(ac.destination);
   await ac.resume();
   const points=[];
   const a=new Float32Array(probe.fftSize);
   const next=t=>new Promise(r=>setTimeout(r,t));
   try{
     for(let t of [1.7,18,53,82,105.6,136,155.6,186,206,210.9]){
        audio.currentTime=t;
        await new Promise(r=>audio.addEventListener('seeked',r,{once:true}));
        await next(260);
        let energy=0, peak=0;
        for(let j=0;j<6;j++){
           probe.getFloatTimeDomainData(a);
           for(let x of a){energy+=x*x;peak=Math.max(peak,Math.abs(x))}
           await next(41);
        }
        let rms=Math.sqrt(energy/(a.length*6));
        points.push([t,+audio.currentTime.toFixed(3),+rms.toFixed(7),+peak.toFixed(7)]);
     }
     return {rate:ac.sampleRate,tracks:stream.getAudioTracks().length,active:track.readyState,points};
   }finally{
     sample.disconnect();probe.disconnect();sink.disconnect();track.stop();
     audio.pause();await ac.close()
   }
 })()`,true);
 report.file=hash(fs.readFileSync(target));report.browser=b.version;
 console.log(report);
 fs.writeFileSync(path.join(cache,engine+'-sound.json'),JSON.stringify(report,null,2));
 assert.equal(report.tracks,1);
 assert.equal(report.active,'live');
 assert(report.points.slice(0,-1).every(([t,p,rms,peak])=>p>t&&rms>.0001&&peak>.001));
 assert(report.points.at(-1)[2]<.0008);
 assert(!b.errors.length);
}finally{await b.close()}
