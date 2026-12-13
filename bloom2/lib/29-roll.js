/* 10 • The bridge. One turn of a spool holds six impressions of one
   gesture. Its shape and dot are transferred to an actual cylindrical mesh. */
const rollArt=new WeakMap();
function movieFilm(){
 if(rollArt.has(visitor))return rollArt.get(visitor);
 const ctx=C;
 C=surface(1536,256);
 C.lineJoin=C.lineCap='round';
 for(let i=0;i<6;i++){
    const x=256*(i+.5);
    markStroke(x,128,78,white,10.81,{dot:.46,spark:true});
    ring(x,128,95,white,2.73);
    line(x-128,31,x-128,225,white,2.28);
    const d=x+104;
    for(let j=0;j<4;j++)bar(d,45+j*13,j===2?12:6,5,white)
 }
 for(let i=0;i<64;i++){
    const x=12+24*i;
    for(let y of [17,239])bar(x-6,y-5,12,10,white)
 }
 const strip=C.canvas;C=ctx;rollArt.set(visitor,strip);
 return strip
}
function tickScore(x,y,w,dir,col,p){
 push(x,y,0,dir,1);
 const n=40;
 for(let j=0;j<=n;j++){
   const x=w*(j/n-.5);
   const k=wrap(j/5-p+7,8);
   const h=9+(j%5===0?24:0)+28*gauss(k-4,.51);
   bar(x-1,-h*.5,j%5===0?3.6:1.85,h,col)
 }
 pop()
}
function intake(){
 const t=B-288,enter=qout(-.04,1.71,t);
 const zoom=qin(6.41,8.36,t),look=s(3.69,4.19,t);
 const bg=tone('#4a0528',black,enter);
 ground(bg);
 const beats=[0,1.41,2.86,3.54,4,5.39,6.192,7,7.48];
 let hit=0;
 for(let b of beats)hit=max(hit,pulse(t-b,.31));
 const m=.5+.5*sin(.4*t);
 const turn=-.037+.079*sin(t*1.04)-.13*zoom;
 const col=tone(flush,'#5a72ff',look);
 push(X,519,turn,1+1.04*zoom);
 const x=993-.092*W*(t+.64);
 for(let j=-2;j<=2;j++){
    const fill=j?j%2?col:bg:stock;
    const front=j===0?col:stock;
    const y=(288+121*(1-enter))*j;
    const h=j===0?177:83;
    const step=h*2;
    const k=j===0?.5*t*3*step:(j%2===0?1:-1)*.91*t*step+sign(j)*76;
    const u=fract(k/step);
    const cx=j?0:144*cos(t*1.06);
    push(cx,y,0,1,j===0?1:.951);
    if(j===0)bar(-1544,-h,3088,h*2,midnight,col,2.59);
    const n=ceil(1340/step)+1;
    for(let i=-n;i<=n;i++){
       const xx=(i-u)*step;
       if(abs(xx)>1465)continue;
       const tick=round((i-floor(k/step))*10);
       const on=j===0?1-s(1.7,3.56,abs(xx)/step):1;
       const y0=(j>0?1:-1)*h;
       const fg=j?front:hotTape(i-floor(k/step),t);
       if(j===0){
          bar(xx-h,-h+1,2*h,2*h-1,stock);
          line(xx-h,1-h,xx-h,h,black,2.33);
          for(let f=0;f<10;f++){
             const x0=xx+(f-4.5)*step*.1;
             for(let d of [-1,1])bar(x0-9,d*h*.913-5.5,17.3,11,midnight)
          }
          ring(xx,0,.735*h,fg,2.21);
          const a=.731*U*(tick*.77+t*.054);
          ring(xx,0,.761*h,fg,2.36,a,a+4.55);
          const a0=cap(.72-xx/401);
          if(xx<461)markStroke(xx,0,h*.58,fg,13.5,{fast:true,dot:.49,part:a0});
          else disc(xx,0,4,fg)
       }else{
          const a=j%2?.785:1.34;
          const col0=j%2?stock:col;
          const shift=sin(.7*t+i+j*20)*.11;
          const r=43*(.8+hash(i-floor(k/step))*.3);
          ring(xx,0,r,col0,1.41,shift,U*enter+shift);
          const v=cap(.73+shift*1.4);
          if(abs(j)===1){
            markStroke(xx,0,r*.73,col0,4.4,{dot:.527,part:enter,fast:true})
          }else{
            const b=hash(i-floor(k/step)+12);
            const y1=52*b;
            disc(xx,0,4,col0);line(xx,0,xx,r+12*hit,col,1.71)
          }
       }
    }
    pop()
 }
 tickScore(0,-196,2634,1,ice,t);
 tickScore(0,196,2634,-1,ice,t);
 const p0=144*cos(t*1.06);
 line(p0,-654,p0,648,flush,3.16);
 for(let j of [-1,1]){
    const r=poly([[p0-44,240*j],[p0+44,240*j],[p0,181*j]],flush,stock,3.47)
 }
 disc(p0,0,28+15*hit,flush);
 spark(p0,0,26+17*hit,white,.077*t,1.357);
 pop();
 const alpha0=both(.28,1.147,6.723,7.38,t);
 fade(alpha0,()=>{
   const w=1147;
   bar(X-w*.5,873,w,125,midnight);
   han('这一笔，我可以重放无数次。',X,935,54,stock,160)
 });
 FX.glow=.064;FX.etch=.41;FX.split=.79+1.62*A.attack;FX.light=.14*gauss(t,.177)+.064*hit
}
function hotTape(index,t){return index%3===0?flush:t<4?ruby:aoi}
function tapeHelix(side,angle,wind,moment,drift,turns=4.83){
 const n=364;
 return fabric(n,7,(u,v,j,i,k)=>{
   const y=(u-.5)*5.09;
   const a=angle+side*PI+y*(U*turns/5.09)+.24*sin(moment*.28+y*1.8);
   const lower=sin(y*1.25+moment*.765);
   const shift=.135*lower*wind;
   const r=.841+shift+wind*.23*cos(U*u+moment*.431);
   const f=(v-.5)*.466;
   const p=.63*wind*cos(2.56*y+moment*.67)+.34*sin(a+.31*moment);
   const width=f*sin(p);
   const x=(r+width)*cos(a)+.41*wind*sin(y*1.91+moment);
   const z=(width+r)*sin(a)+.123*wind*sin(y*.911+moment*.43);
   return [x,y+f*cos(p),z,.044*sin(y),0,u,v]
 })
}
function musicBox(){
 const t=B-296;
 const k=1-qout(0,2.64,t),slide=s(3.77,4.78,t),l=qin(6.64,8,t);
 const boop=A.beat*.041+.081*A.accent;
 const side=t<4?-1:1;
 const x=1243-533*slide,y=540;
 const red0=tone('#16227c','#641742',slide);
 ground('#0b0b32',red0,midnight);
 const color=side===1?pink:ice;
 const project={x,y,z:354*(1+1.369*k+1.29*l+boop),
  rx:.165*cos(.88*t)-.62*k-.5*slide,ry:-.935*t-.145,
  rz:-.219-.231*cos(.891*t)+.68*slide+.31*l,f:4.08};
 glow(x,y,865,side===1?ruby:blue,.861);
 starChart(X,Y,1119,711,white,-.17,316,.219*T);
 for(let j=0;j<9;j++){
   const u=(j+fract(.951*t))/9;
   const q=sin(PI*u);
   const b=t*.3+.461;
   const r=816+55*cos(j*8+t);
   wire(x,y+1161*u-588,r*q,143*q,b,alpha(color,q*.61),1.51)
 }
 const angle=.55*t-t*t*.041,osc=.61+.51*sin(t*.4);
 volume(draw=>{
    for(let d of [0,1]){
       const roll=tapeHelix(d,angle,osc,t,0);
       const opts=d?{ink:midnight,pal:'pearl'}:{ink:white,pal:side===-1?'red':'blue'};
       draw(roll,{...project,...opts,threads:76,metal:.36,etch:.54,rainbow:.056,crossh:.241,cross:141,
         type:d?movieFilm():inscription('YOU HAVE LEFT','B',{style:2,space:31}),count:d?9:8,back:2,offset:.304*t-.117*t*t*.14,border:.014})
    }
 });
 const px=side===-1?321:1602;
 const show=both(.67,1.32,3.23,3.77,t)+both(4.25,4.82,7.24,7.85,t);
 fade(show,()=>{
    push(px,536);
    for(let j of [-1,1]){
       tickRing(0,0,201+j*9,83,white,1.483,10,.127*t,1);
       ring(0,0,181,white,1.63)
    }
    if(side===-1)markStroke(0,0,127,white,16,{part:qout(.771,2.22,t),dot:.53});
    else{
       bar(-6,-74,12,148,alpha(stock,.32+.68*gauss(fract(t)-.24,.26)))
    }
    pop()
 });
 FX.light=.12*gauss(t,.154)+.08*gauss(t-4.047,.16);
 FX.vignette=.39;FX.split=1.47+A.accent;FX.glow=.186
}

