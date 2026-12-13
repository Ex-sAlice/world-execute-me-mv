/* 01 • An electrical circuit made of punctuation. */
function switchOn(){
 const q=verse(0),u=fraction(),t=beatIn(),on=s(.52,1.05);
 const [sx,sy,sr]=visitor.signed;
 const pg=tone(stock,'#dee7ff',.23*on);
 ground(pg);
 const z=.935+.065*qout(-.45,.2)+.017*u;
 
 push(X,Y,0,z);move(-X,-Y);
 pill(1005,142,448,246,123,tone(pale,aoi,on),aoi,3.8);
 
 const glowT=gauss(B-.923,.17);
 const pushT=gauss(B-1.966,.18);
 const cx=1005+122+204*on;
 // The listener provides the missing contact.
 const entry=qout(-.5,.19);
 const r=mix(visitor.tap?41:min(263,sr),98,entry);
 if(B<.25)fade(1-s(-.09,.29),()=>{
    markStroke(mix(sx,cx,entry),mix(sy,265,entry),r*1.12,flush,12,{glint:1.97,dot:.71})
 });
 disc(cx,265,100+12*glowT,flush);
 sprayCircle(cx,265,199,ramp(.83,1.74),flush,29);
 fade(s(-.49,-.176),()=>{
    say(0,0,1,529,265,793,274,midnight,{face:'R',anim:'axis',reveal:.51,hit:aoi});
 });
 fade(s(.39,.87),()=>{
   say(0,1,2,cx+1,265,130,64,white,{face:'S',anim:'press'});
 });
 if(B<.89)fade(1-s(.12,.63),()=>markStroke(cx,265,65,white,7.72,{part:entry,dot:.26}));
 say(0,2,3,1654,273,277,145,aoi,{face:'I',anim:'press',time:.59,in:.25,reveal:.25});
 // Line two is picked up by the switch itself.
 const chord=s(.98,1.58);
 say(0,3,0,X,664+20*(1-chord),1648,385+9*pushT,aoi,{face:'B',space:2,time:.48,anim:'press',in:.22,future:'#98a9ef',hit:flush,tap:.21,glyph:(g,j,n,cx)=>{
   const q=1-qout(.49+j*.037,1.36+j*.037);
   C.translate(0,q*150);C.scale(1,1-.74*q);C.globalAlpha*=1-q
 }});
 const signal=s(1.096,.43);
 const mid=921-signal*229;
 if(signal>.01){
    for(let j=0;j<103;j++){
       const u=(j+.5)/103;
       const h=(10+67*(.23+visitor.key(j))*(.33+abs(sin(u*8+T*3))))*signal;
       const q=cap(.3+.28*visitor.key(j));
       bar(105+u*1710,mid-h,4,h*2,alpha(ice,q*signal))
    }
 }
 const wire=seq(190,v=>{
   let x=66+v*1788;
   const vib=sin(U*(v*3.6-B*1.49))*(34+22*A.bass)*gauss(v-u,.165);
   const trace=visitor.move(v)[1]*22*gauss(v-u,.13);
   return [x,mid+vib*(1+signal*1.65)+trace]
 });
 const off=cap(u*1.097),p0=round(off*190);
 chain(wire.slice(0,p0+1),flush,5.17);chain(wire.slice(p0),alpha(aoi,.64),1.9);
 disc(...wire[p0],17+6*stress(),flush);
 sub(0,139,997,43,midnight,{align:'left',space:163});
 fit('S',visitor.tag,1777,997,159,19,aoi,{align:'right',space:145});
 for(let j=0;j<9;j++){
   const v=visitor.key(j);
   bar(1447+j*16,991-14*v,5+2*v,12+24*v,aoi)
 }
 pop();
 FX.light=.083*glowT;FX.split=.48+1.13*glowT
}
function protect(){
 const u=fraction(),t=beatIn(),part=stress(),turn=.65*T;
 ground(aoi,lapis);
 const x=1396-17*u,y=383+16*sin(t),r=308+16*part;
 for(let j=0;j<5;j++){
    const l=qout(j*.173,j*.173+.87,t);
    const a=turn+j*2.43;
    const radius=r*(.59+j*.127)*l;
    ring(x,y,radius,j===4?white:ice,max(1,4-j*.7),a,a+U*(1-j*.096));
    const [f,h]=polar(x,y,radius,a);
    disc(f,h,(j%2?4:8)*l,pearl);
    if(j===4)satellites(x,y,radius,47,white,1.79,-turn)
 }
 // Parentheses close around the red line, one at each attack of "protection".
 const lock=s(.49,3.08,t);
 for(let j=0;j<3;j++){
   const a=218+j*57;
   const d=1-qout(.33+j*.72,1.31+j*.72,t);
   push(x,y,-.24*(1-lock)+.08*numeralWave(t+j*.7));
   for(let side of [-1,1]){
      const col=j===0?stock:j===1?ice:stock;
      fade(1-d,()=>type('R',side===-1?'(':')',side*(a+d*200),-18,337+j*40,j!==1?col:null,{w:2.16,stroke:col}))
   }
   pop()
 }
 const coin=1+.13*pulse(wordT(key,-1));
 disc(x,y,198*coin,stock);ring(x,y,213,alpha(stock,.71),1.9);
 markStroke(x,y,133*coin,flush,14,{part:qout(0,1.17,t),glint:1.51,dot:.29,spark:true});
 if(visitor.tap)seal(x,y,183,aoi,stock,turn,null,{w:5.5,outline:2.47});
 
 const lift=13*(1-u);
 say(key,0,1,473,220+lift,798,152,white,{face:'I',hit:lime,anim:'wave'});
 say(key,1,4,454,448,753,167,stock,{face:'S',hit:lime,anim:'round',future:'#859afb',in:.32});
 sub(key,96,628,45,white,{align:'left',time:verse().on+.17});
 const open=qout(.26,1.74,t);
 
 say(key,4,0,X,851,1759,266,white,{anim:'hinge',hit:lime,time:verse().on+.26,in:.35,future:'#7995ed',glyph:(g,j,n,x,v)=>{
   C.translate(0,30*(1-open)*sin(v*4));C.scale(1,.355+.645*open)
 }});
 FX.film=.25;
}
function numeralWave(t){return sin(t*3.2)*.5}
function pieces(){
 const t=beatIn(),u=fraction();
 ground(stock);
 const phase=.12*sin(t*.74);
 const k=140,dx=234;
 // A retreating chequerboard, printed with our two signs.
 push(X,137,-.153+.034*t);
 const scale0=1+.071*cos(t*1.2);
 C.scale(scale0,scale0);
 for(let i=-4;i<=4;i++)for(let j=-2;j<=2;j++){
    const even=(i+j+4)%2===0;
    const x=i*dx+u*263-98,y=j*dx;
    const p=((i+j+33)%4+4)%4;
    const h=3+3*sin(PI*u+i*.43);
    bar(x-1,y-1,dx+1.5,dx+1.5,even?mist:'#e8e9fa');
    if(!even)continue;
    const cr=visitor.key((i+5)*7+j);
    if(cr>.45)seal(x+dx*.5,y+dx*.5,59,'#8998fc',mist,.14*T+i*.13,null);
    else markStroke(x+dx*.5,y+dx*.5,77,alpha(flush,.32),9,{fast:true,dot:.63,signal:false})
 }
 pop();
 // A literal cut through the board.
 const h=542+17*sin(t);
 bar(-6,h,W+12,H-h+9,stock);
 line(-10,h,W+10,h,midnight,3.5);
 push(0,-14*(1-u));
 push(X,255,-.082+.02*t);
 bar(-833,-117,1666,234,midnight);
 say(8,0,3,0,0,1501,185,white,{face:'I',hit:lime,anim:'bound',future:pale,space:20});
 pop();pop();
 const left=181,d=259.8;
 for(let j=0;j<6;j++){
    const a=.33+j*.16;
    const z0=1-s(a,a+.62,t),x=left+(j+.5)*d;
    const hit=pulse(t-a-.61,.21);
    push(x,683-97*z0+hit*14,(-.38+.09*j)*z0+hit*.043);
    const w=d-18;
    bar(-w*.5+13,-151+18,w,315,midnight);
    bar(-w*.5,-151,w,315,j===4?flush:j%2?stock:aoi,midnight,3);
    disc(-w*.5+16,-133,5.6,j%2?midnight:stock);
    disc(w*.5-16,144,5.6,j%2?midnight:stock);
    const link=gauss(B-(j<3?9.95:10.97)-.06*(j%3),.18);
    const ink0=tone(j%2?midnight:stock,j%2?flush:lime,link);
    fit('B','PIECES'[j],0,5,[162,69,153,163,153,168][j]*(1+.075*link),219+16*link,ink0);
    if(link>.21)ring(0,5,138,alpha(ink0,link*.61),1.81);
    pop()
 }
 
 sub(key,X,964,45,midnight,{space:192});
 for(let d of [-1,1])line(X+d*211,964,X+d*774,964,aoi,1.37)
}
function createObject(){
 const t=beatIn(),u=fraction(),accent=stress(key,.11);
 ground(midnight,ink);
 const x=1346+91*qout(0,1.43,t),y=485+14*sin(t*2);
 const rr=433+44*accent;
 ring(x,y,rr,pale,1.41);tickRing(x,y,rr+18,60,ice,2,5,T*.21);
 const k=qout(-.28,1.24,t);
 render3d(knot3({p:2,q:3,orbit:.625,tube:.36,twist:1,phase:.57*t,height:.186+.032*accent,lift:.34,part:.22+.78*k}),
 {x,y,z:(418+22*sin(t)+34*accent)*k,rz:-.58+.52*t,rx:.45+.36*cos(.92*t),ry:.21*sin(T)+1.08*(1-k),pal:'pearl',rainbow:.12,type:inscription('OBJECT  CREATION','B',{style:2,space:66}),count:3,offset:-.11*t,ink:deep});
 redPoint(x-374,y-117,47+16*accent,{sparkle:1.18});
 say(key,0,3,528,167,844,133,white,{face:'I',hit:lime,anim:'wave'});
 say(key,3,4,490,468,816,339,white,{anim:'bloom',hit:lime,future:'#485cdc',time:verse().from+.33});
 sub(key,96,971,46,white,{align:'left'});
 const enter=qout(.68,1.84,t);
 say(key,4,0,631,788,1088,196,stock,{face:'S',future:'#858ff9',hit:lime,time:verse().on+.81,stroke:night,w:4.1,anim:'cast',glyph:(g,j,n,x,t)=>{C.translate(117*(1-enter)*(1-t),26*(1-enter))}});
 keyline(741,971,1804,971,ice,1.67);
 seal(1831,970,24,white,ink,t,flush);
 FX.film=.83;FX.glow=.21;FX.split=.47+accent
}
function fill(){
 const t=beatIn(),u=fraction();
 ground(stock);
 const z=1670+33*sin(T),x=1815-45*u;
 const pos=[x,560];
 const face=[x-z*.28,560-z*.0677];
 const k=s(.28,2.94,t);
 disc(face[0]+74,face[1],357,'#b7c6ff');
 fade(1-s(1.73,2.96,t),()=>halftone(11,...pos,z,{n:119,soft:true,light:'#99aaff',color:deep,shine:.39,amt:1.22}));
 bits(11,...pos,z,{n:136,reveal:.185+.82*u,bg:stock,f:aoi,faint:'#4764dd',melt:(1-k)*.115});
 const end=s(.78,3.24,t);
 // The leading scanline is one physical row of pixels.
 const row=round(end*H*scale)/scale;
 if(row>0){
   push();gate(0,0,W,row);
   stamp(11,...pos,z);
   pop();
   line(1002,row,W,row,flush,3.46)
 }
 const a=1+stress()*.041;
 ring(...face,66*a,flush,2.65);
 ring(...face,79*a,flush,1.73,-T,-T+3.66);
 const [uu,vv]=polar(...face,66*a,2.2);
 redPoint(uu,vv,9,{halo:.71});
 chain([[506,912],[783,912],[uu,vv]],flush,2.6);
 disc(506,912,7,flush);
 markStroke(880,878,87,flush,10,{dot:.27});
 say(key,0,3,488,205,804,171,midnight,{face:'I',anim:'wave',hit:aoi});
 say(key,3,0,476,547,774,396,aoi,{anim:'swell',future:'#9daef3',hit:flush,time:verse().on+.33});
 sub(key,89,871,46,aoi,{align:'left'});
 const v=Math.max(1,ceil(t*3));
 for(let j=0;j<26;j++){
    const n=j%3===0?5.7:1.65;
    bar(97+9.6*j,947,n,45,visitor.key(j+100)<.63?midnight:flush)
 }
 txt(visitor.tag,374,974,23.6,midnight,274,'left');
 FX.crack=.126*(1-k)*A.accent
}
function parameters(){
 const t=beatIn(),u=fraction(),hit=stress();
 ground(lapis);
 const x0=117,dx=1713/14;
 for(let j=0;j<15;j++){
   const x=x0+dx*j,act=gauss(j-u*14,1.62);
   const n=floor((visitor.key(j*37)+.5*act+u)*218)%100;
   const r=16+112*(.21+.67*act)*(.48+.53*visitor.key(j+32));
   const k=u*U+j;
   line(x,70,x,H-83,alpha(ice,.52),1.2);
   bar(x-dx*.32,225-r,dx*.64,r,tone(blue,ice,act));
   disc(x,225-r,7+act*9,act>.42?flush:pale);
   txt(('0'+n).slice(-2),x,225-r-31,21+7*act,stock,41);
   line(x,765,x,832+60*cos(k*.54),alpha(pale,.37),7);
   disc(x,832+60*cos(k*.54),7.44,stock)
 }
 bar(0,225,W,195,midnight);
 say(key,0,1,X,320,1584,141,white,{face:'S',space:27,hit:lime,anim:'axis',future:pale,upper:true});
 const w=1753;
 bar(0,421,W,349,stock);
 say(key,1,0,X,592,w,305,lapis,{anim:'hinge',time:verse().on+.17,hit:flush,future:'#9cadf0',space:7});
 bar(100-4,903,1730,126,lapis);
 sub(key,X,955,49,white,{space:235});
 markStroke(196,947,55,flush,7.1,{dot:.33});
 seal(1701,949,41,stock,lapis,T,flush)
}
function newWorld(){
 const t=beatIn(),u=fraction(),hit=stress();
 ground(stock);
 const p0=1-qout(-.28,1.05,t);
 const r=388+18*sin(2*t)+23*hit;
 const x=1392+25*cos(t*.7),y=500;
 wire(x,y,563,239,-.37,aoi,1.77);
 ring(x,y,r+56,ice,2.11);satellites(x,y,r+74,67,aoi,1.24,.18*T);
 const f=1-s(-.28,2.04,t);
 const label=inscription('WORLD.EXECUTE(ME);','S',{space:-3,style:1});
 render3d(globe3({bands:7,gap:.115+.89*f,drift:.51*t,rise:0,swirl:2*f,length:PI-.74*f}),{
    x,y,z:r+210*p0,rz:-.36-p0*1.07,rx:.25*sin(t),ry:.36*t,pal:'blue',count:2,ink:stock,type:label,offset:-.1*t
 });
 const [u1,v1]=orbitPoint(x,y,563,239,-.37,t*.93+1);
 redPoint(u1,v1,23+hit*13,{halo:.94});
 say(key,0,2,342,190,540,177,midnight,{face:'R',hit:aoi,anim:'axis'});
 say(key,2,4,462,445,741,150,midnight,{face:'I',hit:flush,anim:'wave',future:'#8393df',time:verse().from+.22});
 say(key,4,0,497,720,826,297,aoi,{future:'#99acf1',hit:flush,anim:'press',time:verse().from+.44});
 sub(key,82,966,46,midnight,{align:'left'});
 keyline(580,964,1824,964,midnight,1.57)
}
function simulation(){
 const t=beatIn(),u=fraction(),k=qout(0,1.76,t);
 ground(blue,deep);
 const shift=s(2.7,4.25,t);
 const x=X,y=528+66*(1-u),r=692+shift*349;
 for(let j=0;j<5;j++){
   const v=fract(j*.2+t*.11);
   ring(x,y,r*v**1.37,alpha(white,v),.7+2*v)
 }
 render3d(globe3({bands:7,gap:.25+.29*k,drift:.4*t,swirl:1.63*k,length:PI-shift*2.46,twist:k*1.18}),
 {x,y,z:r,rz:-.36+t*.26,rx:.32+sin(t*.97)*.53,ry:-.41*t,pal:'cyan',count:2,ink:ice,type:inscription('WORLD.EXECUTE(ME);'),offset:-.2*t,whitepoint:-.08});
 ground(alpha(deep,.33));
 say(key,0,4,X,227,1223,172,white,{face:'I',hit:lime,anim:'press',stroke:ink,w:3.25});
 const z=1+.04*stress(key,.184);
 push(X,561,0,1,z);
 say(key,4,0,0,0,1667,327,white,{anim:'axis',hit:lime,future:pale,stroke:ink,w:3.52,time:verse().from+.24});
 pop();
 sub(key,X,908,54,white,{bar:689,paper:midnight});
 const xy=orbitPoint(x,y,782-553*shift,347-301*shift,-.15,1.11*t+2);
 redPoint(...xy,45+22*A.low,{draw:1,power:.19});
 FX.glass=.26*shift;FX.split=.63+shift
}
function current(){
 [switchOn,protect,pieces,createObject,fill,parameters,newWorld,simulation][key>>2]()
}

