/* 09 • Cleaning out the holes in a word. The eraser is a perforated strip.
   On the next downbeat the traces of the deletion become indecision. */
function deletion(){
 const t=beatIn(),p=fraction(),h=stress();
 ground('#10154a',black);
 const theta=-.072+.112*p,sw=1-qout(0,.63,t);
 push(973,536,theta,1+.08*sw);
 for(let j=-6;j<=6;j++)line(-1293,j*92,1293,j*92,'#2a2d54',1.76);
 for(let j=0;j<2;j++){
   const y=j?207:-87,wd=j?1605:1516,ht=263;
   const start=verse().words[3+j].on;
   const obj=wordCloud('B',sung(key,3+j,4+j).toUpperCase(),186,31,19);
   const m=s(.05,.64,t),v=B-start;
   const level=u=>s(.24,.796,u);
   const phase=s(-.09,.136,v);
   const real=cap((v-.054)/1.059,0,1);
   const tint=j?pink:ice;
   const dx=(real-.5)*wd;
   fade(m,()=>{
      // The unerased side is still metal. The other consists of dislodged bits.
      push();gate(dx,y-178,wd+165,364);
      say(key,3+j,4+j,0,y,wd,ht,tone(tone('#404d84',tint,.51),stock,phase),{anim:'soft',hit:tint,space:19});pop();
      if(v>0)migrating(obj,0,y,wd,ht,(a,x,y0)=>{
         const life=real-a.u;
         if(life<-.013)return null;
         const f=cap(life*(.92+a.q*.26)),m=s(0,.73,f);
         const k=.73+.34*a.m;
         const d=f*a.m*(j?.52:1);
         return [x-(244+421*a.seed)*f-61*f*sin(U*a.m+12*f),y0+(j?1:-1)*d*(249+297*a.seed)+211*f*(a.q-.5),k*(1.02-.68*m),a.seed<.47?0:a.seed<.74?1:a.seed<.92?2:3]
      },[tint,white,'#454688',flush],1.15,true);
      if(real>.002&&real<.993){
        bar(dx-12,y-156,20,312,stock);
        for(let c=0;c<21;c++)disc(dx-2,y-147+14.7*c,4.87,black);
        spark(dx,y+124*cos(9*v),51,pink,.23,1.98)
      }
   })
 }
 pop();
 push(954,137,.011);
 say(key,0,3,0,0,1044,167,white,{face:'I',hit:red,anim:'off'});
 pop();
 sub(key,X,988,47,ice,{space:261});
 FX.crack=.093*h;FX.glow=.067;FX.split=1.1+h
}
function possible(){
 const t=beatIn(),u=fraction(),h=stress(),m=s(1.72,2.14,t);
 const back='#161258';
 ground(back);
 for(let j=0;j<2;j++){
    const b=t-j*1.97;
    const over=qout(-.12,.75,b);
    const hop=gauss(.98-b,.17)+gauss(1.48-b,.188);
    const x=491+934*j,y=Y-35-24*hop;
    push(x,y,(j?.061:-.061)*(.63+.58*cos(b*2.31)));
    for(let i=-2;i<=2;i++){
       const q=(i+fract(.34*t))*576-292;
       const s=1-abs(q)/1010;
       if(abs(q)>929)continue;
       fit('R','?',0,q,448,557,null,{stroke:alpha(ice,.27+.47*s),w:2.83})
    }
    const ink=j?midnight:stock;
    const col=j?stock:deep;
    const ready=j?(.213+.787*over):1;
    const ratio=.84+.16*over;
    fade(ready,()=>{
       push(0,0,0,ratio);
       const stroke=j?blue:ice;
       const sh=84*(1-over);
       bar(-413,-339,826,232,col,ink,2.71);
       say(key,j*2,j*2+1,0,-218+sh,622,167,ink,{face:'I',anim:'wave',hit:j?flush:aqua});
       for(let k=0;k<6;k++){
          const u=hash(348+k),v=hash(198+k),z=hash(1927+k);
          const pos=(k-2.5)*118;
          line(pos,-101,pos,6+61*hop,stroke,1.61);
          disc(pos,6+61*hop,4.5,stroke)
       }
       const yy=100+54*hop;
       bar(-439,yy-146,878,329,ink,col,2.31);
       say(key,j*2+1,j*2+2,0,yy+19,819,261,col,{hit:j?ice:flush,anim:'hinge',in:.128,space:9});
       pop()
    });
    pop()
 }
 line(X,0,X,1080,ice,1.63);
 const q=(1-m)*.87*PI-.49;
 const yy=201+597*u;
 disc(X,yy,88,flush);
 fit('R','?',X,yy,71,123,stock,{r:q});
 sub(key,X,968,47,white,{paper:midnight,bar:896});
 FX.split=.89+.94*h;FX.glow=.14
}
const halfHeart='M0 374C-37 300-308 162-363-48C-431-318-105-413 0-178Z';
function crackedHeart(x,y,r,gap,col1,col2,twist=0){
 push(x,y,twist,r/382);
 for(const d of [-1,1]){
    push(gap*d,0,d*gap/701,-d,1);
    pen(halfHeart,d===-1?col1:col2);
    pop()
 }
 pop()
}
function disheartened(){
 const t=beatIn(),h=stress();
 const f=qout(1.146,2.73,t,2.41),part=s(.89,1.97,t);
 const gap=14+1365*f;
 ground(black,'#251751');
 // The rift opens on "leave me". Start the push only after the gap clears
 // her eyes; the two highlights travel in the same direction as the music.
 if(f>.0001){
    const breathe=swing(1.46,4.11,t);
    const width=2056+101*breathe,eye=361-34*breathe;
    const x=X-.039*width,y=eye;
    stamp(35,x,y,width,{flat:true});
    bar(0,0,W,273,linear(0,0,0,273,alpha(night,.47),alpha(ink,0)));
    bar(0,693,W,H-692,linear(0,693,0,984,alpha(ink,0),night));
    const light=(a,b,r,q)=>{
       const x1=x+(a-.5)*width,y1=y+(b-.5)*width*2/3;
       const g=gauss(t-q,.256);
       glow(x1,y1,r*2.63,ice,.231+.39*g);
       spark(x1,y1,r*(.13+.89*g),white,.19,1.49)
    };
    light(.362,.562,33,2.09);light(.693,.549,29,3.05);
    // Draw the two leaves in front. Their sloped inner edges are the
    // intersections of the moving cut with the top and bottom trim.
    if(f<.89){
       const a=-.095+.16*t,d=(1+1401*f)/cos(a);
       const mask=linear(0,0,0,H,black,'#251751');
       for(let side of [-1,1]){
          const edge=v=>X+side*d+(533-v)*tan(a);
          const x0=X+side*(W+4);
          poly([[x0,-1],[edge(-1),-1],[edge(H+1),H+1],[x0,H+1]],mask)
       }
    }
 }
 for(let i=7;i>=0;i--){
    const r=432+72*i+20*A.bass;
    const col=tone('#e61558','#371559',i/6.8);
    const c=i===0?flush:i%2?black:col;
    crackedHeart(X,558,r,gap,c,i?c:'#ff6187',-.16+.14*t+.076*i)
 }
 const x=X+(-29+31*cos(1.54*t))*(1-part);
 push(x,266-157*part,-.064+.043*part);
 say(key,0,5,0,0,1384-59*part,177-53*part,stock,{face:'I',anim:'bound',strength:.67,hit:lemon,stroke:midnight,w:11});
 pop();
 const deform=(p,j,n,c,v)=>{
    const y=(v-.5)*2,side=sign(y);
    const fall=qout(1.34,2.4,t-j*.035);
    const drop=gauss(syll(key,5+min(2,floor(j/4))),.21);
    move((31-10*drop)*side*fall,(abs(y)*27-12)*fall+16*drop);
    C.rotate((.063+.057*drop)*fall*side)
 };
 say(key,5,0,X,602+237*part,1658-92*part,264-106*part,stock,{stroke:midnight,w:13,hit:flush,anim:'cast',glyph:deform,time:verse().from+.43,future:ice,space:13});
 sub(key,X,944+59*part,47,white,{bar:840,paper:midnight});
 FX.split=(1.18+1.04*h)*(1-.68*f);FX.glow=.09;FX.etch=.49
}

/* A pointed arch made with two compass arcs. Smaller copies reflect the
   larger window, until even the tracery looks like a row of parentheses. */
function lancet(width,dy,base=1360){
 const w=width/2;
 const d=new Path2D();
 d.moveTo(-w,base);
 d.lineTo(-w,dy);
 d.arc(w,dy,2*w,PI,4*PI/3);
 d.arc(-w,dy,2*w,-PI/3,0);
 d.lineTo(w,base);
 return d
}
function windowGlass(x,y,z,fg,bg,accent,t,level=2){
 push(x,y,0,z);
 const m=lancet(388,18);
 pen(m,bg,fg,3.93);
 for(let j=0;j<3;j++)L(lancet(413+18*j,18),fg,j===1?4:1.79);
 if(level){
    const r=114;
    for(let i=0;i<3;i++)ring(0,-74,r+i*5,fg,1.65);
    const n=6;
    for(let j=0;j<n;j++){
       const a=U*j/n+PI/6;
       const p=polar(0,-74,72,a);
       disc(...p,34.5,null,fg,2.2);
       disc(...p,7.1,j%2?accent:fg);
       line(...polar(0,-74,22,a),...polar(0,-74,69,a),fg,1.83)
    }
    disc(0,-74,34,bg,fg,3);
    spark(0,-74,34,accent,t)
 }
 for(const d of [-1,1]){
    push(d*94,176);
    L(lancet(174,17),fg,2);
    L(lancet(156,17),fg,3);
    if(level>1){
       for(let j=0;j<9;j++){
         const y=-23+167*j;
         const v=soften(.45+.47*sin(1.544*j+t+2*d));
         pear(0,y+32,32,alpha(accent,v),fg,t*.06,1.71);
         line(-69,y+121,69,y+121,fg,2.67);
         line(0,y-48,0,y-24,fg,2)
       }
    }
    pop()
 }
 pop()
}
function apostasy(){
 const t=beatIn(),h=stress(),u=fraction();
 const crest=qout(2.91,5.31,t),lift=1-qout(.21,3.32,t);
 const verdict=s(2.84,3.18,t);
 const c=tone('#202888','#370e39',crest),hue=tone('#bdcdff','#ffd6a2',crest);
 ground(black,c,black);
 push(X,521,-.013*cos(.78*t),1+.153*lift+.06*u);
 const sky=tone('#212daf','#771438',crest);
 for(let i=-2;i<=2;i++){
   const m=abs(i);
   const scale=m===0?1.46:m===1?.98:.807;
   const x=i===0?0:sign(i)*(540+386*(m-1));
   const y=7+280*lift-121*u+112*abs(i);
   windowGlass(x,y+7*abs(i),scale,alpha(hue,.53),alpha(sky,.49),hue,t+i,2);
   for(let d of [-1,1]){
      const px=x+d*208*scale;
      line(px,-840,px,y,alpha(hue,.41),1.62);
      const e=239+sin(T*3+i)*32;
      pear(px,e,12,hue,black,0,2)
   }
 }
 pop();
 const x=X,y=539-86*crest;
 const moon=358+66*verdict+53*A.low;
 glow(x,y,moon*1.27,verdict>.5?flush:aoi,.88);
 disc(x,y,moon,verdict>.5?flush:ink,hue,3.4);
 tickRing(x,y,moon+16,156,hue,1.51,8.21,t*.163,1,13);
 for(let j=0;j<2;j++)ring(x,y,moon+32+j*18,hue,1.76,T*j,(T*j)+.74*U);
 staff(x,y,moon*1.39,T*.11,hue,6,.4,1.61);
 const z=1024+257*lift+586*crest;
 const cy=601+95*lift+121*crest;
 stamp(13,X,cy,z,{ink:midnight,under:[8,1,verdict>.5?'#ffd6a2':'#bdcdff']});
 if(verdict>.016)fade(verdict,()=>{
     const frac=qout(2.94,4.09,t);
     push();gate(X-1062*frac,0,2124*frac,H);
     stamp(13,X,cy,z);pop()
 });
 // The point once cradled in her hands drifts out of reach.
 const [sx,sy]=inHands(X,cy,z);
 const flight=[sx,sy,sx-409,sy+4,sx-386,29,-92,273];
 const depart=s(3.041,6.91,t);
 if(depart>.002)threadTail(flight,depart,.22,flush,3.4);
 smallWorld(...atC(flight,depart),z*.022*(1-.42*depart),.377+.57*gauss(t-3.14,.25));
 const yy=188-89*crest;
 bar(0,0,W,179,linear(0,0,0,188,alpha(black,.84),alpha(black,0)));
 push(X,yy,0,1-.29*crest);
 say(key,0,2,0,0,1493,196,white,{face:'I',hit:lemon,anim:'wave',stroke:midnight,w:8});
 pop();
 const f=qout(1.46,3.02,t);
 const spacing=44+156*crest;
 say(key,2,0,X,747+51*crest,947+341*crest,304+51*crest,verdict>.5?white:null,
   {face:'R',upper:true,stroke:verdict>.5?midnight:hue,w:verdict>.5?9.8:2.6,hit:lemon,time:verse().from+1.21,anim:'press',space:spacing});
 for(let d of [-1,1]){
   const x=X+d*852;
   bar(x-49,282,98,542,midnight,hue,2.66);
   sub(key,x,552,42,hue,{vertical:true,gap:1.58})
 }
 FX.film=.28;FX.glow=.23;FX.split=.84+A.accent;FX.light=.24*gauss(t-3.07,.157);FX.vignette=.37
}
function invalid(){
 const k=key===283,t=beatIn(),u=fraction(),h=stress();
 const bg=k?'#400629':black,mark=k?red:ice;
 const v=B-278.43;
 const p=k?s(2.31,3.04,t):0;
 const tonecol=k?'#9e0e3b':'#161552';
 ground(black,tonecol,bg);
 for(let j=-4;j<=4;j++){
    const y=535+(j+fract(.23*v))*194;
    const z=1-j*.051;
    for(let d of [-1,1]){
        const x=930*d+X;
        fit('I',d===-1?'(' : ')',x,y,58,129,mark);
        line(x-d*55,y,x-d*158,y,mark,1.91)
    }
 }
 const r=1.23-.25*s(-.19,3.65,v)+.09*h;
 const w=603-261*s(1.32,4.88,v)+378*p;
 push(X,506,-.127+.029*v,r);
 for(let d of [-1,1]){
    const x=d*w;
    fit('R',d===-1?'(':')',x,346,177,863,mark,{glyph:()=>{move(0,-319)}})
 }
 const f=qout(.14,2.083,v);
 const z=233+21*A.force;
 ring(0,0,z,mark,1.84);
 tickRing(0,0,z+14,96,mark,1.79,9.22,.147*t);
 markStroke(0,0,z*.746,k?pink:flush,19,{dot:.53,part:f});
 if(k){
    const d=350*qout(.29,1.13,t);
    line(-d,d,d,-d,flush,27);
    const r=338*qout(1.23,2.11,t);
    line(-r,-r,r,r,flush,27)
 }
 pop();
 if(!k){
    push(X,183,-.044);
    say(key,0,2,0,0,1240,221,white,{face:'I',anim:'press',hit:ice,stroke:midnight,w:9});pop();
    push(X,747,-.044);
    say(key,2,4,0,0,1354,234,white,{anim:'axis',hit:flush,stroke:midnight,w:8});pop()
 }else{
    const overshoot=1-qout(0,.522,t);
    push(X,257,-.077+.052*p,1+.094*overshoot);
    for(let i=0;i<6;i++)bar(-815,-180+i*72,1640,3.1,red);
    say(key,0,1,0,0,1409,304,stock,{anim:'cast',hit:lemon,future:pink,stroke:bg,w:12,space:43});pop();
    push(X,731,.042-.085*p);
    bar(-933,-191,1866,364,red);
    say(key,1,0,0,-14,1759,277,white,{anim:'axis',hit:lemon,time:verse().from+.21,future:black,space:3});
    pop()
 }
 sub(key,X,990,47,stock,{space:230});
 FX.crack=k?.097+.13*h:.03*h;FX.etch=.56;FX.split=.9+h*1.3;FX.light=.106*h*p;FX.film=.27
}
function argumentsSection(){
 switch(key){
    case 256:return refrain(false,2);
    case 260:return deletion();
    case 264:return possible();
    case 268:return disheartened();
    case 272:return apostasy();
    default:return invalid()
 }
}

