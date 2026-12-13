// The optional offline folio uses the original PNGs. Check all eight in
// their own document with keyboard, pointer and touch, without a network.
import {browser,delay,still,assert,fs,path,cache} from './common.mjs';
import {home} from '../build.mjs';
const engine=process.argv[2]||'chrome';
const b=await browser(engine,{suffix:'-inbloom2-art',timeout:30000});
try{
 await b.send('Network.enable',{maxResourceBufferSize:4096,maxTotalBufferSize:4096});
 await b.send('Network.setBlockedURLs',{urls:['http://*','https://*']});
 await b.viewport(1536,864);await b.load(path.resolve(home,'原画册.html'));
 const q=src=>b.evaluate(src),screen=async(name,size=1)=>{if(process.argv.includes('capture'))await still(b,name,size)};
 const active=()=>q('document.querySelector(".index [aria-current=true] span").textContent');
 const loaded=await q('Promise.all(Array.from(document.images,async i=>{await i.decode();return [i.naturalWidth,i.naturalHeight]}))');
 assert.equal(loaded.length,8);assert(loaded.every(([w,h])=>w>=1200&&h>900));
 assert.equal(await active(),'相切');await screen('book-large',.72);
 const result=[];
 for(let j=0;j<8;j++){
   const a=await q('({name:document.getElementById("title").textContent,time:document.getElementById("title").dataset.time,link:document.getElementById("source").href===document.querySelector("img:not([hidden])").src,count:document.querySelectorAll("img:not([hidden])").length})');
   result.push(a);assert(a.link&&a.count===1);
   await b.key('ArrowRight','ArrowRight',39)
 }
 assert.equal(await active(),'相切');
 assert.equal(new Set(result.map(a=>a.name)).size,8);
 await b.key('ArrowLeft','ArrowLeft',37);assert.equal(await active(),'问我');
 await b.key('Home','Home',36);assert.equal(await active(),'相切');
 await b.key('Digit6','6',54);assert.equal(await active(),'回眸');
 await screen('book-night',.68);
 await b.click(788,364);assert(await q('document.body.classList.contains("study")'));
 await b.key('Escape','Escape',27);assert(!await q('document.body.classList.contains("study")'));
 await q('document.getElementById("prev").click();true');assert.equal(await active(),'捧星');
 await q('document.getElementById("next").click();true');assert.equal(await active(),'回眸');
 const widths=[[1366,768],[960,600],[844,390],[640,360],[430,890],[390,844],[375,667],[320,568],[768,1024],[1920,1080]];
 const layouts=[];
 for(const [x,y] of widths){
    await b.viewport(x,y);
    const r=await q('(()=>{const d=document.documentElement,a=document.getElementById("page").getBoundingClientRect(),n=document.querySelector("nav").getBoundingClientRect();return [d.scrollWidth-innerWidth,d.scrollHeight-innerHeight,Math.round(a.width),Math.round(a.height),Math.round(n.right)]})()');
    layouts.push([x,y,...r]);assert(r[0]<2&&r[1]<2&&r[2]>=260&&r[3]>165&&r[4]<=x);
    if(x===390||x===844||x===640)await screen('book-'+x)
 }
 await b.viewport(390,844);
 await b.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
 const touch=(type,x)=>b.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y:390,id:0}]:[]});
 await touch('touchStart',337);
 for(let i=0;i<11;i++)await touch('touchMove',323-i*23);
 await touch('touchEnd',0);await delay(180);
 const swiped=await active();assert.equal(swiped,'逞强');
 assert.deepEqual(b.errors,[]);
 const report={browser:b.version,result,loaded,layouts,swiped};
 fs.writeFileSync(path.join(cache,engine+'-book.json'),JSON.stringify(report,null,2));
 console.log(engine,loaded.length,'plates',layouts.length,'sizes. Swipe OK.')
}finally{await b.close()}
