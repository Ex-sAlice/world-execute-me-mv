/* 15 • A drop survives the last shutter. In the reflection a spring moves
   across an engraved water plane. All ripples have a position and an age. */
function pearlDrop(x,y,r,p,pressure,glint=1){
 if(r<1)return;
 const elongate=1+p*.41;
 push(x,y,0,r*.01,elongate*r*.01);
 const paper=linear(-62,-96,46,86,midnight,'#525bd4','#b5ccfe','#5565eb',blue,midnight);
 disc(0,0,100,paper,ice,2.4);
 const glass=radial(-16,8,92,'#e1ddff','#c1c6fb','#838bf4',alpha(blue,.17));
 disc(0,-5,96,glass);
 push();C.beginPath();C.arc(0,0,99,0,U);C.clip();
 for(let j=0;j<9;j++){
    const y=j*7;
    const v=[-109,y+53,-54,y+81,38,y+27+22*sin(T*3+j*.13),101,y+31];
    lineC(v,j%3?ice:stock,j%3?.84:2.41)
 }
 disc(-57,-64,27,alpha(white,.14));
 oval(-63,-51,12,21,white,null,1,.51);
 oval(-39,-66,5.3,6,white);
 ring(0,0,91,white,3.71,-.32,.72);
 ring(0,0,85,white,1.8,.75,1.56);
 pop();
 if(pressure>0)markStroke(0,1,52,night,7.41,{part:pressure,dot:.41,glint:glint});
 spark(61,57,28*glint,white,.386,1.61);
 pop()
}
function firstDrop(){
 const t=B-416;
 const k=qout(-.107,2.63,t),float=s(1.84,2.92,t);
 const x=X+14*(1-k);
 const y=mix(478,502,k);
 const w=mix(2211,6816,k);
 const tx=x-.093*w*k,ty=y-.348*w*.5628*k;
 const close=s(.98,2.733,t);
 const irisX=tx+.093*w,irisY=ty+.348*w*.5628;
 const r=119+21*A.low;
 ground(black,night,black);
 const size=mix(1443,123,close);
 starChart(X,Y,1176,633,ice,0,194,T);
 apert(irisX,irisY,size,()=>{
    ground(stock);
    irisPlate(w,tx,ty)
 });
 if(!float){
   disc(tx,ty,116*(1-k),midnight);
   seal(tx,ty,91*(1-k),stock,midnight,.073*t,flush)
 }
 fade(float,()=>pearlDrop(irisX,irisY,r,0,s(1.977,3.44,t),1+.51*A.beat));
 for(let i=0;i<4;i++){
    const rr=size+31+71*i+(53+41*sin(t))*i;
    const a=t*(i%2?.863:-.681)+i*1.374;
    const col=i%2?ice:stock;
    ring(irisX,irisY,rr,col,1.76,a,a+3.194);
    disc(...polar(irisX,irisY,rr,a),i===0?13:6,i===0?red:col)
 }
 const crack=qout(2.12,3.42,t);
 tickRing(irisX,irisY,size*1.133,186,ice,2.26,10,.29*t,crack);
 if(t>1.6)fade(s(1.622,2.623,t),()=>{
    const n=16;
    for(let i=0;i<n;i++){
       const angle=i*U/n+.026*t;
       const r0=size*(1.19+hash(i)*2);
       const a=polar(irisX,irisY,r0,angle),b=polar(irisX,irisY,r0+214,angle),c=polar(irisX,irisY,r0+1061,angle-.117);
       lineC([...a,...b,...c,...c],alpha(ice,.37),1.36);
       disc(...a,3.67,stock)
    }
 });
 FX.glow=.183;FX.etch=.43;FX.vignette=.25;FX.split=.361+.76*A.accent
}
function gravity(){
 const t=B-420,u=t/4;
 const plunge=1-qout(-.06,1.733,t),land=qin(2.67,4.01,t);
 const y=403+112*plunge+314*land+61*u;
 const x=X;
 ground(black,night,black);
 const speed=.018*t+.099*t*t;
 for(let j=0;j<93;j++){
    const d=hash(j+234),a=hash(j+1683),b=hash(j+321);
    const z=.4+.9*d;
    const h=(35+317*u)*z;
    const p=fract(a-speed*z);
    const x0=X+(b-.5)*2367;
    const y0=-347+p*1942;
    const angle=.007*noise(.91*t,j);
    const c=j%6?alpha(ice,.71):pink;
    line(x0,y0,x0+angle*h,y0-h,c,.81+1.94*d);
    if(j%7===0)spark(x0,y0,21*z,stock,.13,2.51)
 }
 const base=675+112*plunge,orbital=126+517*sin(PI*u);
 for(let j=0;j<10;j++){
    const q=fract(.31*t+.53*speed+.1*j);
    wire(x,1746*(1-q)-187,137+q*1094,106*q+29,.047*sin(q*6),alpha(ice,.314+.37*sin(q*PI)),1.45)
 }
 for(let d of [-1,1]){
    const path=seq(95,k=>[x+d*orbital*(.33+.74*cos(4.67*k-1.28*t)),1309*k-133]);
    chain(path,alpha(ice,.73),1.44)
 }
 glow(x,y,354,blue,.716);
 const l=81+317*u;
 brush([x,y-l*1.93,x-6,y-l*.67,x+7,y-126,x,y],ice,3.23,.89);
 const r=116-78*qout(0,3.289,t);
 pearlDrop(x,y,r,.21+.53*sin(PI*u),1,.73+A.attack);
 const lower=799+688*plunge;
 for(let i=0;i<7;i++){
    const z=lower+56*i*(.351+.56*u);
    wire(x,z,173+144*i,11+i*6,0,alpha(ice,.68-i*.083),1.79)
 }
 FX.glow=.23;FX.split=.87;FX.light=.126*land
}
function waterHeight(x,z,t){
 const r=hypot(x-.32*sin(.341*t),z+.13);
 const front=t*1.11;
 let w=0;
 for(let i=0;i<5;i++){
    const p=front-r-1.42*i;
    if(p>-.21&&p<2.21)w+=.316*exp(-p*1.833)*sin(p*6.31)*s(-.21,.076,p)
 }
 const k=.091*cos(x*3.1+z*2.83+1.93*t)*sin(1.8*x-.43*t+.25*z);
 return w+k
}
function latheLine(g,pts,color,w,opacity=1){
 const path=new Path2D();
 for(let i=0;i<pts.length;i++){
   const [x,y]=pts[i];
   if(i===0)path.moveTo(x,y);else path.lineTo(x,y)
 }
 L(path,color,w)
}
function waterLines({t,top=389,dist=737,center=X,base=4.41,swell=1,angle=0,fg=ice,accent=flush,brightness=1,front=1}){
 const at=(x,z,y=0)=>{
   const f=base/(base+z);
   return [center+x*298*f,top+(dist-top)*f+104*f*y+angle*x*f,f]
 };
 const drops=new Path2D(),glints=[];
 const ink=[new Path2D(),new Path2D(),new Path2D(),new Path2D()];
 for(let j=0;j<=72;j++){
   const u=1-j/72,z=-base*.53+32*u**2;
   if(z<-1.88)continue;
   const f=base/(base+z);
   const n=89;
   const data=ink[j%13===0?0:j%4===0?1:z<.1?2:3];
   for(let i=0;i<=n;i++){
      const x=(i/n-.5)*8.011/f;
      const y=waterHeight(x,z,t)*swell;
      const [X,Y]=at(x,z,y);
      if(i===0)data.moveTo(X,Y);else data.lineTo(X,Y);
      const k=j*n+i;
      if(hash(k)>.931&&y>.056){
         const r=.913+.482*f,A=1.4+r;
         drops.rect(X-r,Y,A*1.73,1.62*r);
         if(hash(822+k)>.936)glints.push([X,Y,12*f])
      }
   }
 }
 if(front){
   for(let i=-17;i<=17;i++){
      const x=i*.36;
      const data=ink[3];
      for(let j=0;j<=32;j++){
          const z=-base*.445+32*(j/32)**2;
          const y=waterHeight(x,z,t)*swell;
          const [X,Y]=at(x,z,y);
          if(!j)data.moveTo(X,Y);else data.lineTo(X,Y)
      }
   }
 }
 for(let i=3;i>=0;i--)L(ink[i],alpha(i===0?accent:fg,[.49,.74,.62,.38][i]*brightness),[2.61,1.76,1.31,1.22][i]);
 pen(drops,fg);
 for(const [x,y,r] of glints)spark(x,y,r,fg,.21);
 return at
}

function fountain(){
 const t=B-424,p=t/4;
 const k=qout(-.08,1.862,t);
 const enter=qout(-.04,.71,t);
 const x=X,y=789-114*k;
 const r=264+144*p;
 ground(black,night,'#232774',black);
 starChart(X,269,1181,333,ice,0,263,T*.112);
 const h=1+.043*A.low;
 const a=345-78*k;
 glow(X,y,862,'#2246f9',.88);
 const table=waterLines({t,top:a,dist:y,swell:3.11-1.26*p,fg:pale,accent:blue,angle:7*sin(t*.71)});
 const l=.64*p;
 for(let i=0;i<5;i++){
    const f=t-i*.81;
    if(f<0)continue;
    const speed=qout(0,4.1,f,1.56);
    const radius=1319*speed;
    const c=alpha(i%2?ice:white,cap(1.09-speed));
    const t0=sin(.56*t)*.036;
    wire(x,y,radius,radius*.178,t0,c,3.87);
    wire(x,y+6,radius*1.02,radius*.165,t0,c,1.51)
 }
 // The splash traces ballistic arcs. Each secondary bead has its own return time.
 const paths=[new Path2D(),new Path2D(),new Path2D()];
 for(let j=0;j<151;j++){
    const m=hash(127+j),v0=hash(427+j),f=hash(j+1926);
    const h=61+407*m;
    const v=1.732*sqrt(h);
    const g=458;
    const speed=sqrt(h*2*g);
    const dt=t-.027-.344*v0;
    const side=2*f-1;
    if(dt<0||dt>2*speed/g)continue;
    const z=1+.54*noise(.5,j*23),x0=x+side*dt*(116+221*v0);
    const y0=y-speed*dt+.5*g*dt**2+(z-1)*121*dt;
    const r=(.8+4.83*hash(871+j))*z;
    const idx=j%17===0?1:j%5?0:2;
    const q=paths[idx];
    q.moveTo(x0+r,y0);q.arc(x0,y0,r,0,U);
    if(j%7===1){
       const vx=side*(116+221*v0),vy=g*dt-speed;
       line(x0,y0,x0-vx*.121,y0-vy*.121,alpha(ice,.681),1.6)
    }
 }
 pen(paths[0],ice);pen(paths[1],flush);pen(paths[2],white);
 const bridge=qout(1.34,3.871,t);
 const cord=seq(71,vv=>[x+147*sin(vv*PI)*sin(vv*3.71+.091*t)*bridge,y-vv*bridge*366]);
 if(bridge>.001){
    ribbon(cord,f=>3.86+4.9*(1-f),ice);
    const [px,py]=cord.at(-1);
    const size=11+79*bridge;
    glow(px,py,3*size,red,.78);
    redPoint(px,py,size,{draw:bridge,sparkle:.27,power:.39,halo:.81});
    const z=1.2*p;
    ring(px,py,29+137*bridge,pink,1.94,t,t+U*bridge)
 }else{
    const r=21*qout(0,.22,t);
    redPoint(x,y,r,{halo:.83})
 }
 FX.glow=.269;FX.light=.183*gauss(t,.09);FX.split=.729+.48*A.accent;FX.etch=.416
}
function irisReed(x,y,r,stretch,turn,c,d,light,lobes,a,stage=1){
 const b=cap(stage);
 if(b<.002)return;
 const f=Math.min(1,2.1*b),z=qout(.369,1.11,b);
 const q=[x,y,x+r*.61*turn,y-r*stretch*.39,x-r*.42*turn,y-r*stretch*.77,x+r*.346*turn,y-r*stretch];
 const h=r*stretch;
 const stem=seq(14,v=>atC(q,f*v));
 const [u,v]=stem.at(-1);
 ribbon(stem,k=>max(1,r*(.047-.033*k)),c);
 if(b>.412)for(let j of [-1,1]){
    const p=atC(q,j===-1?.51:.27);
    const z1=qout(.41,.89,b);
    const m=j*z1*r;
    const f=[p[0],p[1],p[0]+m*.382,p[1]-r*.3*z1,p[0]+m*.26,p[1]-r*.87*z1,p[0]+m*1.33,p[1]-.96*r*z1];
    brush(f,c,r*.153*z1);
    if(r>51)lineC(f,light,r*.024)
 }
 if(z>0){
    push(u,v,.153*turn,r*z*.01);
    const petals=new Path2D(),vein=new Path2D();
    for(let j=0;j<lobes;j++){
       const phi=U*j/lobes+a;
       const phi1=phi-.41,phi2=phi+.41;
       const g=.7+.3*sin(1.17*j+taperTime(a));
       const l=91+18*g;
       const p=polar(0,0,l,phi,66);
       const l0=polar(0,0,91,phi1,51);
       const l1=polar(0,0,42,phi2,33);
       petals.moveTo(0,0);
       petals.bezierCurveTo(...l1,...l0,...p);
       petals.bezierCurveTo(...polar(0,0,91,phi2,57),...polar(0,0,63,phi2,52),0,0);
       petals.closePath();
       vein.moveTo(0,0);vein.lineTo(...p)
    }
    pen(petals,d,c,1.86);
    if(r>23)L(vein,light,1.87);
    disc(0,0,23,light);
    disc(0,0,11,c);
    pop()
 }
}
function taperTime(a){return T*.694+a}
function field(t,opt={}){
 const {at,rise=1,colour=ice,near=0,heat=0,front=false}=opt;
 const n=front?10:32;
 const offset=front?74:0;
 for(let i=n-1;i>=0;i--){
    const k=i+offset,seed=visitor.key;
    const phase=hash(k+728);
    const z=front?-1.33+.71*i/n:1.31+10.14*i/n;
    const dir=i%2?1:-1;
    const sign=seed(k+113);
    const scale=front?1:sign*.37+.739;
    const r=(front?81:81)*scale;
    const x0=(front?1.431:1.103)+phase*(front?1.26:9);
    const start=phase*1.17+.038*i;
    const [x,y,f]=at(x0*dir,z);
    if(x<-133||x>2107)continue;
    const b=2.23+seed(k*81)*1.16;
    const q=seed(13811+k);
    const c=front?(q<.64?blue:ink):'#5c80ff';
    const d=q<.26?red:q<.41?pink:q<.81?stock:ice;
    const v=cos(t*1.36+7.21*sign);
    const stage=qout(start,start+2.39,t);
    irisReed(x,y,f*r,b,.82*v,c,d,q<.39?lemon:midnight,(visitor.lobes+2*i)%5+5,sign*U+.18*t,stage*rise)
 }
}
function gardenMoon(){
 const t=B-428,phase=B-424;
 const x=X,y=306;
 const p=s(.094,4.03,t),q=s(3.94,7.96,t);
 const wind=.5+.5*sin(t*2.1);
 const beat=.23*A.bass+.21*A.beat;
 const hue=tone('#29144b','#3133d5',p);
 ground(black,hue,'#4463ee',midnight,'#130e4b');
 starChart(X,231,1120,411,stock,.031,413,T*.121);
 const focus=[x,y-141*p+245*q];
 const w=81+357*p+177*q;
 const r=w*(1+beat*.091);
 glow(...focus,r*1.55,'#ff9bb4',.91);
 const paper=linear(0,-23,0,793,red,'#ff646b','#ffa085','#ffd69d');
 disc(...focus,r,paper);
 ring(...focus,r+17,pale,1.85);
 tickRing(...focus,r+33,168,white,1.84,6,.17*t,p,14);
 const shelf=667+104*p;
 const at=waterLines({t:phase,top:259+187*p,dist:shelf,fg:ice,accent:pink,angle:7*sin(t*.59),swell:1.56});
 field(t,{at});
 for(let j=0;j<3;j++){
    const u=fract(.31*t+j/3);
    wire(x,shelf,912*u,64*u,.021,alpha(white,1-u),2.16)
 }
 const rise=qout(-.05,3.566,t);
 const base=435+257*p+66*q;
 const sy=base+122;
 const s0=442*rise;
 const floorY=782;
 const stalk=[x,floorY,x+221-111*q,641,x-93,493,x,349];
 brush(stalk,ice,6,.45);
 const k=s(.29,2.161,t);
 if(k>.001){
   flower({x,y:base,z:s0*(1-.041*q),rx:1.02+.15*rise-.27*q,ry:.09*sin(t*.73),rz:.041*cos(t),phase:t*.72,
    bloom:.23+.72*rise-.12*q,wind:.73,palette:['blue','pearl','cyan','petal'],quality:.776,tart:.42,engraved:0,coat:{metal:.23,etch:1.08}})
 }
 // The shape held inside the corolla is the same silhouette as in isolation.
 const veil=qout(1.63,5.41,t);
 const sy0=336+34*veil+19*q+17*sin(1.94*t);
 const size=111+429*veil+93*q;
 if(veil>.001){
    stamp(14,x,sy0,size,{ink:midnight,paper:'#6b88e9',r:.136-.214*veil,under:[5,2,ice]});
    if(p>.65)fade(s(3.19,6.51,t),()=>stamp(14,x,sy0,size,{r:.136-.214*veil}))
 }
 const wt=1-qout(0,1.721,t);
 if(wt)redPoint(X,302,77*wt,{draw:1,halo:1});
 field(t-.41,{at,front:true});
 haze(X,711,1041,stock,156,.141*t,.871);
 FX.glow=.241;FX.vignette=.417;FX.etch=.59;FX.split=1.06+.73*A.accent;FX.film=.423
}

function coda(){
 if(B<420)return firstDrop();
 if(B<424)return gravity();
 if(B<428)return fountain();
 if(B<436)return gardenMoon();
 return release()
}
