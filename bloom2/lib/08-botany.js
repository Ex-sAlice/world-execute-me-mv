/* Not a random bouquet. The reed in each petal is the actual pressure line.
   Distances from its chord produce folds. Winding, repetition and the endpoints
   decide what the calyx can support. A tap supplies its own small circular reed. */
const varieties=new WeakMap();
function botany(id=visitor){
 if(varieties.has(id))return varieties.get(id);
 const {move,key,slope,lobes,orientation,bend}=id;
 const n=128,base=id.tap?.26:key(99);
 const reed=seq(n,t=>{
   let x=0,y=0;
   for(let j=-5;j<=5;j++){
      const [p,q]=move(t+j/137);
      const a=(6-abs(j))/36;
      x+=p*a;y+=q*a
   }
   return [x,y]
 });
 const stalk=t=>{
   const v=cap(t)*n,i=min(floor(v),n-1);return lerp(reed[i],reed[i+1],v-i)
 };
 const hit=(l,i,k)=>key(1507+l*173+i*17+k);
 const layers=[];
 let angle=orientation;
 for(let l=0;l<4;l++){
   const m=[lobes,lobes+1,lobes-1,lobes+2][l],petals=[];
   for(let j=0;j<m;j++){
     const a=angle+U*(j+.184*(hit(l,j,3)-.5))/m;
     petals.push({
       a,
       a1:hit(l,j,0)*.135,
       length:(1-.171*l)*(.924+.147*hit(l,j,7)),
       breadth:(.964+.102*hit(l,j,2))*[1,.98,.89,1.11][l],
       bias:hit(l,j,4)-.5,
       fraction:hit(l,j,8)*.19,
       phase:hit(l,j,14)*U
     })
   }
   layers.push(petals);
   angle+=PI/m+l*.309-.086*bend
 }
 const classic={reed,stalk,base,layers,slope,lobes,orientation,bend,key};
 varieties.set(id,classic);return classic
}
function petals(layer,opt={}){
 const {type=botany(),phase=T*.94,bloom=1,wind=.36,pump=.2,res=32,ribs=18,dance=.49,tart=.84}=opt;
 const pet=type.layers[layer],n=pet.length,step=U/n;
 const lean=type.bend*.6;
 let v0,clasp,fan,radius,pitch,breadth,azimuth,lift,warp,fray,bounce,delay,sgn,shade;
 return fabric(res,ribs,(u,v,j,i,h)=>{
   if(h===0){
      const g=pet[j],k=type.stalk(u*.8+g.fraction),ac=sin(PI*u);
      const b=cap(bloom+.054*wind*sin(phase+g.phase)-layer*(1-bloom)*.073+g.bias*.035*bloom);
      const curve=.68*lean+.33*type.base-.096;
      const z=phase*1.431+g.a*2.6-3*u;
      const w=sin(z)*wind;
      const l=g.length*(1+.041*w+.053*pump*ac);
      v0=ac;sgn=layer%2?1:-1;
      clasp=(.011+.989*max(0,sin(PI*(u**1.17)))**(.693+.17*g.bias))*(.7+.383*u)*g.breadth;
      const f=u*.5*PI;
      radius=(.059+(.35+.65*type.base)*.05+u*l*(.17+.84*b)+.065*k[0]*ac+.09*ac*(1-b))*(1-.156*(1-b)*sin(f));
      lift=layer*.074+(1-b)*sin(f)*l*.81+(.2-.06*b)*u+ac*(.22+.035*k[1]+g.bias*.091+.081*pump)+.094*(g.bias+.92*w)*u+.071*layer*sin(f)-.087;
      azimuth=g.a+u*(.45+curve+.111*w)+.086*k[0]*ac+.12*layer*sin(u*2.5+.13*g.phase)+.048*wind*cos(phase+g.a*2)+.084*ac*sgn;
      fan=step*(.44+.22*b)*clasp;
      pitch=.147+.027*k[1]+.08*g.bias+.02*w;
      warp=cos(5*u+.32*phase+g.phase)*.13*dance;
      breadth=(.71+g.bias*.26)*l;
      fray=.073*ac*tart;bounce=sin(g.phase-1+phase-6*u)*.039*wind;
      delay=.27*k[1]+.26*k[0]+.38*phase+g.phase;
      shade=-.25*(1-u)**1.35+.036*g.bias+.017*sin(g.phase+u*3)
   }
   const s=v*2-1,a=azimuth+fan*s;
   const z=lift+breadth*clasp*(s*(pitch+warp)+s*s*(.123+.035*cos(delay+1))+bounce)
      +fray*.241*cos(4*PI*s+delay)*s*s;
   const r=radius+fray*cos(3.1*PI*s+delay+u*2)*s*s+.014*sin(v0*3)*s;
   const f=shade-.078*(1-abs(s))+.056*u;
   return [r*cos(a),r*sin(a),z,f]
 },{reps:n})
}
function pistils(opt={}){
 const {type=botany(),phase=T,bloom=1,lines=32}=opt;
 const c=lines;
 return fabric(17,3,(u,v,l)=>{
    const [px,py]=type.stalk((l+.25)/lines);
    const a=l*2.399963+.3*px+type.orientation+.31*u*sin(2*l+.83*phase)+u*.19;
    const ext=.12+.16*type.key(88+l);
    const r=.041+ext*u*(1+.35*py)*bloom;
    const z=.18+(.42+.22*type.key(l+178))*u+.11*sin(u*PI)+px*.03;
    const width=(v-.5)*(.006+.018*gauss(u-.97,.11));
    return [r*cos(a)+width*sin(a),r*sin(a)-width*cos(a),z,-.23+.34*u]
 },{reps:c})
}
function flower(k={}){
 const {x=X,y=Y,z=470,rx=.12,ry=.26,rz=.12,f=5,bloom=1,palette=['blue','pearl','cyan','pearl'],phase=T*.63,
   quality=1,print=null,type=botany(),open=4,centre=true,ink=flush,pistilPal='lemon',engraved=0,pump=A.bass,through=0,paper=stock}=k;
 const look={x,y,z,rx,ry,rz,f};
 if(z<1)return;
 const leaf=loom?max(.43,quality):.3;
 volume(draw=>{
   for(let l=0;l<open;l++){
      const pal=palette[l%palette.length];
      const po={...k,phase,pump,type,bloom,res:ceil(35*leaf),ribs:ceil(19*leaf)};
      const g=petals(l,po);
      draw(g,{...look,pal,metal:.26+.094*l,threads:69-8*l,whitepoint:.048,depth:.116,duplex:.37,rainbow:pal==='pearl'?.134:.039,
        border:.004,etch:1.65,crossh:.12,cross:77,die:l===0?through:0, ...k.coat})
   }
   if(centre&&loom){
     draw(pistils({type,phase,bloom,lines:32}),{...look,pal:pistilPal,etch:0,metal:.74,border:0})
   }
 });
 if(centre){
   const proj=projection(look);
   if(loom)for(let j=0;j<32;j++){
     const [m,n]=type.stalk((j+.25)/32);
     const a=j*2.399963+.3*m+type.orientation+.31*sin(2*j+.83*phase)+.19;
     const r=.041+(.12+.16*type.key(88+j))*(1+.35*n)*bloom;
     const h=.60+.22*type.key(j+178)+m*.03;
     const [x0,y0,t,l]=proj(r*cos(a),r*sin(a),h);
     if(l<.37)continue;
     const f=.0067*z*t*(1.04+.7*type.key(443+j));
     disc(x0,y0,f,ink);disc(x0-f*.21,y0-f*.4,f*.31,paper);
     if(j%5===1)spark(x0,y0,f*(2+1.42*sin(j+phase*3)),paper,.2)
   }
   const [a,b,t]=proj(0,0,.72);
   if(engraved){
     const r=.167*z*t*engraved;
     disc(a,b,r,ink);ring(a,b,r*1.09,paper,1.75);
     markStroke(a,b,r*.71,paper,r*.071,{glint:1,dot:k.markDot})
   }
 }
}

