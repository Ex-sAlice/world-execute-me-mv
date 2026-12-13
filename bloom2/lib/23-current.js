/* 04 • Switches, seasons and prisms. */
function switching(gender=false){
 const k=key,t=beatIn(),u=fraction();
 const el=gender?flush:lime,light=gender?midnight:stock;
 const bg=gender?stock:midnight,dark=gender?stock:midnight;
 ground(bg);
 
 const p1=1-qout(-.085,1.02,t),flip=s(.78,1.93,t);
 const a=gender?1:-1;
 const r=flip*2-1;
 const p=gauss(t-1.96,.145);
 const cx=X-437*r*a;
 push(X,Y,a*(.065+.048*(1-flip)));
 const y=201,l=gender?midnight:blue;
 for(let j=-3;j<=3;j++){
    const d=120*j;
    const dy=(j*228)%967;
    const range=541;
    const points=seq(152,v=>{
       const x=W*v-960,b=U*2.21*v-3.62*t+j*.19;
       const a=gender?(sin(PI*v))**.7:1-flip;
       return [x,dy+(a*85+.54*A.beat)*sin(b)]
    });
    chain(points,alpha(l,.5),3.4)
 }
 const yy=-226+p1*181;
 say(k,0,2,0,yy,1203,242-62*p1,light,{face:'I',anim:'wave',hit:gender?blue:lime,stroke:bg,w:12,space:-14});
 push(0,0);
 const scale=1-.31*p1;
 C.scale(scale,scale);
 const plate=pill(-857,0,1714,402,201,gender?blue:el);
 clip(plate,()=>{
   for(let j=0;j<55;j++){
      const x=-1168+j*48+t*86;
      const f=tone(blue,midnight,.4);
      line(x,0,x-196,407,alpha(f,gender?.62:.24),8)
   }
   disc(cx-X+75*r*a,y,218,gender?stock:night);
 });
 const hit=stress();
 const bx=cx-X+75*r*a;
 disc(bx,y,181+13*p,bg,el,6.2);
 if(gender){
    seal(bx,y,153,blue,stock,T*.24,flush)
 }else{
    const v=seq(74,j=>[bx-121+242*j,y+sin(j*U*1.38-3*t)*76*(1-flip)]);
    chain(v,el,14.7);redPoint(...v[round(74*fract(.735*t))],18)
 }
 const xp=-a*15+Math.sign(r)*a*286;
 const col=gender?stock:midnight;
 const open=cap(1-1.4*sin(PI*flip));
 fade(.18+.82*open,()=>{
   say(k,2,0,xp,202,827,218,col,{hit:flush,anim:'swell',stroke:gender?blue:el,w:9,space:19,time:verse(k).from+.12})
 });
 pop();pop();
 sub(k,X,973,47,light,{bar:559,paper:bg});
 FX.film=.12;FX.split=.43+.81*p
}
function voltage(){
 const t=beatIn(),u=fraction();
 const dc=s(1.46,2.22,t);
 const a=tone(lime,flush,dc);
 ground(black);
 parallelBars(0,0,W,H,146,0,alpha(blue,.21),v=>.42+.46*sin(v*27+t*2));
 const x0=X+53*sin(t*2);
 for(let d of [-1,1]){
   const act=d<0?1-dc:dc;
   push();gate(d===-1?0:X,0,X,H);
   const ink=d<0?lime:stock;
   bar(d<0?0:X,0,X,H,d<0?ink:flush);
   if(d<0){
      for(let j=0;j<10;j++){
         chain(seq(128,v=>[X*v,747+j*12+90*sin(v*U*1.6-4.1*t-j*.23)]),j===9?midnight:alpha(midnight,.41),j===9?7:2.31);
      }
   }else{
      for(let j=0;j<10;j++)line(X,758+j*14,W,758+j*14,stock,j===9?7:1.94)
   }
   const px=X+d*480;
   const shade=d<0?night:stock;
   say(key,d<0?0:2,d<0?1:3,px,177,187,108,shade,{face:'I',hit:d<0?blue:lemon});
   const z=1+.085*act;
   say(key,d<0?1:3,d<0?2:0,px,462,687*z,342*z,shade,{face:'B',hit:d<0?blue:lemon,anim:'press',future:d<0?'#8a9455':'#ff8f95',word:false,space:31});
   const edge=cap((u-(d>0?.51:0))*2.02);
   const pos=(d<0?0:X)+X*edge;
   const y0=d<0?747+9*12+90*sin(edge*U*1.6-4.1*t-9*.23):758+9*14;
   redPoint(pos,y0,23,{color:d<0?flush:night,halo:.35});
   sub(key,px,986,47,shade,{text:d===-1?'交流':'直流',space:338,bar:232,paper:d===-1?lime:flush});
   pop()
 }
 line(X,0,X,H,midnight,4);
 const y=521+(dc-.5)*186;
 disc(X,y,75,midnight);seal(X,y,54,a,midnight,t*.46,white);
 FX.split=.35+A.accent
}
function eyelid(t,w=1){
 const open=s(-.02,.82,t),mute=s(1.01,1.57,t),look=1-mute;
 const r=1.216+.16*(1-open)+.053*sin(1.328*t);
 const x=1191-47*t;
 const w0=2861*r,h0=w0*2/3;
 const y=Y+58;
 const dx=1097-w0*(.736-.5),dy=Y-h0*(.451-.5);
 stamp(17,dx,dy,w0,{flat:true});
 const f=cos(T*2.24);
 const eye=[dx+.236*w0,dy-.049*h0];
 const halo=103+11*sin(t*1.69);
 ring(...eye,halo,flush,2.44);
 tickRing(...eye,halo+7,113,flush,1.54,5,-T*.48);
 markStroke(...eye,83,flush,8.1,{part:qout(0,1.23,t),dot:.26});
}
function blind(){
 const t=beatIn(),u=fraction(),b=s(.63,2.93,t);
 ground(stock);
 eyelid(t);
 // Optical shutters close exactly on the attack of "blind".
 const sy=1-s(-.2,.74,t),v=max(sy,s(.95,1.59,t));
 const release=s(2.61,4.51,t);
 const n=14;
 for(let j=0;j<n;j++){
   const d=(j-9)/9;
   const w0=H/n+1;
   const q=(.02+.931*cap(v*1.02+.17*abs(d)))*(1-.46*release);
   const x=-4,y=(j+.5)*H/n;
   bar(x,y-q*w0/2,W+8,q*w0,midnight);
   if(q>.23)line(0,y+q*w0*.45,W,y+q*w0*.45,alpha(blue,.71),3.42)
 }
 const timed=verse().from;
 say(key,0,2,X-443,201,759,136,stock,{face:'I',anim:'bound',hit:lime,stroke:midnight,w:8.71});
 const z=s(.45,1.56,t);
 say(key,2,3,431,549,702,315,stock,{anim:'line',time:timed+.183,stroke:midnight,w:9,hit:flush,future:'#7b88d2',glyph:(g,j,n,x,v)=>{
   C.translate(0,(1-z)*78*sin(v*6));C.scale(1,.68+.32*z)
 }});
 say(key,3,4,930,538,216,126,white,{face:'I',hit:lime,stroke:midnight,w:9.73,time:timed+.93});
 say(key,4,0,1460,549,753,315,stock,{anim:'slice',time:timed+1.42,hit:lime,future:'#687dec',stroke:midnight,w:9.41});
 sub(key,X,893,51,stock,{bar:565,paper:midnight});
 FX.crack=.56*gauss(t-1.04,.16)+.108*gauss(t-3.07,.26);FX.split=.64+.73*b
}
function spiral(cx,cy,r,start,ink,turns=3.9,n=2,w=.064,d=1){
 const shape=new Path2D();
 for(let j=0;j<n;j++){
   const p=seq(167,t=>{
     const a=turns*t*U*d+j*U/n+start;
     const v=r*(.018+.982*t)**1.39;return polar(cx,cy,v,a)
   });
   const [lo,hi]=sides(p,t=>w*r*(.31+.69*t));
   shape.moveTo(...lo[0]);
   for(let p of lo)shape.lineTo(...p);
   for(let p of hi.reverse())shape.lineTo(...p);
   shape.closePath()
 }
 pen(shape,ink)
}
function dizzy(){
 const t=beatIn(),v=fraction(),q=s(1.41,2.43,t);
 ground(stock);
 for(let d of [-1,1]){
   const px=X+d*421;
   const p=d<0?1-q:q;
   const py=Y-12+23*cos(3*t+d*1.4);
   push(px,py,d*.21*sin(t*2.2));
   const r=356+123*p+14*stress();
   apert(0,0,r,()=>{
      disc(0,0,r+1,midnight);
      spiral(0,0,r*1.149,-d*2.24*t,lapis,3.3,2,.044,d);
      spiral(0,0,r*1.25,-d*2.24*t+.47,white,3.4,2,.028,d);
      disc(0,0,r*.25,flush);disc(0,0,r*.16,midnight);
      spark(0,0,r*.127,lemon,.14+t*.23,1.38)
   });
   ring(0,0,r+12,midnight,3.3);
   const n=d===-1?0:2;
   say(key,n,n+1,0,-173,206,112,stock,{face:'I',hit:lime,anim:'wave',stroke:night,w:8.1});
   say(key,n+1,n===0?2:0,0,97,729,235,white,{face:'B',hit:lime,anim:'round',stroke:night,w:15.1,future:'#aec2fa',space:17});
   pop()
 }
 sub(key,X,947,45,stock,{bar:459,paper:blue});
 FX.glass=.81;FX.melt=.24;FX.split=1+.92*A.accent
}
function roman(k){return ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][wrap(k,12)]}
function dial(x,y,r,angle,light,dark,hand,thick=1,t=T){
 push(x,y,angle,r/500);
 disc(0,0,508,light);
 ring(0,0,492,dark,4);ring(0,0,483,dark,1.12);
 tickRing(0,0,453,60,dark,1.72,8,0,1,5);
 tickRing(0,0,364,360,dark,1.43,5,0,1,10);
 for(let j=0;j<12;j++){
    push(0,0,j*U/12);
    type('R',roman(j),0,-411,56,dark,{space:9});pop()
 }
 if(thick){
    for(let j=0;j<3;j++){
       const a=t*(.2+.51*j)+U*j/3;
       const [px,py]=polar(0,0,168,a);
       const r=119+12*j;
       ring(px,py,r,dark,1.84);
       tickRing(px,py,r+7,72,dark,2,6,a,1,6);
       rosette(px,py,128,dark,j+4,.61,-t*.27,1.16,7,t*.21)
    }
 }
 for(let j=0;j<2;j++){
    const v=t*(j===1?-1.43:.23)+.78;
    push(0,0,v);
    const ink=j===0?dark:hand,h=j===0?268:411;
    poly([[0,-h],[j===0?18:9,-63],[0,93],[j===0?-18:-9,-63]],ink);
    pop()
 }
 disc(0,0,25,dark);disc(0,0,11,hand);pop()
}
function travel(){
 const t=beatIn(),u=fraction(),hit=stress();
 const x=X-156-.48*W*s(2.88,4.68,t)+174*cos(.87*t);
 const r=1018-241*qout(-.07,1.48,t);
 ground(blue);
 starChart(X,Y,1126,625,ice,.15,141,.32*T);
 dial(x,Y,r,-.08*t,stock,aoi,flush,1,t+3*u);
 const f1=1-qout(-.15,.88,t);
 const k=min(1,1.11*u);
 const c=[1093+38*cos(t),Y+121-31*sin(t*.72)];
 push(...c,-.158+.04*sin(1.76*t));
 const tt0=qout(0,.64,t);
 bar(-669,-370,tt0*1371,179,midnight);
 say(key,0,3,0,-279,1174,159,stock,{face:'I',anim:'press',hit:lime});
 bar(-766,-151,1532,310,flush);
 say(key,3,0,0,1,1410,254,stock,{anim:'skate',hit:lime,word:true,space:24});
 pop();
 sub(key,411,922,52,midnight,{bar:557,paper:stock});
 FX.glass=.2;FX.film=.42;FX.glow=.17
}
function era(){
 const t=beatIn(),u=fraction();
 const evening=s(1.28,2.56,t);
 ground(midnight);
 const wide=444;
 for(let j=0;j<2;j++){
   const x=476+968*j;
   const night=j===1;
   const col=night?stock:midnight;
   const base=night?blue:stock;
   const k=j===0?1-evening:evening;
   const d=k*.71+.29;
   const y=Y+42*cos(t*2+j*PI);
   const angle=(j===1?1:-1)*(.2+.16*t);
   const r=wide*(.77+.237*d);
   dial(x,y,r,angle,base,col,flush,0,t*(j?-.9:1.61));
   push(x,y);
   disc(0,0,r*.61,base);
   say(key,2*j,2*j+1,0,-r*.33,137,83,col,{face:'I',hit:flush,anim:'skate'});
   say(key,2*j+1,j?0:2,0,27,r*1.09,r*.445,col,{hit:night?lime:flush,anim:'flip',space:36});
   sub(key,0,r*.44,38,col,{space:137,text:j?'纪元之前':'纪元之后'});
   pop();
   const a=(.58-2.04*t)*(night?-1:1);
   let p=polar(x,y,r*1.011,a);
   if(night)papillon(...p,141,a+.82,white,red,.62);
   else redPoint(...p,34,{sparkle:1.26})
 }
 satelliteSun(X,Y,36+12*stress(),flush,lemon,t*.6)
}
function satelliteSun(x,y,r,col=flush,light=lemon,a=0){
 disc(x,y,r,col);
 fanLines(x,y,r*1.61,light,a,U,30,1.73,.76,(u,j)=>j%2?1:.82);
 spark(x,y,r*.79,light,a,1.27)
}
function union(){
 const u=fraction(),t=beatIn();
 const q=1-s(.329,3.65,t),z=1-q;
 const x1=X-481*q,x2=X+481*q,r=326+53*z;
 ground(stock);
 haze(X,Y,1167,blue,78,T*.04,.96);
 disc(x1,Y,r,blue);
 seal(x1,Y,207-49*z,white,blue,.31*T,null);
 disc(x2,Y,r,flush);
 markStroke(x2,Y,182,white,19,{dot:.36});
 apert(x1,Y,r,()=>{
   disc(x2,Y,r,midnight);
   apert(x2,Y,r,()=>{
      seal(X,Y,263,stock,midnight,-T*.23,null,{w:10});
      markStroke(X,Y,136,flush,14,{dot:.43});
      spark(X,Y,19*stress(),lemon)
   })
 });
 for(let side of [1,-1]){
    const x=side===1?x2:x1,a=side*U*u;
    wire(x,Y,r*1.38,r*.59,a,side>0?flush:blue,2.4);
    const p=orbitPoint(x,Y,r*1.38,r*.59,a,a);
    disc(...p,14,side<0?blue:flush)
 }
 say(key,0,3,X,149,871,144,midnight,{face:'I',hit:flush,anim:'bound',stroke:stock,w:5.1});
 say(key,3,0,X,872-75*z,1007+213*z,238,blue,{hit:flush,space:48,stroke:stock,w:11.3,anim:'swell',time:verse().on+.43});
 for(let d of [-1,1]){
   bar(X+d*810-36,364,72,362,stock);
   sub(key,X+d*810,Y,45,midnight,{vertical:true,text:d<0?'我们':'相拥',gap:1.54})
 }
 FX.glow=.14
}
function stillWater(x,y,t,hit,mirror){
 // On the printed surface the waves are drawn as conics. The lightbox
 // additionally samples the reflected field at the normal of each wave.
 push();gate(0,y,W,H-y+1);
 bar(0,y-1,W,H-y+2,linear(0,y,0,H,'#02062e','#0b1259','#030a33'));
 if(!glass&&mirror){
    push(0,2*y,0,1,-1);fade(.58,mirror);pop();
    bar(0,y-1,W,H-y+2,linear(0,y,0,H,alpha(ink,0),alpha(ink,.18),alpha(black,.64)))
 }
 const caustic=linear(0,y,0,H,alpha(red,.49),alpha(red,.097));
 for(let j=0;j<102;j++){
    const q=hash(j*13+79),l=hash(271-j);
    const m=24+53*l+32*q;
    const d=1512*hash(612+j)-742;
    const xx=x+d*(1+q),yy=y+q*q*334;
    const a=.016*t+U*hash(j);
    const warm=j%4===1;
    const pos=warm?x+149*sin(a*91)*l:xx;
    const col=warm?caustic:alpha(j%2?ice:white,(.07+.33*(1-q))*cap(.47+.54*sin(5*t+j)));
    oval(pos+16*sin(a+t),yy,m*(.5+.27*cos(t*6+a)),.92+1.33*l+q,col)
 }
 for(let j=0;j<14;j++){
    const age=t-(j%2===0?.86:2.74)-floor(j/2)*.126;
    if(age<0)continue;
    const a=age*317;
    const k=.69*s(0,.29,age)*(1-s(.42,3.3,age))*(1-floor(j/2)*.127);
    if(k>.01){
       const hue=alpha(j%2?lemon:ice,k);
       const row=seq(74,v=>{
          const px=a*cos(PI*v),pz=.268*a*sin(PI*v);
          const z=394/max(53,394-pz);
          return [x+px*z,y+z*pz]
       });
       swell(row,hue,j%2?2.17:1.9)
    }
 }
 pop();
 bar(0,y-1,W,2,linear(0,y,W,y,alpha(ice,.17),ice,alpha(ice,.21),alpha(ice,.057)));
 glow(x,y,172,flush,.19+.27*hit);
 for(let j=0;j<3;j++){
    const u=(t-.861-1.88*j);
    if(u<0)continue;
    const r=61+302*pow(u,.612);
    const a=.48*exp(-1.45*u);
    oval(x,y,r,r*.113,null,alpha(ice,a),2.19)
 }
}
function intoDepth(){
 const t=beatIn(),u=fraction(),beat=stress();
 const touch=gauss(t-.94,.318)+gauss(t-2.88,.382);
 const close=1-pow(1-u,1.854);
 const y=756;
 const mx=606+65*close,my=588+82*close+6*touch;
 const deepSea='#020739';
 const w=1891+206*close;
 const sky=()=>{
    ground(deepSea);
    stamp(37,mx,my,w,{a:[.459,.786],flat:true});
    const right=mx+.541*w;
    bar(right-416,-1,807,H+2,linear(right-412,0,right-8,0,alpha(deepSea,0),deepSea));
    glow(1549,253,647,ink,.32)
 };
 sky();
 const x=mx+49+323*(1-qout(-.069,1.5,t));
 const r=34+61*(1-qout(-.042,1.12,t))+4*beat;
 const yy=y-r-152*(1-qout(0,.89,t))-34*sin(PI*ramp(.913,2.753,t))-17*s(2.97,4.58,t);
 for(let j=0;j<15;j++){
    const z=fract(j/15+t*.125);
    const a=1.89*j+.56*t;
    const span=52+1133*z**2.63;
    const h=span*(.77+.051*cos(j*.21));
    const c=alpha(j%2?ice:white,(.1+.52*z)*(.56+.4*(1-u)));
    const d=new Path2D();
    d.ellipse(x,yy,span,h,-.39,-.763,.43);L(d,c,.94+z*1.58);
    const v=-.694+.762*fract(a*.63);
    const p=orbitPoint(x,yy,span,h,-.39,v);
    if(j%3===0)spark(...p,z*23,white,.34);else disc(...p,z*5,stock)
 }
 haze(1430,410,756,ice,87,.19*t+T*.041,.98);
 const turn=s(1.42,2.71,t);
 for(let j=0;j<2;j++){
    const a=j?turn:1-turn;
    const dx=j?32:-16;
    push(1469+dx,185+j*304,-.055+.022*sin(t*1.54+j),.823+.159*a);
    say(key,j*2,j*2+1,-254,-108,126,93,white,{face:'I',hit:lemon,stroke:deepSea,w:7.8});
    say(key,j*2+1,j?0:2,0,38,672,154,stock,{hit:lemon,future:ice,stroke:deepSea,w:8.3,anim:'hinge',space:22});
    pop()
 }
 sub(key,1501,679,46,white,{space:236});
 smallWorld(x,yy,r,touch);
 if(glass)FX.tide=[x,H-y,t,.61+.38*touch];
 stillWater(x,y,t,touch,()=>{
    sky();smallWorld(x,yy,r,touch)
 });
 FX.glass=0;FX.melt=0;FX.glow=.193+.087*touch;FX.film=.44
}
function unions(){
 ({96:switching,100:voltage,104:blind,108:dizzy,112:travel,116:era,120:union,124:intoDepth})[key]()
}

