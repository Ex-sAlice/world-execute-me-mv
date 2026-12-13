/* Bit fields and ink fields use the same coordinates. A sampled point can
   travel before becoming its original letter, colour, or bit of a portrait. */
const samples=new Map();
function dotsOf(id,n=171){
 const label=id+':'+n;
 if(samples.has(label))return samples.get(label);
 const a=plates.get(id),w=n,h=round(n*a.h/a.w),c=surface(w,h,{willReadFrequently:true});
 c.imageSmoothingQuality='high';c.drawImage(a.cut,0,0,w,h);
 const im=c.getImageData(0,0,w,h).data;
 let pts=[];
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const k=j*w+i,p=k*4,al=im[p+3]/255;
    if(al<.1)continue;
    const u=i/w,v=j/h;
    const z=cap((1-(im[p]*.55+im[p+1]*.4+im[p+2]*.05)/255)*1.13);
    pts.push({u,v,k,x:i,y:j,b:z,al,coin:hash(k+267),alt:hash(k+21),d:hash(k+1623)})
 }
 const group={w,h,pts};
 samples.set(label,group);
 return group
}
function halftone(id,x,y,w,opt={}){
 const {n=136,amt=1,color=blue,light=pale,offset=0,mist=0,shine=0,reveal=1,survive=0,rotate=0,soft=0,beat=0}=opt;
 const grid=dotsOf(id,n),h=grid.h*w/n,size=w/n;
 const fills=[new Path2D(),new Path2D(),new Path2D()];
 push(x,y,rotate);
 for(const p of grid.pts){
    let {u,v,b,coin,k,al,alt,d}=p;
    let f=cap(b*1.9+.057*shine);
    if(coin<survive||reveal*1.27<u*.88+.39*alt||f<.008)continue;
    let dx=x+(u-.5)*w,dy=y+(v-.5)*h;
    let point=[dx-x,dy-y,f];
    if(opt.move)point=opt.move(point,p,w,h);
    if(!point||point[2]<=.018)continue;
    let [a,b0,l]=point;
    const c=l*al;
    const g=cap(floor(c*3.4),0,2),path=fills[g];
    const q=(.09+.52*sqrt(c))*(1+beat*alt)*size*amt;
    if(soft){path.moveTo(a+q,b0);path.arc(a,b0,q,0,U)}
    else path.rect(a-q,b0-q,q*2,q*2)
 }
 pen(fills[0],light);pen(fills[1],tone(color,light,.39));pen(fills[2],color);pop()
}
function bits(id,x,y,w,o={}){
 const grid=dotsOf(id,o.n||104),h=w*grid.h/grid.w,sz=w/grid.w;
 const a=new Path2D(),b=new Path2D(),c=new Path2D();
 push(x-w*.5,y-h*.5);
 for(let p of grid.pts){
    const {u,v,k,al,alt,coin,d}=p;
    let weight=cap(p.b*1.82+.036);
    if(alt<o.skip||weight<.046)continue;
    const load=(o.reveal??1)*1.25-.29*coin-u*.91;
    if(load<=-.2)continue;
    const g=s(-.2,.12,load),l=(1-g)+.14*(o.melt||0);
    let a0=u*w+l*(coin-.51)*w*.46;
    let b0=v*h+l*(d-.5)*h*.86+sin(u*29+T*7.1)*(o.sway||0);
    const h0=sz*.82*(.38+.64*weight),w0=sz*.569;
    const m=weight>.41?b:a;
    const one=fract(T*.98*coin+alt*14)<.5;
    if(one)m.rect(a0,b0,.18*sz,h0);
    else m.rect(a0-w0*.5,b0,w0,h0);
    if(!one)c.rect(a0-w0*.22,b0+.21*h0,w0*.44,.58*h0)
 }
 pen(a,o.faint||pale);pen(b,o.f||blue);pen(c,o.bg||stock);pop()
}
function haze(x,y,r,c=white,n=130,t=T*.04,f=1,q=0){
 const pp=new Path2D();
 for(let j=0;j<n;j++){
    const a=U*hash(j+407),u=fract(hash(j+120)+t*(.45+hash(j)*.73)),v=r*(u+q);
    const [a0,b0]=polar(x,y,v,a+.24*sin(t*.86+hash(j+16)*6)*u);
    const d=f*(1+hash(j+203)*3)*(.09+sin(PI*u));
    if(j%13===2){spark(a0,b0,3.3*d,c,a);continue}
    pp.moveTo(a0+d,b0);pp.arc(a0,b0,d,0,U)
 }
 pen(pp,c)
}
function sprayCircle(x,y,r,p,ink=flush,n=36,seed=15,width=1){
 if(p<=0||p>=1)return;
 const a=new Path2D(),d=new Path2D();
 const e=qout(0,1,p,2.8);
 for(let j=0;j<n;j++){
   let t=(j+hash(seed+j)*.79)/n*U;
   const l=r*(.59+.58*hash(seed+j+50))*(.1+.9*e);
   const w=r*(.106+.19*hash(353+j))*sin(PI*p)**1.21;
   const f=polar(x,y,l,t);
   if(j%3===0){
     const k=width*(2+hash(186+j)*8)*(1-p);d.moveTo(f[0]+k,f[1]);d.arc(f[0],f[1],k,0,U)
   }else{a.moveTo(...f);a.lineTo(...polar(x,y,l+w,t))}
 }
 L(a,ink,width*(1-p)*3.48);pen(d,ink)
}
function drawMarkPath(x,y,r,turn,a=0){
 const g=visitor;
 const d=g.move(cap(turn));
 return [x+(d[0]*cos(a)-d[1]*sin(a))*r,y+(d[0]*sin(a)+d[1]*cos(a))*r]
}
function redPoint(x,y,r,o={}){
 const {color=flush,sparkle=0,power=0,halo=0,angle=T,inner=0,draw=0}=o;
 if(r<.1)return;
 if(halo>0){
   for(let j=0;j<3;j++){
     const q=fract(T*.91+j/3);
     ring(x,y,r*(1+q*3),alpha(color,.75*halo*(1-q)),1.4)
   }
 }
 if(power)glow(x,y,r*4,color,power);
 disc(x,y,r,color);
 if(inner)disc(x,y,r*inner,white);
 if(draw)markStroke(x,y,r*.653,white,max(3,r*.073),{part:draw,dot:.36});
 if(sparkle)spark(x,y,sparkle*r,white,angle,1.36)
}
function tiltGrid(x,y,r,dy,n,p,col,wd=1.42,a=0,show=1){
 const d=new Path2D();
 const loop=H+dy*2;
 for(let j=-n;j<=n;j++){
   const f=j*r/n;
   d.moveTo(f*(1-p),-dy);d.lineTo(f*(1+p),dy)
 }
 for(let j=0;j<=n;j++){
   const k=fract(j/n+show*.05),t=mix(k,k**1.73,cap(p));
   const fy=-dy+2*dy*t,w=r*(1-p+2*p*t);
   d.moveTo(-w,fy);d.lineTo(w,fy)
 }
 push(x,y,a);L(d,col,wd);pop()
}
function parallelBars(x,y,w,h,n,angle,col,mask){
 push(x,y,angle);
 const d=new Path2D();
 for(let j=0;j<n;j++){
   const v=j/n,u=mask?mask(v,j):.5;
   d.rect(v*w,0,w/n*u,h)
 }
 pen(d,col);pop()
}
function orbitals(x,y,r,k=0,color=flush,stroke=2,beat=A.beat){
 const a=T*.43+k;
 for(let j=0;j<3;j++){
   const v=j*PI/3+.16*cos(.55*T)+k;
   const r0=r*(1+.032*sin(a*3+j));
   const r1=r*(.35+.21*cos(a*2+j));
   wire(x,y,r0,r1,v,color,stroke);
   const t=orbitPoint(x,y,r0,r1,v,a*(1.9+.11*j)+j*U/3);
   disc(...t,r*(.024+.013*beat),color)
 }
}
function apert(x,y,r,fn){
 if(r<=.3)return;
 const d=new Path2D();d.arc(x,y,r,0,U);clip(d,fn)
}
function pulseText(ch,x,y,height,ink,outline){
 const r=compose(ch,'S',0,height,{}).width;
 fit('S',ch,x,y,r,height,ink,{stroke:outline,w:1.6})
}

