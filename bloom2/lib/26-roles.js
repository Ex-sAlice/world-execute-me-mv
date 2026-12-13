/* 07 • A small theatre made of initials. */
function switchRole(){
 const k=key,t=beatIn(),s0=stress(),u=fraction();
 const g=1-qout(-.05,1.09,t);
 ground(apricot,honey);
 const light=lemon;
 for(let j=-1;j<11;j++){
    const x=j*195;
    const q=176+57*cos(PI*j+2*T);
    const d=new Path2D();
    d.moveTo(x,0);d.lineTo(x+198,0);d.lineTo(x+198,q-17);
    d.quadraticCurveTo(x+95,q+138,x,q);
    d.closePath();
    pen(d,j%2?flush:ruby);
    const le=89+92*(.5+.43*sin(2*T+j));
    line(x+96,q+53,x+96,q+le,midnight,2);
    const p=x+96;
    if(j%2===1)markStroke(p,q+le+36,41,flush,5.96,{dot:.49});
    else seal(p,q+le+53,34,midnight,honey,T,red)
 }
 push(X,Y,.091-.12*u,1+.027*s0);
 bar(-801,-224,1602,211,midnight);
 say(key,0,3,0,-121,1412,149,white,{face:'I',hit:lemon,anim:'wave'});
 const q=1-spring(.19,1.62,t);
 push(0,224+q*82,q*.15);
 bar(-660,-179,1320,358,flush);
 say(key,3,0,0,0,1114,312,stock,{hit:lime,anim:'flip',space:78,time:verse().from+.32});
 pop();
 pop();
 sub(key,X,986,47,midnight,{bar:516,paper:honey})
}
function initials(){
 const role=key===212,t=beatIn(),v=fraction();
 const s0=stress(),active=s(1.48,2.27,t);
 const dark=role?midnight:blue;
 const f=role?apricot:lilacs;
 const hot=role?flush:'#ff4382';
 const a0=role?midnight:night;
 const a1=role?lemon:mist;
 ground(stock);
 const k=sin(t*1.04)*.089;
 const tilt=(.19-.38*active)*(role?-1:1);
 const split=X+(151-302*active);
 push(split,Y,tilt);
 bar(-1452,-831,1452,1700,f);bar(0,-831,1453,1700,dark);
 line(0,-811,0,821,hot,10);
 pop();
 const p=qout(0,1.536,t);
 for(let j=0;j<2;j++){
    const amt=j===0?1-active:active;
    const fg=j===0?a0:stock,bg=j===0?f:dark;
    const x=j===0?split*.5:(W+split)*.5;
    const y=Y+9+54*cos(t*1.91+PI*j);
    const r=275+49*amt;
    const a=-.108+.19*j+.021*cos(T*2);
    const size=.843+.154*amt;
    const direction=j?1:-1;
    if(role){
       const strings=[-202,-132,-52,19,107,201];
       for(const off of strings){
          const q=y-176+71*cos(7*t+off*.18);
          const start=x+off-.53*direction*abs(off);
          line(start,-67,x+off,q,fg,2.1);
          disc(x+off,q,11,hot)
       }
    }else{
       const el=turn=>orbitPoint(x,y,359,r,.091*direction,turn);
       const turn=direction*t*1.41;
       wire(x,y,359,r,.091*direction,fg,1.56);
       const p=el(turn);
       disc(...p,37,hot);
       spark(...p,23,stock,.36,1.4);
       for(let j=0;j<6;j++){
          const q=el(turn+.25+.56*j);
          disc(...q,j+2.85,fg)
       }
    }
    push(x,y,a*(1-.41*amt),size);
    const isM=j===1;
    const w=isM?580:469,face=isM?'B':'R';
    const motion=gauss(t-.55-2*j,.17);
    const accent=j===0?hot:lemon;
    const word=j===0?(role?'S':'F'):'M';
    const fHeight=527;
    fit(face,word,21,39,w,fHeight,accent,{space:0});
    say(key,1+2*j,j===0?2:0,0,14,w,fHeight,fg,{face,hit:hot,anim:'swell',upper:true,comma:false,stroke:bg,w:6.93});
    bar(-140,-392,280,131,fg);
    say(key,2*j,1+2*j,0,-331,176,94,bg,{face:'I',hit:accent,anim:'axis'});
    pop();
    sub(key,x,950,51,fg,{bar:role?263:232,paper:bg,space:203,text:role?(j?'服从':'支配'):(j?'到男':'从女')})
 }
 const z=1+.16*s0;
 const x=split+13*sin(T);
 disc(x,Y,112*z,hot,stock,6);
 if(role){
   push(x,Y,t*.83);
   line(-72,0,72,0,stock,4.63);
   seal(-56,0,37,stock,hot,.23*t,lemon);
   markStroke(56,0,36,stock,5.81,{dot:.61});pop()
 }else{
   pierce(x,Y,70*z,white,11.4,.16-.3*active);
 }
 FX.glass=role?.25:.09;FX.film=.17
}
function whims(){
 const t=beatIn(),u=fraction();
 const a=gauss(t-2.97,.28);
 ground(lilacs,stock);
 const dc=X+87*cos(T*1.9);
 const k=1+.028*stress();
 // Fan of reversible cards. Each bears a different relationship between the signs.
 for(let j=-4;j<=4;j++){
   const delay=abs(j)*.067;
   const p=qout(delay,delay+1.54,t);
   push(dc,1317,turnCard(j,t,p),k);
   move(0,-744+54*sin(t+j)+226*(1-p));
   const c=[stock,blue,flush,midnight,lime][abs(j)];
   const col=j===0?midnight:abs(j)===4?night:stock;
   bar(-291,-392,582,784,c,midnight,5);
   bar(-273,-372,546,744,null,col,1.8);
   for(let d of [-1,1]){
      push(-d*216,-d*305,d===1?0:PI);
      if(j%2)seal(0,0,30,col,c,T*.18,red);
      else markStroke(0,0,29,col,5.2,{dot:.63});
      pop()
   }
   if(j===0){
      seal(0,0,233,deep,stock,.34*T,red);
      markStroke(0,0,133,flush,18,{dot:.38})
   }else{
      const names=['','A','M','P','M'];
      fit('R',names[abs(j)],0,0,351,339,col)
   }
   pop()
 }
 push(X,189,-.067);
 bar(-729,-134,1458,232,midnight);
 say(key,0,3,0,-29,1224,156,stock,{face:'I',hit:lime,anim:'wave'});
 pop();
 const wiggle=gauss(t-3.16,.43)*.07;
 push(X,697,.093-wiggle);
 say(key,3,0,0,0,1666,282,blue,{stroke:stock,w:15,future:'#586fd7',hit:flush,anim:'slice',time:verse().from+.21});
 pop();
 sub(key,X,975,48,midnight,{bar:473,paper:stock});
 FX.split=.53+a*.72
}
function turnCard(j,t,k){return .249*j*k+.184*(1-k)+.09*cos(t*1.73+j*.42)}
function heavens(){
 const t=beatIn(),u=fraction(),s0=stress();
 const change=s(.84,2.58,t),k=1-qout(-.14,1.35,t);
 const seam=2050-2142*change;
 const phi=U*(.16+u*.64);
 for(let side of [0,1]){
    const morning=side===0;
    const dark=morning?midnight:stock;
    const light=morning?honey:night;
    push();
    const cut=new Path2D();
    cut.moveTo(seam-413,-160);
    cut.quadraticCurveTo(seam+211,431,seam+431,1257);
    cut.lineTo(morning?-1057:2642,1301);cut.lineTo(morning?-1057:2642,-197);cut.closePath();
    C.clip(cut);
    if(morning){
       ground(lemon,'#fd9145');
       fanLines(696,496,1764,alpha(honey,.93),t*.16,U,126,2.21,.053);
       disc(695,497,397,honey);
       aureole(695,497,349,t*.11,flush);
    }else{
       ground('#160f47','#172caf');
       starChart(X,Y,1024,591,stock,.04,358,t*.49);
       disc(1281,506,392,pale);
       disc(1401,412,362,night);
       ring(1281,506,429,ice,1.5);
       ring(1281,506,455,ice,1.1,.22*T,1.91*PI+.22*T);
    }
    for(let j=0;j<6;j++){
       const y=797+j*47;
       const a=seq(79,v=>[W*v,y+78*sin(U*(.78*v-.08*t)+j*.68)]);
       const p=path([...a,[W,1100],[0,1100]]);
       pen(p,morning?tone('#ffb233',flush,j/6):tone(blue,black,j/6),light,2.38)
    }
    pop()
 }
 for(let side of [0,1]){
   const hot=side?lemon:flush;
   const c=side?blue:midnight;
   const x=side?1411:509;
   push(x,488,side?.114:-.114);
   const on=side?change:1-change;
   const f=.8+.21*on;
   C.scale(f,f);
   bar(-302,-383,604,153,c);
   say(key,side?2:0,side?3:1,0,-311,side?158:397,103,stock,{face:'I',hit:hot});
   say(key,side?3:1,side?0:2,0,27,743,419,c,{hit:hot,stroke:stock,w:14,anim:'bound',space:44});
   pop()
 }
 sub(key,X,960,52,midnight,{bar:626,paper:stock,space:165});
 FX.film=.43;FX.glow=.14
}
function enter(){
 const t=beatIn(),u=fraction();
 ground('#1e0f3c',night,black);
 const zoom=1+.21*u;
 const x=X+64*sin(.72*t),y=Y+26*cos(1.31*t);
 const f=1-s(2.81,4.12,t);
 for(let j=0;j<18;j++){
   const z=fract(t*.21+j/18);
   const ink=alpha(j%2?pink:ice,.32+.31*z);
   const r=13+1546*z**2.76;
   push(x,y,t*.36+z*.97,zoom);
   bar(-r,-r*.61,r*2,r*1.22,null,ink,z*4.7);
   for(let d of [-1,1]){
      disc(r*d,r*.61,6.5*z,stock);spark(r*d,-r*.61,18*z,stock,.18)
   }
   pop()
 }
 const z=1+.06*A.beat;
 push(x,y,.11*cos(t*.72),z);
 const r=293+49*qout(0,3.17,t);
 rosette(0,0,r,alpha(blue,.73),visitor.lobes,.65,T*.18,1.92,21,T);
 markStroke(0,0,191,flush,18,{dot:.43,glint:1.37});
 pop();
 say(key,0,3,X,192,1094,180,white,{face:'I',hit:lime,stroke:midnight,w:11.71});
 const arrive=qout(.54,2.22,t);
 push(X,759,.061*sin(1.93*t),.146+.854*arrive);
 say(key,3,0,0,0,1477,332,stock,{time:verse().on+.21,hit:pink,anim:'axis',space:58,stroke:midnight,w:12.1});
 pop();
 sub(key,X,981,46,white,{bar:557,paper:night});
 FX.glass=.63;FX.melt=.49*u;FX.glow=.28;FX.film=.71
}
function trance(){
 const t=beatIn(),u=fraction(),k=stress(),f=qout(-.02,1.46,t);
 const first=gauss(wordT(key,1)-.1,.23),second=gauss(wordT(key,3)-.12,.24);
 const turn=s(1.91,2.83,t),throb=first+.96*second;
 // Echo the two stresses with a change of focus. The moving knot recedes.
 const plum='#160e2e',rose='#ffa2c4',gold='#ffe9b5';
 ground('#150d28','#09051c','#1c0c3a');
 glow(1176,437,965,'#50238a',.91);
 const x=656+293*(1-f)-121*turn,y=526;
 const r=548+78*u+32*k;
 rosette(x,y,956,alpha(ice,.46),7,.65,T*.19,1.86,13,T*.11);
 rosette(x,y,1282,alpha(rose,.43),5,.63,-T*.19,1.61,10,T*.21);
 fade(.325+.54*(1-f)+.11*throb,()=>{
    render3d(knot3({p:2,q:5,orbit:.69,tube:.311,lift:.38,twist:5,n:387,m:7,height:.149+.058*A.low,phase:.74*t,torsion:-1.32+t*.51}),
     {x,y,z:r,rx:.3*sin(t*.52),ry:.38*cos(.76*t),rz:-.53*t,pal:'plum',rainbow:.14,threads:91,etch:1.7,duplex:.36,border:.014})
 });
 const w=1136+136*u+49*turn;
 const x0=1986-w+103*(1-f),y0=19-27*u;
 const cx=x0+.587*w,cy=y0+.577*w;
 const mx=cx-63,my=cy-33;
 for(let j=0;j<4;j++){
    const a0=j*1.19+t*(j%2?.42:-.36),r=492+38*j+11*k;
    ring(mx,my,r,alpha(gold,.78),j%2?1.9:3.5,a0,a0+4.81);
    const [ex,ey]=polar(mx,my,r,a0);
    spark(ex,ey,23+17*k,gold,.23,1.39)
 }
 haze(mx,my,1063,rose,151,.116*t+T*.021,1.2);
 // A sliver of colour first, then the sky shows through the ribbon of hair.
 if(f<1)stamp(34,x0-39*(1-f),y0,w,{a:[0,0],ink:'#bb315c'});
 const reveal=()=>{
    stamp(34,x0,y0,w,{a:[0,0],under:[-4,1,'#a22958']});
    glow(cx,cy,116,flush,.24+.52*throb);
    spark(cx,cy,14+45*throb,gold,-.23,1.26);
    spark(cx,cy,9+16*throb,white,.59,1.52);
    const glint=gauss(t-2.94,.39);
    if(glint>.01)spark(x0+.471*w,y0+.32*w,15*glint,white,.22,1.54)
 };
 if(f===1)reveal();
 else{
    const edge=new Path2D();
    edge.arc(cx,cy,44+1281*f,0,U);clip(edge,reveal)
 }
 const ox=486-11*u;
 for(let j=0;j<2;j++){
    const a=j?turn:1-turn,start=j*2;
    const z=.828+.147*a;
    const tilt=-.092+.052*turn+.21*(1-f);
    push(ox+(j?39:-12),308+366*j,tilt,z);
    const col=j?gold:white;
    say(key,start,start+1,-256,-159,209,108,col,{face:'I',hit:rose,stroke:plum,w:8.5});
    line(-121,-142,402,-142,alpha(col,.87),1.86);
    spark(398,-142,12+7*a,col,.11,1.68);
    say(key,start+1,j?0:2,0,42,822,214,col,{hit:rose,anim:'wave',future:ice,stroke:plum,w:9.41,space:19});
    pop()
 }
 sub(key,504,948,49,white,{bar:515,paper:plum,space:253});
 const d=1716*qin(4.02,4.507,t);
 if(d>.4)disc(cx,cy,d,stock);
 FX.glass=.196;FX.melt=.056+.344*(1-f);FX.split=.47+.49*throb;FX.glow=.226+.1*throb
}
function rolePlay(){
 switch(key){
   case 192:return switching(true);
   case 196:case 212:return initials();
   case 200:return whims();
   case 204:return heavens();
   case 208:return switchRole();
   case 216:return enter();
   case 220:return trance()
 }
}

