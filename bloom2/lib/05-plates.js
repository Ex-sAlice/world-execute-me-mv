/* The cel illustrations are independent plates, with their original
   white stock. When printing over a colour, we leave the unprinted exterior
   open so other passages of the score can pass behind it. */
const plates=new Map();
function surface(w,h,opt={}){
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;
 return cv.getContext('2d',opt)
}
function exposed(c,i){
 const j=4*i;
 return c[j]>=246&&c[j+1]>=246&&c[j+2]>=247&&abs(c[j]-c[j+2])<8&&abs(c[j+1]-c[j+2])<8
}
function stencil(pic,id){
 const w=pic.width,h=pic.height;
 const ctx=surface(w,h,{willReadFrequently:true});ctx.drawImage(pic,0,0);
 const pix=ctx.getImageData(0,0,w,h),c=pix.data,N=w*h;
 const q=new Int32Array(N),seen=new Uint8Array(N);
 let a=0,z=0;
 const start=(x,y)=>{
    const i=round(x*w)+round(y*h)*w;if(!seen[i]&&exposed(c,i)){seen[i]=1;q[z++]=i}
 };
 // Never excavate white hair or clothing at the cropped sides of a portrait.
 if(id>=31){
    for(let i=0;i<w;i+=6)start(i/w,0);
    if(id===31)for(let y=0;y<h;y+=8)start(0,y/h);
    // Pockets of sky between the night portrait's isolated locks.
    if(id===34){
       for(const uv of [[.8884,.4593],[.9585,.5917],[.9179,.6236],[.3278,.5136],[.8477,.2018],[.2129,.4171],[.2456,.3054],[.7624,.1029],[.9753,.5486],[.2424,.3812],[.2775,.4681],[.7791,.4107]])start(...uv)
    }
 }else{
    for(let j=0;j<h;j+=10){start(0,j/h);if(id!==11)start((w-1)/w,j/h)}
    for(let i=0;i<w;i+=10){start(i/w,0);if(id!==11)start(i/w,(h-1)/h)}
 }
 if(id===11){
   for(const p of [[.83,.44],[.82,.306],[.91,.751],[.982,.687],[.941,.576],[.94,.271],[.8,.66],[.22,.064],[.73,.301]])start(...p)
 }
 if(id===14){start(.19,.55);start(.24,.774)}
 // New icon 13 has a continuous hem and no isolated holes in the drapery.
 function add(i){
   if(!seen[i]&&exposed(c,i)){seen[i]=1;q[z++]=i}
 }
 while(a<z){
   const i=q[a++],x=i%w;
   if(x>0)add(i-1);if(x+1<w)add(i+1);if(i>=w)add(i-w);if(i+w<N)add(i+w)
 }
 for(let i=0;i<z;i++)c[4*q[i]+3]=0;
 // Secondary coverage for the small rim of multi-sampled pixels.
 for(let i=0;i<N;i++){
   if(seen[i])continue;
   if(!(seen[i-1]||seen[i+1]||seen[i-w]||seen[i+w]))continue;
   const j=i*4;
   const ink=Math.min(c[j],c[j+1],c[j+2]);
   const k=cap((252-ink)/136,.17,1);
   if(k<1){
      c[j]=255+(c[j]-255)/k;c[j+1]=255+(c[j+1]-255)/k;c[j+2]=255+(c[j+2]-255)/k;c[j+3]=k*255
   }
 }
 ctx.putImageData(pix,0,0);
 return ctx.canvas
}
async function readPlates(){
 await Promise.all(Object.entries(pigments).map(async ([key,b64])=>{
    const pic=new Image();pic.src='data:image/png;base64,'+b64;
    await pic.decode();const id=Number(key);
    const cut=[11,13,14,16,31,33,34,36].includes(id)?stencil(pic,id):pic;
    plates.set(id,{pic,cut,w:pic.width,h:pic.height});
    if(id===16){
       for(let j=0;j<4;j++){
          const w=round(pic.width/2),h=round(pic.height/2);
          const sm=surface(w,h);
          sm.drawImage(cut,-w*(j%2),-h*floor(j/2));
          plates.set(21+j,{pic:sm.canvas,cut:sm.canvas,w,h})
       }
    }
 }))
}
const separations=new Map();
let separationPixels=0;
const impressionLimit=32e6;
function printInk(id,ink,paper=null){
 const key=id+'|'+ink+'|'+paper;
 if(separations.has(key)){
    const canvas=separations.get(key);separations.delete(key);separations.set(key,canvas);
    return canvas
 }
 const {cut,w,h}=plates.get(id);
 const ctx=surface(w,h,{willReadFrequently:!!paper});
 ctx.drawImage(cut,0,0);
 if(paper){
   const pix=ctx.getImageData(0,0,w,h),c=pix.data;
   const a=parseInt(ink.slice(1),16),b=parseInt(paper.slice(1),16);
   for(let j=0;j<c.length;j+=4){
     const u=cap((c[j]*.52+c[j+1]*.42+c[j+2]*.06-22)/230);
     c[j]=mix(a>>16,b>>16,u);c[j+1]=mix(a>>8&255,b>>8&255,u);c[j+2]=mix(a&255,b&255,u)
   }
   ctx.putImageData(pix,0,0)
 }else{
   ctx.globalCompositeOperation='source-in';
   ctx.fillStyle=ink;ctx.fillRect(0,0,w,h)
 }
 // Fixed spot colours only. Continuous colour changes are applied optically.
 separationPixels+=w*h;
 while(separationPixels>impressionLimit&&separations.size){
    const oldest=separations.keys().next().value;
    const old=separations.get(oldest);
    separationPixels-=old.width*old.height;
    separations.delete(oldest)
 }
 separations.set(key,ctx.canvas);
 return ctx.canvas
}
function stamp(id,x,y,w,opt={}){
 const d=plates.get(id);
 if(!d||w<=.04)return;
 const src=opt.ink?printInk(id,opt.ink,opt.paper):opt.flat?d.pic:d.cut;
 const k=w/d.w,anchor=opt.a||[.5,.5];
 push(x,y,opt.r||0,opt.rev?-k:k,k);
 move(-anchor[0]*d.w,-anchor[1]*d.h);
 if(opt.filter)C.globalCompositeOperation=opt.filter;
 if(opt.under){
    const [u,v,h]=opt.under;
    C.drawImage(printInk(id,h),u/k,v/k)
 }
 if(opt.clip)opt.clip(d.w,d.h);
 C.drawImage(shrink(src,w),0,0,d.w,d.h);
 pop()
}
function bloomImage(id,x,y,w,opt={}){
 if(w<1)return;
 const icon=plates.get(id),q=w/icon.w;
 push(x,y,opt.r||0,q);
 move(-icon.w*.5,-icon.h*.5);
 const offset=opt.dist||6;
 const n=opt.slices||28;
 const rng=opt.seed??15;
 for(let j=0;j<n;j++){
    const y0=icon.h*j/n,h=icon.h/n+1/q;
    const x0=noise(T*13,17*j+rng)*offset*4;
    C.drawImage(icon.cut,0,y0,icon.w,h,x0,y0,icon.w,h)
 }
 pop()
}

const reductions=new WeakMap();
// Downsampling is done in octaves before fine detail is rotated into the frame.
function shrink(src,w){
 let size=src.width,obj=src;
 while(w*scale*1.72<size&&size>=92){
    if(reductions.has(obj)){obj=reductions.get(obj)}
    else{
       const k=surface(ceil(size/2),ceil(obj.height/2));
       k.imageSmoothingEnabled=true;k.imageSmoothingQuality='high';
       k.drawImage(obj,0,0,k.canvas.width,k.canvas.height);
       reductions.set(obj,k.canvas);obj=k.canvas
    }
    size=obj.width
 }
 return obj
}
