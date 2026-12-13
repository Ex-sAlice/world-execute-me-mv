/* A single visible trace, in memory only. Resample by travelled distance, retaining
   the pressure and local hesitation. No identity, text, time stamp or storage is needed. */
let visitor=null;
function family(raw){
 const input=raw.length?raw:[[X,Y]];
 let knots=[],sum=0,loX=W,loY=H,hiX=0,hiY=0,r=0x811c9dc5;
 for(let j=0;j<input.length;j++){
   const [x,y,time=j*13,pressure=.5]=input[j];
   const a=knots.at(-1),distance=a?hypot(x-a.x,y-a.y):0;
   if(a&&distance<.68&&j!==input.length-1)continue;
   sum+=distance;
   const velocity=a?distance/max(time-a.t,4):0;
   knots.push({x,y,t:time,w:cap(.59+.52*pressure+.44/(1.9+velocity),.72,1.44),s:sum});
   loX=min(x,loX);loY=min(y,loY);hiX=max(x,hiX);hiY=max(y,hiY);
   r=Math.imul(r^round(x*4),16777619);r=Math.imul(r^round(y*4),16777619)
 }
 const tap=max(hiX-loX,hiY-loY)<15||sum<20,extent=max(8,(hiX-loX)*.5,(hiY-loY)*.5);
 const ox=(hiX+loX)*.5,oy=(hiY+loY)*.5;
 let j=0;
 const samples=seq(cap(ceil(sum/3),120,440),q=>{
   const z=q*sum;
   while(j<knots.length-2&&knots[j+1].s<z)j++;
   const a=knots[j],b=knots[j+1]||a,k=cap((z-a.s)/max(.001,b.s-a.s));
   return [(mix(a.x,b.x,k)-ox)/extent,(mix(a.y,b.y,k)-oy)/extent,mix(a.w,b.w,k)]
 });
 const pts=samples.map(([x,y,w],i)=>{
   const a=samples[i-1]||samples[i],b=samples[i+1]||samples[i];
   return [.71*x+.145*(a[0]+b[0]),.71*y+.145*(a[1]+b[1]),w]
 });
 const key=n=>hash(r+n*71027);
 const variety=tap?key(27):cap(sum/extent*.129-.2);
 const lobes=5+floor(4*key(7)),bend=key(8)*1.6-.8;
 const tag=(r>>>0).toString(16).toUpperCase().padStart(8,'0');
 const signed=[ox,oy,extent];
 const strand=tap?seq(128,k=>{let a=U*k-.52*PI;return [cos(a),sin(a),.95]}):pts;
 const move=(f)=>{
   const t=cap(f)*(strand.length-1),i=floor(t),a=strand[i],b=strand[i+1]||a;
   return [mix(a[0],b[0],t-i),mix(a[1],b[1],t-i)]
 };
 const r0=key(1);
 return {tap,pts,strand,move,signed,seed:r>>>0,key,tag,lobes,bend,variety,len:sum,orientation:r0*U,
   petalTone:key(46),inkTone:key(93),slope:atan2(pts.at(-1)[1]-pts[0][1],pts.at(-1)[0]-pts[0][0]),
   wide:(hiX-loX)/extent,high:(hiY-loY)/extent}
}
function markStroke(x,y,r,col,w=8,o={}){
 const id=o.id||visitor;
 const {part=1,tilt=0,glint=0,ghost=0}=o;
 if(part<=0||r<.4||w<=0)return;
 push(x,y,tilt);
 if(id.tap){
   const size=(o.dot||.121)*r;
   const a=size*spring(0,.59,part);
   if(r>93&&o.signal!==false){
     ring(0,0,a*1.91,alpha(col,.52),max(1,w*.19),id.orientation,id.orientation+U*part);
     ring(0,0,a*2.24,alpha(col,.39),max(.8,w*.09));
     if(o.spark)tickRing(0,0,a*2.43,24,col,1.51,w*.58,id.orientation)
   }
   disc(0,0,max(min(w,9),a),col);
   if(glint)spark(0,0,size*glint,white);
   pop();return
 }
 const last=(id.pts.length-1)*min(1,part);
 const pts=[];for(let j=0;j<=last;j++){let a=id.pts[j];pts.push([a[0]*r,a[1]*r])}
 const end=id.move(part);
 if(last%1>.001)pts.push([end[0]*r,end[1]*r]);
 if(pts.length<2){disc(pts[0][0],pts[0][1],w*.5,col);pop();return}
 if(ghost)glow(end[0]*r,end[1]*r,w*8,col,ghost);
 if(o.fast){chain(pts,col,w)}
 else{
   ribbon(pts,(q,i)=>w*.47*(id.pts[i]?.[2]||1)*(.67+.31*sin(PI*q)+.17*cos(q*34+id.orientation)),col);
   disc(...pts[0],.35*w,col);disc(...pts.at(-1),.34*w,col)
 }
 if(glint)spark(...pts.at(-1),w*glint,white);
 pop()
}
function traceAt(r,v){const d=visitor.move(fract(v));return [r*d[0],r*d[1]]}
function staff(x,y,r,a,col,n=6,k=1,w=2.2){
 for(let j=0;j<n;j++){
   let phi=a+j*U/n;
   let pts=seq(62,v=>{
     let [u,t]=visitor.move(v);
     const rad=r*(.74+.23*t+.106*sin(PI*v)*k);
     let z=phi+(.67*u+.43*(v-.5))*U/n;
     return polar(x,y,rad,z)
   });
   chain(pts,col,w)
 }
}
