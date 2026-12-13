// Plate cues and the red point's relationship to the new drawing.
// Observe the real score in the private drawing lab, including pickup notes.
import {cache,fs,path,browser,assert,testPen} from './common.mjs';
import {build} from '../build.mjs';
const lab=build(true),soft=process.argv.includes('soft');
const b=await browser('chrome',{suffix:'-inbloom2-pictures'+(soft?'-soft':''),timeout:60000,flags:soft?['--disable-webgl']:[]});
try{
 await b.load(lab);await b.evaluate('prepared');
 const io=src=>b.evaluate('inside.run('+JSON.stringify(src)+')');
 await io('resizePress(640);visitor=family('+JSON.stringify(testPen)+');true');
 const gpu=await io(String.raw`(()=>{
   const paint=stamp,point=smallWorld,outline=ring;
   let sheets,redDot,palms,hollow;
   stamp=function(id,x,y,width,o={}){
      if(globals.includes(id))sheets.add(id);
      if(id===13&&width>600){
         // In the source plate the clasp is at pixel (782,310).
         const rot=o.r||0,k=width/1536;
         const dx=(782-768)*k,dy=(310-512)*k;
         palms=[x+cos(rot)*dx-sin(rot)*dy,y+sin(rot)*dx+cos(rot)*dy]
      }
      return paint(...arguments)
   };
   const globals=[13,31,32,33,34,35,36,37];
   smallWorld=function(x,y){redDot=[x,y];return point(...arguments)};
   ring=function(x,y,r,h){
      if(palms&&h===red&&hypot(x-palms[0],y-palms[1])<.005)hollow=true;
      return outline(...arguments)
   };
   window.plateCues=arr=>arr.map(b=>{
      sheets=new Set();redDot=null;palms=null;hollow=false;
      frame(timeAt(b));
      const err=(glass&&canvas.getContext('webgl2').getError())||(loom&&loom.g.getError());
      return {b,used:[...sheets],err:!!err,water:!!FX.tide,hollow,
         distance:!palms||!redDot?null:Math.hypot(redDot[0]-palms[0],redDot[1]-palms[1])}
   });
   return !!glass
 })()`);
 assert.equal(gpu,!soft);
 const scenes=[[31,83.25,88.1],[37,123.28,128.04],[32,144.87,148.1],[33,179.25,184.04],[13,183.76,187.64],[34,219.19,224.02],[35,268.79,272.02],[36,391.72,396.03]];
 const delta=13/180; // one frame at 30 fps
 const report={gpu,frames:0,cues:[]};
 for(const [id,first,last] of scenes){
   const samples=[];
   for(let p=first;p<last;p+=delta)samples.push(+p.toFixed(6));
   const results=await io('plateCues('+JSON.stringify(samples)+')');
   const selected=results.filter(r=>r.used.includes(id));
   assert(results.every(r=>!r.err));
   assert(selected.length>=30,'Short appearance of plate '+id);
   const start=selected[0],end=selected.at(-1);
   assert.equal(results.indexOf(end)-results.indexOf(start)+1,selected.length);
   if(id===37)assert(results.every(r=>r.water===(gpu&&r.used.includes(37))));
   report.frames+=results.length;
   report.cues.push([id,selected.length,start.b,end.b])
 }
 const [title,approach,contact,custody,flight,empty]=await io('plateCues([54.97,184.51,187.19,274.01,276.8,382.27])');
 for(const frame of [title,approach,contact,custody,flight,empty])assert(frame.used.includes(13)&&!frame.err);
 assert(approach.distance>100&&contact.distance!==null&&contact.distance<.05);
 assert(custody.distance!==null&&custody.distance<.05&&flight.distance>150);
 assert(empty.distance===null&&empty.hollow);
 report.hands={approach:approach.distance,contact:contact.distance,custody:custody.distance,departure:flight.distance,hollow:empty.hollow};
 report.frames+=6;
 assert(!b.errors.length);
 console.log(report);
 fs.writeFileSync(path.join(cache,soft?'pictures-soft.json':'pictures.json'),JSON.stringify(report,null,2))
}finally{await b.close()}
