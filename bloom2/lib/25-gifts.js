/* 06 • Natural history. Between the plant and the god, the scale changes.
   The question of what a thing may give to another stays the same. */
const violet='#7936df',lilacs='#e4dfff',jade='#008f79',whey='#edffed',apricot='#ffb648',honey='#fff5d2',ox='#450330';
function leaf(x,y,w,a,c,f=white){
 push(x,y,a,w*.01);
 pen('M0 0C3-63 72-80 127-47C118-1 39 34 0 0Z',c);
 brush([0,0,48,-26,93,-32,126,-47],f,1.13);
 for(let j=0;j<6;j++){
    const t=j/6;
    let [x,y]=atC([0,0,48,-26,93,-32,126,-47],.13+t*.74);
    brush([x,y,x+8,y-12,x+11,y-18,x+17,y-31*(.51+.47*sin(t*PI))],f,.74);
    brush([x+3,y,x+12,y+3,x+18,y+4,x+23,y+21*sin(t*PI)],f,.77)
 }
 pop()
}
function cartouche(x,y,r,f,k,n=1){
 push(x,y,-.14);
 for(let j=0;j<28;j++){
    const a=j*U/28;
    disc(...polar(0,0,r*.86,a),r*.171,f)
 }
 disc(0,0,.91*r,f);
 ring(0,0,r*.876,k,2);
 ring(0,0,r*.794,k,1.14);
 fit('I',String(n).padStart(2,'0'),0,-3,r*1.04,r*.76,k,{space:-13});
 pop()
}
function aubergine(){
 const t=beatIn(),u=fraction(),p=stress();
 const cx=552-74*u,cy=547;
 ground(lilacs,'#fcecf3');
 for(let j=0;j<15;j++){
    const y=H*(j/13-.027);
    const q=seq(83,v=>[W*v,y+53*sin(U*v*1.96+t*1.27+j*.17)]);
    chain(q,alpha(violet,.23),1.71)
 }
 const k=spring(-.11,1.61,t),r=414+17*sin(2.41*t);
 disc(cx,cy,r,violet);
 ring(cx,cy,r+9,night,2.14);
 let phase=.141*t+.056*cos(2*t);
 radialText('S','Solanum melongena    /    Solanum melongena    /    Solanum melongena    /    ',cx,cy,r+42,30,midnight,phase,U,{space:65});
 satellites(cx,cy,r*.927,28,lemon,1.37,.18*T);
 push(cx,cy,-.184+.138*sin(t*2.1));
 const w=(778+68*p)*(.58+.42*k);
 stamp(21,7,17,w,{ink:night});
 stamp(21,0,0,w,{ink:'#241368',paper:'#ffecfe'});
 const f=qout(.33,1.38,t);
 fade(1-f,()=>stamp(21,0,0,w));
 const rr=1-qout(2.04,3.76,t);
 spark(171,67,47+38*rr,lemon,.14,1.29);
 spark(156,-7,19,white);
 pop();
 push(1442,500,-.124+.06*sin(t));
 bar(-383,-306,741,192,stock);
 say(key,0,3,-13,-217,655,118,midnight,{face:'I',hit:violet,anim:'round'});
 say(key,3,0,-29,106,853,362,violet,{future:'#aa7ee8',hit:flush,anim:'wave',stroke:stock,w:15.1,time:verse().on+.16});
 sub(key,0,426,52,midnight,{bar:562,paper:stock});
 pop();
 cartouche(942,179,107,lemon,night,1);
 const pos=polar(cx,cy,r-.5,U*(u+.179));
 redPoint(...pos,31+4*p,{draw:1});
 FX.glow=.13
}
function chemicals(k=0){
 const t=beatIn(),q=fraction(),hot=stress();
 const tomato=k===1;
 const a=tomato?flush:violet,c=tomato?jade:lime,base=tomato?whey:night,col=tomato?midnight:stock;
 const z=tomato?-1:1;
 ground(base);
 const x=tomato?1518:429;
 const px=tomato?326:1599;
 const y=461+32*sin(.72*t);
 const r=216+24*A.beat,xi=1-qout(-.14,1.31,t);
 const a0=tomato?-.06:-.22;
 const start=x+z*48,tar=px-51*z;
 const v=[start,y,695+251*z,613-321*z,1198-256*z,515+291*z,tar,493];
 const R=422+475*xi;
 for(let j=0;j<2;j++){
   const ph=j*.41+T*.6;
   ring(x,y,r+29*j,c,2.1,ph,ph+4.92);
   tickRing(x,y,r-21+53*j,48,c,1.5,5,-1.41*ph,.86)
 }
 disc(x,y,r-18,stock);
 stamp(tomato?22:21,x,y,R,{r:a0+.19*sin(t*1.65),ink:tomato?'#c60724':null,paper:tomato?'#ffffea':null});
 const energy=qout(.38,1.91,t);
 const bubbles=[];
 for(let j=0;j<4;j++){
    const edge=(j-1.5)*65;
    const curve=v.map((b,i)=>i%2?b+edge+(i===5?edge*.3:0):b);
    const rise=qout(-.05,.88,t);
    const path=seq(46,v=>atC(curve,v),0,rise);
    chain(path,alpha(c,.43),2.32);
    for(let l=0;l<8;l++){
       const p=fract(.97*t+j*.21-.133*l);
       if(p>rise)continue;
       const [x,y]=atC(curve,p),size=(.7+.41*hash(j*36+l))*sin(PI*p);
       if(l%2===1&&j%2===1)bubbles.push([x,y,size]);
       else disc(x,y,2+7.9*size,j%2?c:a)
    }
 }
 for(let [x,y,h] of bubbles){
    const r=42*h;
    disc(x,y,r,a,col,1.6);
    if(r>4)spark(x,y,r*.54,white,T*.53,.94)
 }
 for(let j=0;j<6;j++){
   const q=j*U/6;
   const radius=154+.11*r+67*sin(t*.37+j);
   const [x1,y1]=polar(px,487,radius,q+t*.44);
   leaf(x1,y1,52+18*sin(j+T*2),q+T*.13,c,base)
 }
 disc(px,487,171,col);
 markStroke(px,487,113,tomato?white:flush,15,{dot:.46});
 ring(px,487,176+hot*11,a,3.46);
 const index=tomato?5:6;
 say(key,0,index,X,131,tomato?1206:1436,133,col,{face:'I',anim:'wave',hit:tomato?flush:lime,stroke:base,w:6.74});
 push(X,812,tomato?.059:-.064);
 const width=tomato?1689:1475;
 say(key,index,0,0,0,width,223,a,{stroke:base,w:18,hit:tomato?midnight:lime,future:tomato?'#d6797e':'#8554d2',anim:'bound',space:23,time:verse().from+.39});
 pop();
 sub(key,tomato?1420:507,979,46,col,{bar:648,paper:base,space:154});
 FX.split=.41+.55*A.accent
}
function tomato(){
 const t=beatIn(),z=1+.084*stress(),u=fraction();
 ground(whey);
 const x=X,y=594;
 for(let i=0;i<7;i++){
    const px=208+i*248;
    const r=93+7*sin(T*2+i*.8);
    line(px,0,px,1080,alpha(jade,.27),1.5);
    for(let j=-1;j<=1;j+=2){
       let l=cap(.91+sin(t*2.13+i*1.8)*.18);
       const a=wrap((i*11)*.37+.7*t,U);
       leaf(px,y+j*272,r*l,a,jade)
    }
 }
 push(X,196,-.06);
 bar(-588,-114,1176,203,midnight);
 say(key,0,3,0,-17,1003,147,white,{face:'I',hit:lemon,anim:'wave'});
 pop();
 const left=102,tw=284,h=367;
 const list='TOMATO';
 for(let j=0;j<6;j++){
   const token=j<2?0:j<4?1:2;
   const age=syll(key,3+token);
   const k=gauss(age,.143),arr=s(-.18,.03,age);
   const w0=1-spring(.04+j*.104,.9+j*.104,t);
   const xx=left+tw*(.5+j),yy=y-47+44*sin(.84*t+j*.82);
   if(j===1||j===5){
      const r=152+13*k;
      push(xx,yy-35*k,0);
      stamp(22,0,0,2*r,{r:.09*sin(3*T+j)+.13*j*(1-arr),ink:j===1?'#12349c':'#df1227',paper:j===1?'#e4eaff':'#fff3d9'});
      if(j===1)fade(arr,()=>stamp(22,0,0,2*r,{r:.09*sin(3*T+j)+.13*j*(1-arr),ink:'#df1227',paper:'#fff3d9'}));
      if(k>0)spark(48,38,17*k,stock);
      pop()
   }else{
      fit('B',list[j],xx,yy,tw*.87,h*(1+.097*k),tone(jade,midnight,arr),{r:-.134*cos(j+t)*w0})
   }
 }
 const path=[86,795,318,993,1406,584,1852,792];
 lineC(path,jade,3.1);
 for(let j=0;j<17;j++){
   const q=j/16;
   let [x,y,angle]=deviate(path,q);
   leaf(x,y,39+17*sin(1.6*T+j),angle-(j%2?1:-1)*.56,jade,stock)
 }
 redPoint(...atC(path,u),17+11*A.beat,{sparkle:1});
 cartouche(1675,178,117,flush,stock,2);
 sub(key,X,956,51,midnight,{space:194,bar:587,paper:whey})
}
function kitten(){
 const t=beatIn(),u=fraction(),hot=stress();
 ground(apricot,lemon);
 for(let j=0;j<11;j++){
   const d=j*274-339+(t*39)%274;
   const z=[d,-37,d-146,411,d+387,767,d+66,1161];
   brush(z,alpha(orange,.47),32+.8*j,.31,17)
 }
 const cx=1394+37*cos(t*1.56),cy=559+18*sin(t*2.27);
 const scale=.9+.118*spring(-.113,.86,t);
 push(cx,cy);
 disc(0,0,437,stock);
 ring(0,0,464,midnight,3.3);
 for(let j=0;j<4;j++){
    const u=.6*T+j*PI/2;
    spark(...polar(0,0,463,u),21+sin(T*3+j)*6,midnight,T*.3)
 }
 const r=-.073+.071*sin(1.47*t);
 stamp(23,11,0,856*scale,{r,under:[11,14,midnight]});
 for(let j=0;j<5;j++){
    const a=j*.41-1.45;
    line(...polar(148,-215,108,a),...polar(148,-215,142+37*hot,a),flush,4.6)
 }
 papillon(267+72*cos(2.14*t),-303+44*sin(3*t),131,.4+sin(T*3)*.47,flush,stock,.84);
 pop();
 push(512,481,-.13+.027*sin(1.74*t));
 bar(-393,-361,789,166,midnight);
 say(key,0,3,0,-289,689,109,stock,{face:'I',anim:'bound',hit:lemon});
 say(key,3,4,0,-10,833,287,blue,{hit:flush,future:lapis,stroke:stock,w:12.17,anim:'bound',time:verse().on+.26,space:12});
 say(key,4,0,0,271,614,233,midnight,{hit:flush,stroke:stock,w:13.81,anim:'axis',time:verse().on+.68});
 pop();
 sub(key,577,963,47,midnight,{bar:612,paper:honey});
 cartouche(934,168,97,midnight,stock,3);
 FX.light=.085*hot
}
function purr(){
 const t=beatIn(),u=fraction(),p=stress();
 const k=gauss(wordT(key,3)-.14,.61),r=423,ink=midnight;
 const x=456+12*u,y=544+10*sin(1.9*t);
 const arrive=1-qout(-.03,1.38,t);
 ground(honey,apricot);
 // Take the last picture of the cat home. Its purr travels from the
 // point where their cheeks touch, through the type on the other page.
 const cx=x+99,cy=y+116;
 for(let j=0;j<16;j++){
    const ph=fract(t*.473-j/16),a=192+1361*ph;
    const col=alpha(flush,.794*(1-ph));
    ring(cx,cy,a,col,1+8.8*(1-ph),-.991,.71);
    spark(...polar(cx,cy,a,.423*sin(j*2+T)),31*ph,col,.34*t)
 }
 push(x,y,-.021+.028*sin(t*1.047)+.16*arrive,1-.167*arrive);
 disc(0,0,r+12,stock,ink,3.5);
 for(let j=0;j<3;j++){
    const a=.391*t+U*j/3;
    ring(0,0,r+33,ink,3.1,a+.17,a+1.81);
    const [px,py]=polar(0,0,r+33,a);
    spark(px,py,26+9*p,flush,-.52*t,1.27)
 }
 for(let j=0;j<12;j++){
    const a=.38*t+U*j/12;
    const [px,py]=polar(0,0,r+21,a);
    disc(px,py,3.57,blue)
 }
 disc(0,0,r,lemon);
 // Leave the very tips of the horns outside the circular trim.
 const trim=new Path2D();
 trim.arc(0,0,r,0,U);trim.rect(-347,-524,694,332);
 clip(trim,()=>{
    const w=886+47*u+21*k;
    stamp(33,1,4-14*k,w,{under:[5,5,blue]});
    const cx=.112*w,cy=.131*w-14*k;
    const blink=gauss(t-.47,.26)+gauss(t-2.31,.51)+gauss(t-3.96,.41);
    spark(-.047*w,-.025*w-14*k,22*blink,white,.14,1.41);
    if(k>.003){
       for(let j=0;j<3;j++){
          const a=-.687-j*.35,rr=112+j*11;
          line(...polar(cx,cy,rr,a),...polar(cx,cy,rr+36*k,a),alpha(flush,k),6*k)
       }
    }
 });
 pop();
 sub(key,1392,955,47,ink,{bar:768,paper:stock});
 push(1381,184,-.051);
 say(key,0,3,0,-30,855,133,ink,{face:'I',hit:flush,anim:'bound',stroke:honey,w:9.9});
 say(key,3,4,0,240,902+46*k,233,flush,{hit:aoi,stroke:stock,w:11,space:19,anim:'wave',time:verse().from+.41,
   glyph:(g,j,n)=>{move(0,(8+15*k)*sin(t*22+j*1.6));C.rotate(.061*k*cos(t*32+j))}});
 pop();
 push(1380,717,.044,1,qout(.42,.84,t));
 bar(-501,-117,1002,234,ink);
 say(key,4,0,0,-7,923,156,white,{face:'S',hit:lemon,future:'#a2a9ff',time:verse().from+.81,anim:'round'});
 pop();
 FX.split=.39+.57*k;FX.melt=.072*k
}
function aureole(x,y,r,a=0,f=lemon){
 push(x,y,a,r/500);
 for(let j=0;j<3;j++){
    const q=446+j*27;
    ring(0,0,q,f,1.62);
    satellites(0,0,q,72,f,1.12,a*.2+j*.43)
 }
 fanLines(0,0,693,f,a,U,174,1.82,.738,(v,j)=>.856+hash(152+j)*.17);
 for(let j=0;j<12;j++){
    const a1=U*j/12-.51*PI;
    const z=j%3===0?12.3:7.2;
    const p=polar(0,0,475,a1);
    disc(...p,z,f);ring(...p,z+4.57,f,1.23)
 }
 pop()
}
function divinity(){
 const t=beatIn(),u=fraction(),n=stress();
 const v=qout(-.062,1.612,t),b=1+.03*n;
 const x=X,y=556;
 ground(black,'#0a113c','#151869');
 const r=298+163*v;
 glow(x,452,934,orchid,.74);
 const ll=1+.031*A.beat;
 fanLines(x,452,1436,alpha(ice,.26),t*.038,U,269,1.55,.11,(v,i)=>.54+.61*hash(i+90));
 aureole(x,494,r,.161*t,lemon);
 haze(x,y,1201,white,169,.13*t+T*.018,1.37);
 const wn=1668+61*v;
 const z=qout(.61,1.67,t);
 const w=(1081-254*z+27*u)*(1+.011*n);
 const yp=564+11*sin(t*.98);
 say(key,4,0,X,595,wn,548,white,{face:'R',upper:true,space:173,anim:'press',hit:lemon,stroke:ink,w:8.42,time:verse().on+.46,in:.42,
   glyph:(_,j)=>{move((j-1)*34,0);if(j===1)C.scale(1.19,1.174)}});
 const roll=-.012*sin(1.24*t);
 stamp(13,X,yp,w,{r:roll,under:[-3,7,ink]});
 const [px,py]=inHands(X,yp,w,roll);
 const drop=1-pow(1-ramp(-.046,2.902,t),1.69);
 const flight=[-40,601,573,1066,626,py-153,px,py];
 const land=gauss(t-3.04,.149);
 const [sx,sy]=atC(flight,drop);
 if(t<3.04)fade(1-s(2.12,3.04,t),()=>threadTail(flight,drop,.24,flush,3.9));
 smallWorld(sx,sy,w*.025+6*land+1.67*n,.19+.77*land);
 push(X,119);
 say(key,0,4,0,3,1127,134,stock,{face:'I',hit:lemon,anim:'press',stroke:midnight,w:9});
 pop();
 sub(key,X,992,48,midnight,{bar:572,paper:lemon});
 FX.light=.29*pulse(t,.19);FX.film=.91;FX.glow=.332
}
function proof(){
 const t=beatIn(),u=fraction(),k=stress();
 ground(stock);
 const x=1040,y=488;
 const w=1742;
 const v=s(-.16,.95,t);
 const cc=midnight;
 // A word-sized piece of evidence. The geometry is printed at the listener's
 // aspect ratio; the input never needs to look like a handwriting sample.
 say(key,0,3,X,163,1104,128,midnight,{face:'I',hit:flush,anim:'wave'});
 const z=1+.27*(1-v);
 push(X,496,0,z);
 say(key,3,4,0,-9,w,418,aoi,{anim:'bloom',hit:'#3847ec',future:'#acc0fa',space:44});
 pop();
 const p=qout(.79,3.03,t,1.68);
 if(visitor.tap){
    fade(p,()=>{
      disc(x,y,207,flush,stock,11);
      tickRing(x,y,182,72,stock,2.71,5,T*.14);
      radialText('S','YOU    WERE    HERE      /     YOU    WERE    HERE      /     ',x,y,138,26,stock,-.133*T);
      markStroke(x,y,126,white,13,{dot:.39,spark:true})
    })
 }else{
    const r=min(635,204/(visitor.high*.5+.001));
    markStroke(x,y-1,r,stock,51,{part:p});
    markStroke(x,y-1,r,flush,31,{part:p,glint:1.34,ghost:.23});
 }
 push(X,807,-.015);
 bar(-751,-88,1502,176,midnight);
 say(key,4,0,0,-11,1346,118,stock,{face:'I',hit:lemon,anim:'wave',future:pale,time:verse().on+.86});
 pop();
 sub(key,X,981,49,aoi,{space:248});
 line(89,980,428,980,aoi,1.64);line(1493,980,1832,980,aoi,1.64);
 FX.light=.18*pulse(t,.094)
}
function offerings(){
 switch(key){
   case 160:return aubergine();
   case 164:return chemicals();
   case 168:return tomato();
   case 172:return chemicals(1);
   case 176:return kitten();
   case 180:return purr();
   case 184:return divinity();
   case 188:return proof()
 }
}

