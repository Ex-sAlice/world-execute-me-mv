import {browser,delay,loadPage,waitFor,assert,fs,path,hash,target,cache,stamp,beats,pen,testPen} from './common.mjs';
let engine=process.argv[2]||'chrome';
let tag=process.argv[3]||'base';
const b=await browser(engine,{suffix:'-inbloom2-cold-'+tag,timeout:60000});
try{
 const info=await loadPage(b,true,process.argv[4]||target);
 console.log(info);
 await pen(b,testPen);
 await waitFor(b,'audio.currentTime>.23');
 const action=await b.evaluate('(async()=>{let p=performance.now();let record=[];for(let time of '+JSON.stringify([2.76,14.6,49.4,82.81,122.69,144.85,178.76,183.36,218.73,268.34,275.43,381.71,391.24,417,443.71].map(stamp))+'){let start=performance.now();audio.currentTime=time;await new Promise(resolve=>audio.addEventListener("seeked",resolve,{once:true}));let mark=filmData.times.length;await new Promise(r=>setTimeout(r,894));let part=filmData.times.slice(mark);let intervals=part.slice(1).map((v,i)=>[+(v[0]-part[i][0]).toFixed(1),+(v[1]*13/6-.5).toFixed(2)]);record.push([Math.round(time*13/6-.5),part.length,+intervals.reduce((a,v)=>Math.max(a,v[0]),0).toFixed(1),intervals.filter(v=>v[0]>43)])};audio.pause();return {record,long:filmData.longFrames,slow:filmData.slowCalls}})()');
 console.log(JSON.stringify(action));assert(!b.errors.length);
 fs.writeFileSync(path.join(cache,tag+'-cold.json'),JSON.stringify(action,null,2));
}finally{await b.close()}

