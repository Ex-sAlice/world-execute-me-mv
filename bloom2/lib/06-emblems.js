/* The period and the knot. */
const stock='#f5f5fb',aoi='#142ce6',midnight='#090c33',lapis='#0723c5',mist='#cbd6ff',nacre='#f5f4ea',flush='#ff2b38',magenta='#ff2775',orange='#ff5a13';
function loop6(n=6){
 return seq(n*48,t=>{
    const a=U*t,k=(1-n)*a;
    return [32*cos(a)+57.4*cos(k),32*sin(a)+57.4*sin(k)]
 })
}
const sixfold=loop6();
function seal(x,y,r,col,paper,a=0,core=flush,o={}){
 if(r<=.5)return;
 const {w=17,outline=3.46,n=6}=o,pts=n===6?sixfold:loop6(n);
 push(x,y,a,r*.01);
 const layer=(p,q=p)=>{
   if(paper)L(path(p,false),paper,w+outline*2);
   L(path(q,false),col,w)
 };
 layer(pts);C.lineCap='butt';
 if(paper)for(let j=0;j<n;j++){
    const k=48*j;layer(pts.slice(k+1,k+24),pts.slice(k,k+25))
 }
 if(core)disc(0,0,10.7,core);pop()
}
function seed(x,y,r,col=flush,n=0,bg=stock){
 disc(x,y,r,col);
 if(n===1){
    disc(x-r*.13,y-r*.19,r*.553,bg);
    disc(x-r*.07,y-r*.14,r*.54,col)
 }
 if(n===2)spark(x,y,r*.71,bg,.1+.32*T)
}
function wander(d=1){
 return [d*(finger.x-X)*finger.p/X,d*(finger.y-Y)*finger.p/Y]
}
function dash(points,inks,wd,len,gap,offset=0,close=false){
 push();
 C.setLineDash([len,gap]);C.lineDashOffset=offset;
 chain(points,inks,wd,close);
 pop()
}
function ellipsePts(x,y,r,h,ang,a=0,b=U,n=96){
 const [u,v]=[cos(ang),sin(ang)];
 return seq(n,t=>[x+u*r*cos(t)-v*h*sin(t),y+v*r*cos(t)+u*h*sin(t)],a,b)
}
function wire(x,y,r,h,ang,col,w,a=0,b=U){
 push(x,y,ang);
 C.beginPath();C.ellipse(0,0,max(0,r),max(0,h),0,a,b);
 C.strokeStyle=col;C.lineWidth=w;C.stroke();
 pop()
}
function deviate(z,t){
 const p=atC(z,t),q=atC(z,t+.0001);
 return [...p,atan2(q[1]-p[1],q[0]-p[0])]
}
function pierce(x,y,r,col,w,a=0){
 push(x,y,a,r*.01);
 L('M-100 0H100L27-45M100 0L27 45',col,w*100/r);pop()
}
function spun(x,y,r,h,a,n,w=1.7,c=aoi,phase=T){
 const b=ellipsePts(x,y,r,h,a);
 chain(b,c,w,true);
 for(let j=0;j<n;j++){
   const [u,v]=ellipsePts(x,y,r,h,a,phase+j*U/n,0,1)[0];
   disc(u,v,(1+j%2*.61)*w*2,c)
 }
}
function nib(x,y,r,col){
 push(x,y,0,r*.01);
 pen('M-62-97L95 0L-62 97Q-46 0-62-97Z',col);
 pop()
}
// Kinetic butterfly composed of rescaled impressions of the same two page halves.
function papillon(x,y,w,ang=-.3,ink=flush,lit=stock,lift=1,phase=0){
 if(w<1)return;
 const base=ink?printInk(24,ink,lit):plates.get(24).cut;
 const src=shrink(base,w);
 const n=src.width,h=src.height;
 const a=sin(T*7.5+.29*sin(T*4)+phase)*.93;
 push(x,y,ang,w/n);
 for(let side of [-1,1]){
   const k=cos(a*lift+.27*side),u=(.07+.93*k);
   push();C.transform(u,-sin(a)*side*.3*lift,0,1,0,0);
   C.drawImage(src,side===-1?0:n/2,0,n/2,h,side===-1?-n/2:-.1,-h*.45,n/2+.2,h);
   pop()
 }
 oval(0,0,n*.023,h*.125,ink||deep);pop()
}
function satellites(x,y,r,n,ink,w=1.3,start=0,phase=T){
 for(let j=0;j<n;j++){
   const a=U*j/n+start;
   const q=hash(j+328);
   if(j%4===1)disc(...polar(x,y,r,a),w*(.9+q*4),ink);
   else if(j%3===0)spark(...polar(x,y,r,a),w*(4+3*q+2*sin(2*phase+j)),ink,.23*a);
   else line(...polar(x,y,r-w*q*3,a),...polar(x,y,r+w*(q*7+2),a),ink,w)
 }
}
function orbitPoint(x,y,r,h,a,t){return [x+cos(a)*r*cos(t)-sin(a)*h*sin(t),y+sin(a)*r*cos(t)+cos(a)*h*sin(t)]}
function fanLines(x,y,r,col,a=0,span=U,n=200,w=1.5,start=.85,fn=t=>1){
 const d=new Path2D();
 for(let j=0;j<n;j++){
   const t=j/n,p=a+span*t;d.moveTo(...polar(x,y,r*start,p));d.lineTo(...polar(x,y,r*fn(t,j),p))
 }
 L(d,col,w)
}
function spray(x,y,r,n,color,seed=0,adv=0,detail=1){
 const d=new Path2D();
 for(let j=0;j<n;j++){
   const a=hash(j+seed)*U;
   const w=.88+hash(313+j)*detail,q=r*fract(hash(seed+31+j)+adv*(.38+hash(j+71)));
   const [u,v]=polar(x,y,q,a);
   d.rect(u,v,w,w)
 }
 pen(d,color)
}
function engrave(x,y,r,h,a,c,w=2,n=10,span=U,phase=0){
 const d=new Path2D();const u=cos(a),v=sin(a);
 for(let j=0;j<n;j++){
   const t=j/n*span+phase,d1=r*cos(t),d2=h*sin(t);
   d.moveTo(x+d1*u-d2*v,y+d2*u+d1*v);
   d.lineTo(x+d1*u+d2*v,y-d2*u+d1*v)
 }
 L(d,c,w)
}
function keyline(x,y,x2,y2,c=midnight,w=1.33){
 line(x,y,x2,y2,c,w);
 disc(x,y,w*2.8,c);disc(x2,y2,w*2.8,c)
}

