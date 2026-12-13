// Real-time end-to-end check. No playback rate change, scrubbing or external fetches.
import {browser,delay,loadPage,waitFor,assert,fs,path,hash,target,cache,beats,pen,testPen} from './common.mjs';
const engine=process.argv[2]||'chrome',width=+(process.argv[3]||1920);
const b=await browser(engine,{suffix:'-inbloom2-play'+(process.argv[5]?'-'+process.argv[5]:''),timeout:60000});
const id=engine+'-'+width+(process.argv[4]?'-'+process.argv[4]:'');
const file=path.join(cache,id+'-film.json');
const inputHash=hash(fs.readFileSync(target));
const data={hash:inputHash,browser:b.version};
try{
 await b.viewport(width,width*9/16);
 data.info=await loadPage(b,true);
 const posture=await b.evaluate('({css:window.innerWidth,display:devicePixelRatio,gpu:(()=>{const g=painting.getContext("webgl2");if(!g)return "fallback";const e=g.getExtension("WEBGL_debug_renderer_info");return e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):"WebGL2"})()})');
 console.log(id,data.info,posture);
 data.info.css=posture.css;data.info.hasGPU=!!data.info.gl;
 const start=Date.now();
 if(process.argv.includes('click'))await b.click(width*.052,width*.499);
 else await pen(b,testPen.map(([x,y])=>[x*width/1280,y*width/1280]));
 await waitFor(b,'audio.currentTime>.1');
 let previous=0;
 for(let j=0;j<260;j++){
    await delay(986);
    if(b.errors.length)throw Error(b.errors.join('\n').slice(0,460));
    const v=await b.evaluate('({t:audio.currentTime,c:filmData.times.length,end:audio.ended,cover:!edition.hidden})');
    if(j%20===0||v.end){
      console.log(v.t.toFixed(2),Math.round(beats(v.t))+' beats',v.c+' frames',(v.c/v.t).toFixed(1)+' fps');
      fs.writeFileSync(file+'.progress',JSON.stringify(v))
    }
    if(v.end){assert(v.cover);break}
    assert(v.t>previous);previous=v.t
 }
 const result=await b.evaluate('({...filmData,t:audio.currentTime,end:audio.ended,err:audio.error?.message,taint:performance.getEntriesByType("resource").filter(r=>/^https?:/i.test(r.name)).length})');
 fs.writeFileSync(file+'.runtime',JSON.stringify({longframes:result.longFrames,slow:result.slowCalls,raf:result.gc,heap_mb:result.procs}));
 const ms=Date.now()-start;
 const pts=result.times,intervals=[],drops=[];
 let jitter=0;
 for(let i=1;i<pts.length;i++){
    const [clock,t]=pts[i],delta=+(clock-pts[i-1][0]).toFixed(2);
    intervals.push(delta);
    if(delta>44)drops.push([Math.round(beats(t)*100)/100,delta]);
    jitter=Math.max(jitter,Math.abs((pts[i][1]-pts[0][1])*1000-clock+pts[0][0]))
 }
 const sample=intervals.slice().sort((a,b)=>a-b);
 const q=v=>sample[Math.min(sample.length-1,Math.floor(sample.length*v))];
 data.film={duration:result.t,ended:result.end,wallMs:ms,count:pts.length,hasGL:result.hasGL,drops:result.lost,bad:result.bad,network:result.network,evt:result.activity,
    avgFps:+(pts.length/pts.at(-1)[1]).toFixed(2),maxClockDeltaMs:Math.round(jitter),p50:q(.5),p95:q(.95),p99:q(.99),max:q(1),over44:drops.length,slow:drops.sort((a,b)=>b[1]-a[1]).slice(0,22),errors:b.errors};
 console.log(data.film);
 fs.writeFileSync(file,JSON.stringify(data,null,2));
 assert(result.end&&result.bad.length===0&&result.network.length===0&&!result.taint&&!b.errors.length&&result.lost===0&&!result.err);
 assert(pts.at(-1)[1]>result.t-.3&&pts[0][1]<.4)
}finally{await b.close()}

