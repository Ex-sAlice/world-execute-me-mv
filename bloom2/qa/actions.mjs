// Open the delivery file on disk and exercise the actual controls.
import {browser,delay,loadPage,waitFor,assert,fs,path,target,cache,stamp,pen,testPen,hash,still} from './common.mjs';
const engine=process.argv[2]||'chrome',fallback=process.argv.includes('soft');
const name=engine+(fallback?'-soft':'');
const dir=path.resolve(cache,'received-'+name);
fs.mkdirSync(dir,{recursive:true});
const report={name,checks:[],file:hash(fs.readFileSync(target))};
const b=await browser(engine,{suffix:'-inbloom2-actions'+(fallback?'-soft':''),timeout:60000,flags:fallback?['--disable-webgl']:[]});
const check=(ok,s)=>{if(!ok)throw Error(s);report.checks.push(s)};
const send=(fn,params)=>b.send(fn,params);
const ev=s=>b.evaluate(s);
const test=async(s,msg)=>check(await ev(s),msg||s);
const watch=s=>waitFor(b,s);
const center=async id=>await ev('(()=>{const r=document.getElementById("'+id+'").getBoundingClientRect();return [Math.round(r.x+r.width*.5),Math.round(r.y+r.height*.5)]})()');
const ctrl=async id=>b.click(...await center(id));
const key=async s=>b.key('Key'+s.toUpperCase(),s,s.toUpperCase().charCodeAt(0));
const main=x=>pen(b,x);
const pauseKey=async()=>{await b.key('Space',' ',32);await delay(166)};
const note=t=>console.log(t);
let series=0;
async function fetchPrint(byKey=false){
 const destination=path.join(dir,'p'+(++series)+'-'+Date.now());
 fs.mkdirSync(destination,{recursive:true});
 await b.send('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:destination},false);
 if(byKey)await key('s');else await ctrl('cmd-keep');
 for(let i=0;i<80;i++){
   await delay(50);
   const file=fs.readdirSync(destination).find(n=>n.endsWith('.svg'));
   if(!file)continue;
   const buf=fs.readFileSync(path.join(destination,file));
   const svg=buf.toString('utf8');
   check(svg.startsWith('<?xml ')&&!/undefined|NaN|<image|<text|script|foreignObject|xlink:href|<style/.test(svg)&&svg.includes('</svg>')&&svg.includes('在场证明')&&/<linearGradient/.test(svg),'Path-only SVG '+buf.length);
   const tag=svg.match(/证明 · ([0-9A-Z]{8})/)[1];
   check(file.includes(tag),'SVG filename matches card ID');
   return {hash:hash(buf),file,tag}
 }
 throw Error('No download found')
}
try{
 report.browser=b.version;
 await b.viewport(1280,720);
 await b.send('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:dir},false);
 report.info=await loadPage(b,true);
 await delay(250);
 check(!!report.info.gl!==fallback,'Renderer selected');
 await test('audio.paused&&audio.currentTime===0&&!audio.autoplay','No autoplay');
 await test('document.querySelector("video")===null&&audio.currentSrc.startsWith("data:audio/mpeg;")','Embedded audio, no video');
 await test('painting.width===1280&&foil.width===1280','Initial resolution');
 await key('f');await delay(395);
 check(await ev('!!document.fullscreenElement'),'Enter fullscreen');
 await key('f');await delay(187);
 await test('!document.fullscreenElement','Exit fullscreen');
 await main(testPen);await watch('audio.currentTime>.39&&!audio.paused');
 await pauseKey();
 await test('audio.paused&&audio.currentTime>0&&transport.getAttribute("aria-hidden")==="false"','Pause by space');
 const before=await ev('audio.currentTime');
 await delay(201);
 check(before===await ev('audio.currentTime'),'Paused clock stands still');
 await b.key('ArrowRight','ArrowRight',39);await delay(165);
 check(Math.abs((await ev('audio.currentTime'))-5-before)<.056,'Seek by five seconds');
 await b.key('ArrowLeft','ArrowLeft',37);await delay(120);
 check(Math.abs((await ev('audio.currentTime'))-before)<.056,'Reverse by five seconds');
 await key('m');await test('audio.muted','Mute via keyboard');
 await ctrl('quiet');await test('!audio.muted','Unmute via button');
 await b.key('ArrowDown','ArrowDown',40);await test('audio.volume<1&&audio.volume>.88','Local volume');
 await b.key('ArrowUp','ArrowUp',38);
 await ctrl('seek');await delay(168);
 await test('Math.abs(audio.currentTime/audio.duration-.5)<.014','Seek with the visible slider');
 // Drag a real thumb through successive changes, then move by one second.
 const rail=await ev('(()=>{const b=seek.getBoundingClientRect();return [b.left,b.width,b.top+b.height/2]})()');
 await pen(b,[.5,.55,.60,.8,.69,.64,.42,.37].map(t=>[rail[0]+t*rail[1],rail[2]]),19);
 await delay(162);await watch('!audio.seeking');
 await test('audio.paused&&Math.abs(audio.currentTime/audio.duration-.37)<.012','Seek drag, both directions');
 const position=await ev('audio.currentTime');
 for(let type of ['keyDown','keyUp'])await send('Input.dispatchKeyEvent',{type,code:'ArrowLeft',key:'ArrowLeft',modifiers:8,windowsVirtualKeyCode:37});
 await delay(183);
 check(Math.abs((await ev('audio.currentTime'))+1-position)<.06,'Shift + one second');
 await b.key('Home','Home',36);await delay(120);
 await test('audio.currentTime<.01&&audio.paused&&edition.hidden&&!transport.hidden','Home to first frame');
 await key('k');await watch('audio.currentTime>.17&&!audio.paused');
 await key('k');await delay(151);
 await test('audio.paused','K toggles playback');
 await ctrl('pause');await watch('!audio.paused');
 await delay(131);
 await b.click(710,365);await delay(157);
 await test('audio.paused','Pause by canvas');
 await ctrl('home');await delay(184);
 await test('audio.paused&&audio.currentTime===0&&edition.hidden&&transport.hidden','Return to cover');
 await b.click(128,611);await watch('!audio.paused&&audio.currentTime>.1');
 await b.key('End','End',35);await watch('audio.currentTime>207');
 await ev('audio.currentTime=audio.duration-.41');await watch('!edition.hidden&&audio.ended');
 const one=await fetchPrint();
 await ctrl('cmd-again');await watch('!audio.paused&&audio.currentTime<1');
 await ev('audio.currentTime=audio.duration-.471');await watch('!edition.hidden&&audio.ended');
 const two=await fetchPrint(true);
 check(one.hash===two.hash,'Replayed gesture yields identical engraving');
 await ctrl('cmd-new');await delay(155);
 await test('audio.paused&&audio.currentTime===0&&edition.hidden','Start a fresh impression');
 await pen(b,testPen);await watch('!audio.paused&&audio.currentTime>.23');
 await ev('audio.currentTime=audio.duration-.53');await watch('!edition.hidden&&audio.ended');
 const three=await fetchPrint();
 check(three.hash!==two.hash&&one.tag!==three.tag,'Different gesture changes pixels and number');
 await ctrl('cmd-again');await watch('!audio.paused&&audio.currentTime<1');
 await ev('audio.currentTime=audio.duration-.47');await watch('!edition.hidden&&audio.ended');
 const four=await fetchPrint(true);
 check(four.hash===three.hash&&four.tag===three.tag,'Repeat of whole handwritten stroke preserves speed and pressure');
 report.prints=[one,two,three,four];
 note(report.prints.map(p=>p.tag));
 await ctrl('cmd-new');await delay(167);
 await b.key('Enter','Enter',13);await watch('audio.currentTime>.13&&!audio.paused');
 await key('r');await delay(171);
 await test('audio.paused&&audio.currentTime===0','Keyboard start and reset');
 await b.viewport(390,844,2);
 await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
 await delay(236);
 await still(b,name+'-portrait',.67);
 const box=await ev('(()=>{const p=sheet.getBoundingClientRect();return [p.x,p.y,p.width,p.height]})()');
 check(Math.abs(box[2]/box[3]-16/9)<.01&&Math.abs(box[2]-390)<1,'Portrait canvas is correctly letterboxed');
 const touch=async(type,x,y)=>send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:31,radiusX:4,radiusY:4,force:.6}]});
 await touch('touchStart',41,410);
 await touch('touchMove',129,431);
 await touch('touchMove',278,444);
 await touch('touchEnd');
 await watch('!audio.paused&&audio.currentTime>.14');
 await touch('touchStart',107,391);await touch('touchEnd');
 await delay(168);await test('audio.paused','Touch draw and pause');
 await b.viewport(844,390,2);await delay(241);
 await test('Math.abs(painting.width-1387)<17&&painting.width===foil.width','Landscape resize at 2x scale');
 await still(b,name+'-landscape',.63);
 await ev('audio.currentTime='+stamp(430.439));
 await watch('!audio.seeking');await delay(235);
 await still(b,name+'-garden',.7);
 await send('Emulation.setTouchEmulationEnabled',{enabled:false});
 await b.viewport(1280,720);await delay(261);
 if(!fallback){
   const ok=await ev('(()=>{const ctx=painting.getContext("webgl2");let ext=ctx.getExtension("WEBGL_lose_context");if(!ext)return false;ext.loseContext();return true})()');
   if(ok){
     await watch('!!painting.getContext("2d")');
     await ev('audio.currentTime='+stamp(128.647));await delay(226);
     await test('!!painting.getContext("2d")&&audio.paused','Context loss fails over to the software press');
   }
 }
 await test('!filmData.network.length&&!filmData.bad.length','Offline playback');
 check(!b.errors.length,'No uncaught exceptions');
 console.log(report.checks.length+' checks passed',b.version);
 fs.writeFileSync(path.join(cache,name+'-actions.json'),JSON.stringify(report,null,2))
}catch(e){
 console.log(report.checks.slice(-5),b.errors.map(x=>x.slice(0,260)));
 await still(b,'failed-'+name,.6).catch(()=>{});
 throw e
}finally{await b.close()}

