// Private diagnostic page only. Excluded from the single file.
openPress();startLoom();
window.prepared=readPlates().then(()=>true);
const samplePen=Array.from({length:213},(_,i)=>{
 const v=i/212;
 return [844+247*sin(7*v-1.2)+104*sin(21*v),567+182*cos(v*5.6)-74*sin(v*16),i*11]
});
visitor=family(samplePen);
window.inside={
 run(src){return eval(src)},
 snap(code,b,w,q,points){
   if(points!==undefined)visitor=family(points===1?samplePen:points);
   resizePress(w);
   const start=performance.now();
   frame(timeAt(b),code==='perform()'?0:code==='opening()'?1:code==='afterword()'?2:()=>eval(code));
   const ms=performance.now()-start;
   return {gl:!!glass,ms:round(ms*10)/10,bytes:q===-1?'':canvas.toDataURL(q?'image/jpeg':'image/png',q||1).split(',')[1]}
 }
}
