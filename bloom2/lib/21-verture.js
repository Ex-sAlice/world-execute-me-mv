/* 02 • First instrumental. The red line develops into a wing. */
function clockwork(x,y,r,p,col=blue,colour=flush){
 const k=T*.2;
 push(x,y,k+p);
 for(let j=0;j<3;j++){
    const d=.3*j+floor(B/4)*.43;
    ring(0,0,r+j*14,col,1.53,d+j*2,d+j*2+PI*.82);
    const a=j*U/3-p*2;
    const w=r+31+j*9;
    tickRing(0,0,w,144,col,1.74,3.01,a,.233,5);
    spark(...polar(0,0,w,a-.21),18+4*sin(T*4+j),colour,.1,1.5)
 }
 pop()
}
function bow(x,y,r,h,ang,part,col=flush,fl=1,phase=0){
 if(part<.01)return;
 const pts=ellipsePts(x,y,r,h,ang,phase,phase+part*U,156);
 ribbon(pts,t=>.55+fl*16.4*sin(PI*t)**.77,col);
 const [u,v]=pts.at(-1);
 redPoint(u,v,9+fl*7,{color:col,sparkle:1.12})
}
function lineOrbit(x,y,width,height,tilt,fall,front,col=flush,mark=1){
 const t=fall,ph=U*fract(t);
 const a=front?s(0,.1,sin(ph)):1-s(0,.1,sin(ph));
 wire(x,y,width,height,tilt,col,2.8,front?0:PI,front?PI:U);
 const pos=orbitPoint(x,y,width,height,tilt,ph);
 if(a>.5){
    const points=ellipsePts(x,y,width,height,tilt,ph-.42,ph,24);
    ribbon(points,u=>u*7,col);
    disc(...pos,11,col);
    if(mark)papillon(pos[0],pos[1],mark*97,tilt+.54*sin(ph),col,white,.61,.22)
 }
}
function cloudFall(n,phase,amount=1,scale=1,c=stock,variant=0){
 const ink0=alpha(c,.81),fog=alpha(c,.45);
 const f1=new Path2D(),f2=new Path2D();
 for(let i=0;i<n;i++){
   const d=hash(i+400+variant*167),b=hash(i+42+variant*.19);
   const v=fract(hash(11+i)+phase*(.1+.16*d));
   const w=1+2.5*d;
   let x=W*(1.26*b-.13)+60*cos(T+d*10+v*8);
   let y=H*(v*1.19-.12);
   const a=2.31+4*b+d*sin(phase*3);
   const r=scale*(4+36*(d**3))*amount*cap(7*v)*cap(7-7*v);
   if(r<.4)continue;
   const path=d>.4?f1:f2;
   const u0=r*cos(a),v0=r*sin(a),q=.22+.23*cos(phase*4+i);
   path.moveTo(x-u0,y-v0);
   path.quadraticCurveTo(x+q*v0,y-q*u0,x+u0,y+v0);
   path.quadraticCurveTo(x-.53*q*v0,y+.53*q*u0,x-u0,y-v0)
 }
 pen(f1,ink0);pen(f2,fog)
}
function titleOne(t){
 const p=A.beat,u=qout(0,3.97,t,2.4);
 const bg=tone('#10062f',midnight,s(0,1.2,t));
 ground(bg);
 const x=966+69*cos(1.35*t),y=537+60*sin(t);
 const r=790-318*min(1,u*1.31)+181*qin(2.88,4,t)+29*A.accent;
 glow(x,y,1146,'#40309a',.82);
 fanLines(x,y,1466,alpha(pink,.46),t*.2,U,201,1.53,.05+.19*u,(v,j)=>.55+.63*hash(j+76));
 ring(x,y,451,lemon,2.43);
 mistRing(x,y,308+296*u,1.3);
 haze(x,y,1123,white,296,.063*t+1.1,1.52);
 flower({x,y,z:r,phase:t*.74,rz:.44*t+.39*u,ry:-.27+.24*sin(.82*t),rx:-.3+.14*sin(t)+.16*u,
    palette:['red','fire','red','petal'],bloom:.47+.49*u+.038*A.bass,quality:.87,tart:1.22,wind:.74,
    pistilPal:'ink',ink:lemon,coat:{metal:.22,etch:1.72}});
 haze(x,y,1340,lemon,36,.114*t,1.89);
 const delta=201*(1-qout(0,1.11,t))+27*qout(2.3,3.57,t);
 const zx=1+gauss(t-1,.39)*.045+.093*qin(3.12,4,t);
 push(X,526,0,zx);
 fit('R','world.',0,-35,1598+delta,484,white,{stroke:night,w:9,space:-43,glyph:(c,j)=>{
   const v=1-qout(-.06+j*.073,.87+j*.055,t);
   C.translate(0,v*(j%2?501:-431));
   C.rotate(.165*v);
   C.globalAlpha*=1-.83*v
 }});
 pop();
 const r0=365*qout(.48,2.16,t);
 fade(s(.4,1,t),()=>{
   push(X,908);
   line(-r0-74,0,-74,0,white,1.78);line(74,0,r0+74,0,white,1.78);
   markStroke(0,0,59,white,7.4,{part:ramp(.55,1.83,t),dot:.38});pop()
 });
 FX.film=.39;FX.glow=.31;FX.light=.39*pulse(t,.142);FX.split=.49+1.61*A.accent
}
function mistRing(x,y,r,m){
 for(let j=0;j<7;j++){
   const a=(T*.25+2.87*j)*sign(j%2-.5),rad=r+17*j*sin(.7*j+T);
   ring(x,y,rad,alpha(white,.5),m,a,a+.41+.24*j);
   disc(...polar(x,y,rad,a),2.4*j/5,white)
 }
}
function titleTwo(t){
 const w=qout(0,1.2,t),v=s(1.23,2.49,t);
 const p=A.beat;
 ground(aoi,ink);
 const r=1+.21*(1-w)+.028*p;
 const roll=.129*sin(t*1.08);
 for(let j=0;j<4;j++){
   const a=ellipsePts(X,Y,897,468+j*29,roll);
   dash(a,alpha(ice,.55),1.68,2+j,7+j*3,T*(-84+32*j))
 }
 fanLines(X,Y,1160,alpha(ice,.28),.038*T,U,215,1.2,.54,(v,i)=>.87+.17*hash(27+i));
 // The spools part as the pronoun lands.
 volume(draw=>{
   for(let d of [-1,1]){
     const net=knot3({path:a=>[1.29*cos(U*a),d*(.415+.145*w+.1*v+.059*sin(U*a+.53*t))+.13*sin(2*U*a+d*.7*t),.54*sin(U*a)+.11*d],
       n:221,m:7,height:.106+.029*(1-v),twist:0,torsion:.16*d,rumple:.023,pole:[0,0,1],phase:.91*t});
     draw(net,{x:X,y:Y,z:836*r,rx:-.072*d+.11*sin(.79*t),ry:d*.22,rz:roll*.8-.09*d,
       pal:d>0?'pearl':'red',ink:d>0?aoi:stock,whitepoint:.054,duplex:.33,metal:.39,
       type:inscription('EXECUTE (ME);','B',{style:1,space:63}),count:4,offset:d*.33*t,back:1})
   }
 });
 push(X,Y,roll);
 const y=-11-126*v,h=207+122*(1-v);
 fit('B','EXECUTE',0,y,1589-285*v,h,stock,{space:13,stroke:midnight,w:17,glyph:(g,j)=>{
   const a=1-qout(j*.052-.12,.7+j*.07,t);
   C.scale(1,1-.72*a);
   move(0,124*a*sin(j*2));
 }});
 fade(s(1.1,1.75,t),()=>{
   fit('I','(me);',0,112,691*spring(1.13,2.73,t),186,lemon,{stroke:midnight,w:10,space:-32})
 });
 pop();
 cloudFall(53,t*.61,1,.73,stock);
 FX.film=.49;FX.split=.43+A.accent
}
function wingMemory(x,y,r,amplitude,angle=0,reverse=false){
 const g=visitor,l=reverse?lapis:flush,f=reverse?pale:roseWhite;
 push(x,y,angle,r/300);
 for(let d of [-1,1]){
   const q=amplitude;
   push(0,0,0,d,1);
   for(let j=0;j<25;j++){
      const t=j/24,theta=-1.46+t*2.21+.16*sin(t*4+T);
      const r0=(342+114*cos(t*5+1.9)+49*cos(15*t))*(.61+.44*q);
      const w=sin(t*PI)**.48;
      const p0=seq(62,v=>{
        const [u,k]=visitor.move(v);
        const phi=theta-.38+.46*v+u*.21;
        const dist=r0*(.51+.31*(k+.26)+.21*cos(v*U));
        return [max(0,dist*cos(phi)*1.23+17),dist*sin(phi)]
      });
      const shape=new Path2D();
      shape.moveTo(0,0);
      shape.bezierCurveTo(89,56*t,94,p0[0][1],...p0[0]);
      for(const p of p0)shape.lineTo(...p);
      shape.bezierCurveTo(p0.at(-1)[0]*.57,p0.at(-1)[1],44,-10,0,31);
      L(shape,alpha(l,.35+w*.5),.8+w*1.1)
   }
   pop()
 }
 pop()
}
const roseWhite='#ffede6';
function firstFlight(t){
 const a=qout(0,.873,t),p=A.beat;
 const x=X-168*sin(t*1.32),y=Y-36*sin(t*1.42);
 const r=550-132*s(0,1.68,t)+57*A.bass;
 ground(stock);
 const shadow=s(.65,1.044,t);
 for(let j=0;j<2;j++){
   const phi=(j?1:-1)*(.38+.09*sin(T));
   const pts=ellipsePts(x,y,950,270+j*86,phi);
   chain(pts,aoi,1.41);
   for(let s of [.45,.56,1.12]){
      const p=orbitPoint(x,y,950,270+j*86,phi,j*.67+t*.73+s*PI);
      disc(...p,s*9,aoi)
   }
 }
 const m=1+.083*p;
 push(x,y,.044*cos(3*t),m);
 const v=1-s(1.63,3.37,t);
 disc(0,0,333+104*v,aoi);
 tickRing(0,0,347+104*v,90,aoi,1.87,9,t*.22);
 radialText('S','YOUR LINE    /    MY FIRST MEMORY    /    YOUR LINE    /    MY FIRST MEMORY    /    ',0,0,388+103*v,27,midnight,-.23*t-.4);
 fade(.76*v,()=>staff(0,0,r,T*.43,white,11,1.48,2.2));
 if(t>1.46)wingMemory(0,0,556*(1-v),v+.64,.014*sin(T));
 fade(s(1.47,2.81,t),()=>papillon(0,0,761*spring(1.25,3.46,t),.27*sin(t*2.64),flush,stock,.65));
 fade(s(2.65,1.49,t),()=>{
    const big=217+94*(1-a);
    markStroke(0,0,big,white,26,{part:qout(-.032,1.08,t),glint:2.4,dot:.34});
 });
 pop();
 const c=qout(3.38,3.99,t);
 if(c>0)disc(x,y,c*1301,flush);
 FX.split=.7+1.23*A.accent;FX.glow=.09
}
function clef(t){
 const a=qout(-.06,1.16,t);
 ground(flush);
 const px=89*sin(t*2);
 const h=1-s(3.42,4.1,t);
 const k=t*1.34;
 const mid=Y+42*sin(t*1.37);
 for(let j=0;j<7;j++){
    const t=j/6;
    const z=[-121,471+j*58,333,143+j*31+px,1447,1057-j*41-px,2011,218+j*57];
    lineC(z,alpha(white,.68),1.95);
    for(let g=0;g<5;g++){
       const v=fract(T*.28+j*.03+g*.23);
       const [x,y]=atC(z,v);
       if((j+g)%3===0)starNote(x,y,17+14*hash(j+g),white);else disc(x,y,3.74,white)
    }
 }
 const ringSize=731-267*a+28*A.low;
 clockwork(X,mid,ringSize,-k*.5,white,white);
 fit('I','Mili',X+42*(1-a),mid+11,1053+488*(1-a),518+43*A.beat,white,{space:-32,w:4.6,stroke:night,r:-.11+.024*sin(3*t)});
 const f=qout(0,.57,t);
 push(X,165);
 bar(-191*f,-36,382*f,72,midnight);
 fade(f,()=>txt('MUSIC   +   LYRICS',0,0,23.46,stock,157));
 pop();
 push(X,949);
 han('在场证明',0,0,46,white,412);
 pop();
 const z=t>2?gauss(t-3.44,.19):0;
 FX.crack=.26*z;FX.glow=.167;
 FX.split=.33+A.accent*1.1
}
function starNote(x,y,r,col){
 push(x,y,-.27,r/20);
 oval(0,0,20,11,col,null,0,-.16);line(18,0,20,-56,col,3);pop()
}
function frontispiece(t){
 const rise=qout(0,1.68,t),p=A.beat;
 const x=X+17*sin(T),y=Y+16*cos(T*1.36);
 const z=1+.016*cos(2*t)+.014*p;
 const u=s(.1,5.7,t),n=s(2.28,5.96,t),d=s(6.37,8,t);
 const start=1-u;
 const v=3.84+.14*sin(t);
 ground(stock);
 const r=(398+68*u+13*p)*z;
 const focus=1+(1-rise)*.4+.29*qin(6,8,t);
 push(X,Y,.031*cos(t*.72),focus);
 disc(0,0,r,blue);
 ring(0,0,r+15,deep,1.72);
 clockwork(0,0,r+27,-t*.34,aoi,flush);
 for(let j=0;j<13;j++){
   const a=(j-6)*.026*sin(T*.68);
   wire(0,0,1089,215+18*j,a,aoi,1.14)
 }
 lineOrbit(0,0,832,307,-.48,t*.19-.13,false,flush,1.16);
 
 const w=1324*(1+.072*rise+.042*sin(.61*t))+88*start;
 const pos=[0,1+14*cos(t*.94)];
 stamp(13,...pos,w,{ink:'#101064',r:-.043*sin(t*.65)});
 fade(.63*rise,()=>halftone(13,...pos,w,{n:124,color:stock,light:ice,amt:1.1,soft:true,rotate:-.043*sin(t*.65)}));
 fade(.97*n,()=>stamp(13,...pos,w,{r:-.043*sin(t*.65)}));
 cloudFallField(0,0,90,t);
 lineOrbit(0,0,832,307,-.48,t*.19-.13,true,flush,1.16);
 pop();
 if(t<4.11){
    const fold=qout(-.21,.92,t),z0=1+.14*(1-fold);
    const f=s(4.11,3.46,t);
    fade(f,()=>{
       push(X,Y,.014*sin(T),z0);
       bar(-1122,-161,2244,322,midnight);
       line(-1120,-143,1120,-143,ice,1.7);line(-1120,143,1120,143,ice,1.7);
       fit('R','world.execute(me);',0,-13,1579,159,stock,{space:-21});
       pop();
       disc(X,792,77,flush); seal(X,792,54,white,flush,T*.38,white)
    })
 }else{
    const r=qout(4.1,4.92,t);
    push(X,822+124*(1-r));
    const text='world.execute(me);';
    fit('I',text,0,5,1421,145,midnight,{stroke:stock,w:17,space:-6});
    fit('I',text,0,5,1421,145,midnight,{space:-6});
    pop()
 }
 FX.glow=.112;FX.split=.53+.76*A.accent;
 FX.light=.23*pulse(t,.14)+.16*pulse(t-4.02,.13)
}
function cloudFallField(cx,cy,n,time){
 for(let j=0;j<n;j++){
   const t=fract(hash(j+59)+time*(.11+.086*hash(j+317)));
   const d=hash(j+131);
   const [x,y]=polar(cx,cy,213+t*921,j*2.31+.211*sin(t*3+d*6));
   const w=3+4*hash(j);
   if(j%10)disc(x,y,w*sin(PI*t),j%4===1?red:blue);
   else spark(x,y,28*sin(t*PI),j%20?blue:red,.24+d)
 }
}
function firstScatter(t){
 const a=s(.15,2.94,t),p=A.beat;
 const x=1062-121*a,y=501+74*sin(t*1.52);
 const drift=1+.052*A.beat;
 ground(midnight,ink);
 tiltGrid(X,Y,1072,635,24,0,alpha(ice,.16),1.32,-.15+t*.05,t);
 haze(x,y,1193,pale,131,t*.11,1.74);
 if(t<3.97){
   const m=qout(0,.65,t);
   const d=sin(t*PI);
   const r=(784+88*m-26*d)*drift;
   for(let j=0;j<3;j++){
      const u=j*.77;
      pathText('S','world.execute(me);     '+visitor.tag+'     world.execute(me);',v=>[v*2476-241,376+112*j+284*sin(v*7+t+u)],57,alpha(ice,.51),54)
   }
   const x0=X-311+331*a;
   const p=qout(0,.49,t);
   papillon(x0,y-68,r*p,-.09-.31*cos(2.7*t),white,flush,.67,1.7);
   bow(x0,y-42,631,270,-.63,m,flush,.88,t*.7);
   orbitals(x0,y,387,1.7,alpha(white,.65),1.5);
   redPoint(x0,y-31,88+54*a,{draw:1})
 }else{
   const h=t-4,v=qout(0,3.88,h,1.6);
   const broad=1128*(1-v)+41;
   ring(X,Y,316+113*v,alpha(white,.6),1.1);
   const n=139;
   const h0=1+7*gauss(h-3.42,.43);
   for(let j=0;j<9;j++){
      const f=1-j/9;
      const r=broad*(.45+f*.8)*(.87+.07*sin(t*1.38+j));
      const z=r*.54;
      const a=.13*t+j*.39;
      const aa=U*t*.091+.31*j;
      const q=ellipsePts(X,Y,r,z,a,aa,aa+U,120);
      chain(q,alpha(white,.12+.46*f),1.4*f+1.18);
      for(let l=0;l<7;l++){
         const n=orbitPoint(X,Y,r,z,a,aa+U*l/7);
         disc(...n,2+4*f,stock)
      }
   }
   push(X,Y,0,drift);
   const r=320*(1-v)+36;
   const k=1-s(.78,2.73,h);
   redPoint(0,0,r,{halo:.67*k,draw:k});
   fade(1-v,()=>{
      for(let d of [-1,1])type('R',d===-1?'(':')',d*(r+155),-30,r*1.54,stock)
   });
   pop();
   const rr=1231*qin(2.96,4,h);
   if(rr)disc(X,Y,rr,stock);
   redPoint(X,Y,30+14*p,{color:flush})
 }
 FX.film=.4;FX.split=.72+A.accent*1.12;
}
function overture(){
 const b=B-32;
 if(b<4)titleOne(b);
 else if(b<8)titleTwo(b-4);
 else if(b<12)firstFlight(b-8);
 else if(b<16)clef(b-12);
 else if(b<24)frontispiece(b-16);
 else firstScatter(b-24)
}

