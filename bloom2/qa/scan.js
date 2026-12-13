(()=>{
 const invalid=[],unmatched=[],words={},chs={},tags=[],lyrics=[],stops=new Set([0,seconds-.0101]),times=new Set(),depths=new Map(),timing=[];
 const misses=new Set(),bad=[];
 const originalRun=run,originalSay=say,oldSayOn=sayOn,oldSub=sub;
 const filters=[.001,.099,.37,.589,.944];
 const oldCanvas=CanvasRenderingContext2D.prototype;
 function fail(key,d){if(!misses.has(key)){misses.add(key);invalid.push([Math.round(B*100)/100,key,d]);if(invalid.length>31)throw Error('Non finite draws '+JSON.stringify(invalid.slice(0,7)))}}
 for(let obj of [oldCanvas,Path2D.prototype]){
   for(let nm of ['save','restore','arc','arcTo','moveTo','lineTo','rect','roundRect','translate','scale','rotate','transform','setTransform','bezierCurveTo','quadraticCurveTo','ellipse','fillRect','strokeRect','drawImage','setLineDash']){
      const old=obj[nm];if(!old)continue;
      obj[nm]=function(...args){
        if((nm==='save'||nm==='restore')&&this===C){
           const v=(depths.get(this)||0)+(nm==='save'?1:-1);
           depths.set(this,v);
           if(v<0)fail(nm,'excessive restore')
        }else for(let a of args)if(typeof a==='number'&&!Number.isFinite(a))fail(nm,Error().stack.slice(0,350));
        return Reflect.apply(old,this,args)
      }
   }
 }
 run=function(face,text,space){
    for(let glyph of text)if(!facebank[face].g[glyph]&&!facebank.S.g[glyph]&&glyph!=='　')bad.push({glyph,face,b:B});
    return originalRun(face,text,space)
 };
 function stampSpoken(k,i,j){
   const row=verse(k);
   if(row){
      const rec=words[row.start]||(words[row.start]=new Set());
      for(const q of row.words.slice(i,j||undefined))rec.add(q.i)
   }
 }
 say=function(...args){stampSpoken(...args);return originalSay(...args)};
 sayOn=function(...args){stampSpoken(...args);return oldSayOn(...args)};
 sub=function(...args){chs[verse(args[0]).start]=true;return oldSub(...args)};
 for(let v of verses){
    for(const t of [v.from,v.until]){
       for(let dt of [-.000001,0,.000001])stops.add(timeAt(t+dt))
    }
    for(let vowel of v.vowels)stops.add(timeAt(vowel.on+.069))
 }
 for(let j=0;j<secondCount();j++)stops.add(j/5);
 function secondCount(){return Math.floor(seconds*5)}
 const grid=Array.from(stops).filter(t=>t>=0&&t<=seconds).sort((a,b)=>a-b);
 resizePress(720);
 const once=t=>{
    const start=performance.now();
    frame(t,0);
    const took=performance.now()-start;
    timing.push([B,took]);
    if(key===-1&&!((B>=32&&B<64)||(B>=288&&B<320)||(B>=416&&B<445.5)||B>=448))unmatched.push(B);
    for(const [ctx,d] of depths)if(d!==0)fail('save/restore',d);
    if(glass&&canvas.getContext('webgl2').isContextLost())fail('webgl','lost');
    if(loom&&loom.g.isContextLost())fail('loom','lost');
    return key
 };
 const main=(i,step)=>{
    for(let t of grid.slice(i,i+step))once(t);
    return [i,grid.length]
 };
 const finish=()=>{
    for(let v of verses){
       const seen=words[v.start]||new Set();
       const absent=v.words.filter(w=>!seen.has(w.i)).map(w=>w.i);
       if(absent.length||!chs[v.start])tags.push([v.start,absent,!!chs[v.start]]);
       if(!(v.from<v.until))throw Error('cue order '+v.start)
    }
    return {n:grid.length,rows:verses.length,attacks:syllables.length,invalid,unmatched,missing:bad.slice(0,3),manual:tags,
       caches:[library.size,clusters.size,scores.size,samples.size,separations.size,separationPixels],
       slow:timing.sort((a,b)=>b[1]-a[1]).slice(0,15).map(([t,z])=>[Math.round(t*100)/100,Math.round(z*10)/10])}
 };
 window.scanner={grid,main,finish};
 return grid.length
})()
