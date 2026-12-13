// Inside operate() on the private export page. Simulate pointer events at the
// native player surface; its down/track/up path produces the visitor and print.
const capture=()=>{
 const cfg=takeSettings;
 const send=(type,p)=>{
    const [x,y,t,pressure]=p,bb=stage.getBoundingClientRect();
    const evt=new PointerEvent(type,{isPrimary:true,pointerId:6,pointerType:'pen',buttons:type==='pointerup'?0:1,button:0,pressure,
       clientX:bb.left+x/W*bb.width,clientY:bb.top+y/H*bb.height,bubbles:true,cancelable:true});
    Object.defineProperty(evt,'timeStamp',{value:t});
    stage.dispatchEvent(evt)
 };
 function write(){
    const arr=cfg.marks;
    send('pointerdown',arr[0]);
    for(const p of arr.slice(1))send('pointermove',p);
    const record=raw.slice();
    send('pointerup',arr.at(-1));
    if(!visitor||visitor.tap||record.length<80||mode!=='film')throw Error('No pen input received.');
    return record
 }
 const ready=(async()=>{
   insist=()=>{};playOrWait=()=>{};
   openPress();startLoom();
   canvas.id='film'; // canvas name used by the existing local RGBA pipe
   if(!glass||!loom)throw Error('Full WebGL 2 renderer required');
   resizePress(cfg.width);foil.width=px;foil.height=px*9/16;
   await readPlates();
   if(plates.size!==17)throw Error('Incomplete assets');
   const gl=canvas.getContext('webgl2');if(gl.drawingBufferWidth!==px||gl.drawingBufferHeight!==px*9/16)throw Error('Unexpected drawing size');
   canStart=true;mode='intro';tip.hidden=true;
   on(stage,'pointerdown',down);on(stage,'pointermove',track);on(stage,'pointerup',e=>up(e));
   const samples=write();
   const endAt=samples.at(-1);
   if(visitor.tag!=='C97FA256'||samples.length!==266||visitor.lobes!==7)throw Error('Unexpected stroke or geometry');
   endButtons=()=>{};
   movie={settings:cfg,live:null,traceFoil(){
      raw=movie.live;penActive=true;trace();C.drawImage(foil,0,0,W,H)
   }};
   function dispatch(t,w,q){
      if(w!==px)throw Error('Unexpected change of resolution');
      const time=t-cfg.preFrames/cfg.fps;
      if(time<-.000001){
         const ms=t*1000+.00001;
         const end=samples.findIndex(p=>p[2]>ms);
         movie.live=end<0?samples:samples.slice(0,end);
         const [x,y]=movie.live.at(-1)||samples[0];
         finger={x,y,p:s(cfg.startFrame-12,cfg.startFrame+3,t*cfg.fps)};
         frame(t,1)
      }else{
         finger={x:endAt[0],y:endAt[1],p:1};frame(max(0,time),0)
      }
      if(gl.isContextLost()||loom.g.isContextLost()||loom.g.getError())throw Error('GL failure at '+t);
      if(q===-1)return true;
      const w2=typeof q==='number'&&q>1?q:w;
      let img=canvas;
      if(w2!==w){
         const tmp=surface(w2,w2*9/16);
         tmp.imageSmoothingQuality='high';tmp.drawImage(canvas,0,0,w2,w2*9/16);img=tmp.canvas
      }
      return img.toDataURL(q===0?'image/png':'image/jpeg',.966).split(',')[1]
   }
   window.magazine.frame=dispatch;
   window.magazine.print=()=>vectorEdition();
   window.magazine.records=()=>samples;
   return {tag:visitor.tag,lobes:visitor.lobes,bend:visitor.bend,signed:visitor.signed,len:visitor.len,strokes:samples.length,gl:!!glass,
     width:px,height:px*9/16,sourceSamples:9364655,seconds,lead:cfg.preFrames/cfg.fps,
     fps:cfg.fps,frames:cfg.preFrames+Math.round(seconds*cfg.fps)}
 })();
 window.magazine={ready:()=>ready}
};
capture();
