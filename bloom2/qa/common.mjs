import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {hash,target,cache} from '../build.mjs';
import {browser,delay} from '../../work/browser.mjs';
export {fs,path,assert,hash,cache,browser,delay,target};
fs.mkdirSync(cache,{recursive:true});
export const stamp=b=>(b+.5)*6/13;
export const beats=t=>t*13/6-.5;
export async function waitFor(b,query,timeout=9200){
 for(let t=Date.now();Date.now()-t<timeout;){
   if(b.errors.length)throw Error(b.errors.join('\n').slice(0,620));
   if(await b.evaluate(query))return true;
   await delay(39)
 }
 throw Error('Timeout '+query)
}
export async function still(b,name,scale=1){
 fs.mkdirSync(path.join(cache,'still'),{recursive:true});
 const bb=await b.evaluate('[innerWidth,innerHeight]');
 const opts={format:'jpeg',quality:97,clip:{x:0,y:0,width:bb[0],height:bb[1],scale}};
 const {data}=await b.send('Page.captureScreenshot',opts);
 fs.writeFileSync(path.join(cache,'still',name+'.jpg'),Buffer.from(data,'base64'))
}
export async function loadPage(b,measure=false,file=target){
 await b.send('Network.enable',{maxResourceBufferSize:4096,maxTotalBufferSize:4096});
 await b.send('Network.setBlockedURLs',{urls:['http://*','https://*']});
 if(measure){
    const source=String.raw`
window.filmData={times:[],bars:[],cur:0,filtered:[],longFrames:[],slowCalls:[],gc:[],procs:[],flags:[],lost:0,activity:[],network:[],bad:[],hasGL:false,playing:false};
(()=>{
 const s=filmData;
 const format=n=>Math.round(n*10)/10;
 if(PerformanceObserver.supportedEntryTypes.includes('long-animation-frame'))
 new PerformanceObserver(list=>{
   for(const e of list.getEntries())s.longFrames.push([format(e.startTime),format(e.duration),format(e.renderStart-e.startTime),format(e.scripts.reduce((n,f)=>n+f.duration,0))])
 }).observe({type:'long-animation-frame',buffered:true});
 const raf=window.requestAnimationFrame.bind(window);
 let then=0;
 window.requestAnimationFrame=function(cb){
   return raf(function(ts){
      const b=performance.now();
      if(s.playing&&b-then>38&&then>0)s.gc.push([format(b),format(b-then),format(ts),format((b-ts))]);
      const m=s.times.length;
      then=b;
      cb(ts);
      if(s.playing&&m!==s.times.length){
         const ms=performance.now()-b;
         if(ms>14)s.slowCalls.push([format(b),format(ms),format(s.times.at(-1)[1]*13/6-.5)]);
      }
   })
 };
 document.addEventListener('securitypolicyviolation',e=>s.bad.push(e.violatedDirective));
 document.addEventListener('webglcontextlost',()=>s.lost++,true);
 for(let n of ['play','pause','playing','ended','seeking','seeked','waiting','stalled','error','loadedmetadata']){
   document.addEventListener(n,e=>{
      if(e.target.id!=='audio')return;
      s.activity.push([n,Math.round(performance.now()),e.target.currentTime]);
      if(n==='playing')s.playing=true;
      if(n==='ended')s.playing=false
   },true)
 }
 const observe=(t,gl)=>{
   let a=document.getElementById('audio');
   if(!a)return;
   if(gl)s.hasGL=true;
   if(!s.playing||a.paused)return;
   s.times.push([Math.round(t*10)/10,Math.round(a.currentTime*1000)/1000]);
   if(s.times.length%300===0&&performance.memory)s.procs.push([format(a.currentTime),Math.round(performance.memory.usedJSHeapSize/1e6)]);
 };
 const original=WebGL2RenderingContext.prototype.drawArrays;
 WebGL2RenderingContext.prototype.drawArrays=function(...args){
   if(this.canvas.id==='painting')observe(performance.now(),true);
   return Reflect.apply(original,this,args)
 };
 const fallback=CanvasRenderingContext2D.prototype.setTransform;
 CanvasRenderingContext2D.prototype.setTransform=function(...args){
   if(this.canvas.id==='painting')observe(performance.now(),false);
   return Reflect.apply(fallback,this,args)
 };
 new PerformanceObserver(list=>{
    for(let entry of list.getEntries())if(/^https?:/i.test(entry.name))s.network.push(entry.name.slice(0,30))
 }).observe({type:'resource',buffered:true});
})();`;
    await b.send('Page.addScriptToEvaluateOnNewDocument',{source})
 }
 const t=Date.now();
 await b.load(file);
 await waitFor(b,'tip.hidden&&audio.readyState>=1&&document.getElementById("cmd-new")!==null');
 const quality=await b.evaluate('({gl:!!painting.getContext("webgl2"),width:painting.width,duration:audio.duration,autoplay:!audio.paused,nomedia:!document.querySelector("video")})');
 assert(!quality.autoplay);assert(quality.nomedia);
 assert(Math.abs(quality.duration-212.35)<.5);
 return {...quality,openMs:Date.now()-t}
}
export async function pen(b,pts,lag=0){
 const send=(type,x,y,buttons)=>b.send('Input.dispatchMouseEvent',{type,x,y,button:'left',buttons,clickCount:1});
 await send('mousePressed',...pts[0],1);
 for(let [x,y] of pts.slice(1)){
    await send('mouseMoved',x,y,1);
    if(lag)await delay(lag)
 }
 await send('mouseReleased',...pts.at(-1),0)
}
export const testPen=Array.from({length:96},(_,i)=>{
 const t=Math.PI*2*i/95;
 const x=147*Math.pow(Math.sin(t),3),y=-143*Math.cos(t)+49*Math.cos(2*t)+24*Math.cos(3*t)+9*Math.cos(4*t);
 return [Math.round(845+x*1.16),Math.round(367+y)]
});

