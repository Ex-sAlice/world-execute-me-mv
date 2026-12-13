/* 12 • The original covers the whole page only twice. The first time
   the two meet, the second time the holes are large enough to see through. */
function giveThem(){
 const t=beatIn(),p=fraction(),hit=stress(),m=qout(.1,1.27,t);
 ground('#180a29','#5a0e3d',black);
 const z=1+.11*hit;
 push(X,Y,.029*cos(2*t),z);
 for(let i=0;i<12;i++){
    const dist=t-.136*i;
    const f=qout(-1.67,.43,dist);
    const swing=qout(1.38,2.67,dist);
    const k=(i%6)-2.5;
    const l=i>5?1:-1;
    const x=k*269-74*sign(k)*sin(dist*2)*swing;
    const y=l*(211+332*(1-f)+641*swing);
    const a=k*.027+sin(3*i+dist*1.1)*.101+swing*l*1.34;
    const w=112;
    keepsakeFrame(x,y,w,a,i,true);
    const strike=qout(0,.21,dist);
    push(x,y,a);
    for(let d of [-1,1]){
       const level=qout(d===-1?0:.083,d===-1?.12:.264,dist);
       line(-w,-w*d,w*(2*level-1),w*(2*level-1)*d,flush,16)
    }
    pop()
 }
 pop();
 push(X,235,-.056);
 bar(-628,-110,1256,220,midnight);
 say(key,0,4,0,0,1174,162,stock,{face:'I',hit:lemon,anim:'wave',space:-24});pop();
 const y=606-32*m;
 push(X,y,.104-.123*p);
 const glyph=(g,j,n,x,u)=>{move(0,36*sin(u*U+3*t));C.rotate(.17*cos(u*U+3*t))};
 bar(-984,-207,1968,414,red);
 say(key,4,0,0,6,1721,298,white,{hit:lemon,stroke:ruby,w:8,glyph,time:verse().from+.158,anim:'cast',future:midnight,space:17});
 pop();
 sub(key,X,958,49,stock,{bar:702,paper:midnight});
 FX.crack=.061*hit;FX.glow=.186;FX.split=.771+1.6*hit;FX.film=.76
}
function onlyOne(){
 const t=beatIn(),p=fraction(),h=stress();
 ground(black);
 const orbit=s(.04,3.43,t);
 const x=1254-131*orbit,y=472;
 for(let j=0;j<29;j++){
    const f=fract(j/29-.31*t);
    const c=alpha(pink,.39*(1-f));
    line(x-1439*f,0,x-1439*f,H,c,1.76);
    line(x+1439*f,0,x+1439*f,H,c,1.76)
 }
 const z=1908+91*h+218*orbit;
 const x0=x-411,y0=1087;
 // A single type matrix where all the earlier impressions were.
 disc(x,y,458,red);
 const anchor=[0,1];
 stamp(11,x0,y0,z,{a:anchor,ink:ruby});
 if(orbit>.659)stamp(11,x0,y0,z,{a:anchor});else for(let j=0;j<10;j++){
    const yTop=j*117-30;
    const xStart=763+83*noise(t*6,j*38)*(1-orbit);
    const d=cap(1.61*orbit+.62*hash(71+j));
    push();gate(xStart,yTop,1389,117*d+.86);
    stamp(11,x0,y0,z,{a:anchor});pop()
 }
 const a=-.073+.013*sin(t*3.6);
 push(481,313,a);
 bar(-383,-192,766,233,red);
 say(key,0,2,0,-86,623,162,stock,{face:'I',anim:'wave',hit:lemon});
 say(key,2,3,-9,182,786,258,stock,{anim:'swell',stroke:midnight,w:9,hit:pink});
 pop();
 push(X,815,-.042);
 say(key,3,0,7,0,1651,243,red,{stroke:midnight,w:17,anim:'axis',space:36,future:stock,hit:lemon,time:verse().from+.178});
 pop();
 sub(key,482,993,44,stock,{bar:859,paper:midnight});
 FX.crack=.081*(1-orbit);FX.split=.71+.64*h;FX.glow=.114;FX.film=.161
}
function takeBack(){
 const t=beatIn(),p=fraction(),h=stress();
 const k=s(.56,2.5,t),fadeout=qin(2.82,4.12,t);
 const w=2209-196*k+217*fadeout;
 const x=437+112*p,y=569-14*cos(1.8*t);
 const a=x+.235*w,b=y-.064*w*(2/3);
 ground(black);
 const radius=1331*(1-s(.12,3.93,t))+122;
 const front=s(2.97,3.87,t);
 fade(.56+.41*k,()=>{
    halftone(17,a,b,w,{n:149,color:stock,light:'#6333ae',amt:.996,soft:true,
      move:(p,d,w,h)=>{
         const u=s(.03,.73,fadeout+(d.u*.31-.18)*d.coin);
         const f=u*(.78+.56*d.d);
         return [p[0]+566*f*(d.coin-.32),p[1]+719*f*(d.alt-.5),p[2]*(1-u)]
      }})
 });
 // The previous full colour print has rubbed away exactly in the listener's place.
 const height=.667*w;
 if(front<.998){
   push();
   const mask=new Path2D();mask.rect(-18,-21,W+36,H+42);
   mask.moveTo(x+radius,y);mask.arc(x,y,radius,0,U);
   C.clip(mask,'evenodd');
   fade(.96*(1-front),()=>stamp(17,x,y,w,{a:[.265,.564]}));
   pop()
 }
 for(let j=0;j<3;j++){
    const rr=radius+17*j;
    ring(x,y,rr,j?pink:red,j?1.8:7.47,j*.33+t,j*.33+t+U*.916)
 }
 disc(x,y,79,midnight,red,3);
 tickRing(x,y,88,38,white,1.6,4.38,.71*t,1);
 const save=qout(1.54,2.985,t);
 markStroke(x,y,59,red,10,{dot:.48,part:save*(1-fadeout)});
 push(553,187,-.073);
 bar(-483,-106,966,212,ruby);
 say(key,0,4,0,0,844,149,white,{face:'I',hit:lemon,anim:'press'});
 pop();
 push(X,825,-.066+.027*sin(t*.97));
 say(key,4,5,-529,0,576,245,white,{stroke:midnight,w:11,hit:lemon,anim:'axis',time:verse().from+.39});
 say(key,5,0,362,0,959,284,flush,{stroke:midnight,w:14,hit:white,future:pink,anim:'swell',time:verse().from+.39});
 pop();
 sub(key,1468,129,46,midnight,{bar:647,paper:stock});
 FX.split=1.117+1.169*h;FX.crack=.14*fadeout;FX.glow=.11;FX.light=.091*gauss(t-3.11,.215)
}

function cages(){
 const t=B-376,h=stress(),v=qout(2.56,3.25,t);
 const back='#130922';
 ground(back);
 const x=960-438*v;
 for(let i=0;i<12;i++){
   const p=fract(i/12+.26*t);
   const r=1291*p+.371;
   const c=alpha(ruby,sin(PI*p));
   dragbox(X-r,Y-r*.683,2*r,1.366*r,c,false,3.4)
 }
 const w=1450-649*v,ht=682+77*v;
 const air=s(.36,1.951,t);
 const w1=w-37;
 for(let j=0;j<=1;j++){
   if(j===1&&!v)continue;
   const xx=j?X+438+W*(1-v):x;
   const col=j?ice:flush;
   const d=j?1:-1;
   const q=qout(-.136,1.311,t-2.787*j);
   const top=j?4:0,sec=j?6:3;
   push(xx,Y-35,d*(.038+.031*sin(t)),1+.031*h);
   const wide=w+129*(1-q);
   bar(-wide/2,-ht/2,wide,ht,midnight);
   dragbox(-wide/2,-ht/2,wide,ht,col,true,6.91);
   push();gate(-wide/2,-ht/2,wide,ht);
   if(j===0){
     stamp(14,0,37,1214-277*v,{ink:'#580e3d',r:.134*sin(t*.63)})
   }else{
     markStroke(0,-36,312,ink,51,{dot:.46,spark:true})
   }
   const stop=qout(.91,2.173,t-j*2);
   for(let i=-4;i<=4;i++){
      const x=w*.127*i;
      const y=-523+901*(1-stop)*(i%2?1:-1);
      bar(x-10,y,20,1057,col)
   }
   pop();
   const mw=j?w1*.74:w1*.851;
   bar(-mw*.55,-261,mw*1.1,201,col);
   say(key,top,sec,0,-161,mw,153,midnight,{face:'I',hit:j?ink:white,anim:'wave',time:verse().from+2.487*j});
   say(key,sec,sec+1,0,127,w1*.934,246,stock,{hit:lemon,anim:'bound',future:j?pale:pink,
        time:verse().from+.073+j*2.59,stroke:midnight,w:11});
   pop()
 }
 sub(key,X,956,48,white,{bar:814,paper:midnight});
 FX.glow=.143;FX.crack=.042*h;FX.split=.83+.88*h
}
function ah(){
 const t=wordT(key,-1),p=ramp(-.046,2.93,t);
 const a=gauss(t-.039,.146),b=gauss(t-1.03,.144),c=gauss(t-1.966,.141);
 const hit=max(a,b,c);
 const f=1-qout(-.03,1.83,t);
 const out=qin(2.37,2.91,t);
 ground('#480730',black);
 const y=496+127*f;
 const x=960;
 const size=1+.061*hit+f*.6;
 for(let i=0;i<34;i++){
    const u=U*i/34+.143*t;
    const g=i%2?-1:1;
    const r=282+406*hash(733+i);
    const d=.031+.031*hash(541+i);
    const r0=polar(x,y,r*.21,u);
    const r1=polar(x,y,1463,u+d);
    const r2=polar(x,y,1554,u-d*2);
    poly([r0,r1,r2],i%3?ruby:'#bf103d')
 }
 const z=1474+464*p+278*f+223*hit;
 const u=1+.074*sin(t*3.21);
 for(let i=3;i>0;i--){
   const r=z+i*283;
   stamp(13,x,y+44*i,r,{ink:i===1?flush:i===2?pink:ruby})
 }
 // Open the A and H out like the two halves of a hinged plate.
 const a0=415+418*qout(-.096,1.22,t)-164*pow(p,1.5);
 for(let d of [-1,1]){
   const ch=d===1?'H':'A';
   push(X+d*a0,555,.21*d*(1-p),size);
   fit('B',ch,0,0,568,858,stock,{stroke:midnight,w:11});
   pop()
 }
 const dy=176*(1-p);
 stamp(13,x,y+61,z,{under:[0,11,black]});
 // The empty outline of the point is all she has left.
 const [sx,sy]=inHands(x,y+61,z);
 ring(sx,sy,.018*z+hit*7,red,3.2);
 ring(sx,sy,.022*z+hit*7,ruby,1.43);
 const q=.93+.137*hit;
 push(X,774,.047*cos(3*t),q);
 say(key,7,0,0,0,501,265,red,{face:'I',upper:true,anim:'swell',stroke:white,w:13,hit:lemon});
 pop();
 sprayCircle(x,y,764,fract(.981*t),stock,66,55,1.71);
 sub(key,X,987,44,stock,{bar:779,paper:midnight});
 FX.split=1.83+1.33*hit;FX.glow=.236;FX.light=.174*hit+.41*out;FX.glass=.17+.083*hit;FX.film=.61
}
function finalRefrain(){
 switch(key){
    case 352:return refrain(false,3);
    case 356:return giveThem();
    case 360:return refrain(true,3);
    case 364:return onlyOne();
    case 368:return takeBack();
    case 372:return runWord(true);
    case 376:return wordT(key,-1)<-.038?cages():ah()
 }
}

