/* 05 • A refrain in two voices. The first and second lines occupy the same
   space in each reprise. The absence of the listener erases a piece of the second. */
function cry(k=key,a=0,o={}){
 const start=verse(k).words[a].on,b=B-start;
 const {bg=blue,fg=white,lead=flush,h=438,w=1780,y=Y,x=X,angle=0,faded=false,style=0,fadeout=0}=o;
 const g=gauss(b-.04,.18),g1=gauss(b-1.03,.21),g2=gauss(b-1.5,.181);
 const day=s(-.175,.22,b),past=b>1.94;
 const step=qout(-.04,.413,b);
 const then=verse(k).words[a].text.toLowerCase()==='then';
 push(x,y,angle);
 const change=s(.51,1.16,b);
 const center=(then?.005:-.103)*w;
 const a1=then?.365:.256;
 const pad=w*.021;
 const r1=w*a1,rs=w*(then?.357:.463);
 const xs=[-w*.5+r1*.5+pad,center,w*.5-rs*.5-pad];
 const ws=[r1,then?.102*w:.096*w,rs];
 const actors=[g,g1,g2];
 const onset=[0,.965,1.39];
 const d=style===1?1:-1;
 const tt=(.53+.47*day);
 const ep=1-qout(-.21,.36,b);
 bar(-w*.5,-h*.5,w,h,bg);
 push();gate(-w*.5,-h*.5,w,h);
 for(let j=0;j<3;j++){
   const l=actors[j],beat=onset[j],attack=s(beat-.089,beat+.123,b);
   const width=ws[j],x=xs[j],height=.814*h;
   const z=attack;
   push(x,0);
   // The "I" is either filled by a new voice or almost all that survives it.
   const glyph=(q,l,n)=>{
      const off=gauss(q.at,.116),t=1-s(-.143,.049,q.t);
      const sg=(j===1?1:-1)*d;
      C.scale(1+.013*off,1+.114*off);
      move(0,(.078*sg*t-.09*sg*off)*height)
   };
   const wo=j===1?'R':'B';
   const v=tone(fg,lead,.19);
   const hot=bg===lead?fg:lead;
   const play=!!(z>.005&&(!faded||b<onset[j]+.41));
   const ink=play?fg:null;
   if(j===1){
     const v=1-abs(cos(PI*attack));
     push(0,0,-.137*actors[j]);
     if(!faded&&z>.03)disc(0,0,min(height*.461,width*.79)*z,lead);
     if(style===2&&z>.02)markStroke(0,0,min(height*.42,width*.75),hot,14,{dot:.56,tilt:.18});
     pop()
   }
   const alpha0=faded&&b>beat+.371?s(beat+1.11,beat+.371,b):1;
   const h1=j===1?.89*h:height;
   // Keep unsounded characters present as a line drawing.
   const fade0=faded?(.18+.82*alpha0):1;
   fade(fade0,()=>{
      const pos=x=>x;
      say(k,a+j,a+j+1,0,0,width,h1,ink,{face:wo,upper:true,in:0,space:j===1?11:4,
        stroke:fg,w:ink?.38:2.62,anim:'still',glyph,hit:lead===bg?null:j===1?fg:lead,tap:.131,
        opacity:ink?1:faded?.53:.76})
   });
   pop()
 }
 const travel=ramp(-.12,1.98,b);
 line(-w*.5,-h*.5+4,(travel-.5)*w,-h*.5+4,lead,8);
 pop();pop()
}
function refrain(then=false,version=0){
 const v=verse(),a=beatIn(),t=B-key;
 const cold=version===2||version===3;
 const h=stress(),half=qout(1.61,2.45,t),second=s(1.73,2.18,t);
 const turn=(then?-1:1);
 const t1=1-qout(0,.56,a);
 const back=cold?black:stock;
 let [a1,a2,hi]=version===0?[aoi,flush,lemon]:version===1?[ink,'#0568e8',aqua]:version===2?[ink,'#3b4476',ice]:version===3?[night,ruby,flush]:['#2831dc',flush,lime];
 if(then)[a1,a2]=[a2,a1];
 ground(back);
 const phase=1-s(1.3,2.5,t);
 const off=-.056*turn*(1-.49*half)+gauss(t-2,.25)*.024*turn;
 const zoom=1+.158*t1+.023*h+.075*qin(3.57,4.17,t);
 push(X,485,off,zoom);C.transform(1,.02*turn,.04*turn,1,0,0);
 for(let j=-4;j<=4;j++){
    const x=j*226;
    line(x,-701,x,615,cold?'#43475d':pale,1.77)
 }
 const gap=25+33*gauss(t-1.96,.22);
 const h1=376+56*phase,h2=435-56*phase;
 // Slips slide past each other on their quarter-note.
 const move1=(1-qout(-.22,.46,t))*74+31*second;
 const move2=(1-qout(1.41,2.57,t))*39;
 cry(key,0,{x:-turn*move1,y:-h1*.5-gap*.5,w:1752,h:h1,bg:a1,fg:stock,lead:hi,style:1});
 cry(key,3,{x:turn*move2,y:h2*.5+gap*.5,w:1752,h:h2,bg:a2,fg:stock,lead:hi,style:version===1?2:0,faded:version===2});
 if(version===1)for(let d of [-1,1]){
    const pos=(t*1.11+PI*d/2);
    for(let j=0;j<3;j++)wire(0,0,1089,108+33*j,.086*d+.07*sin(pos*j),aqua,1.51)
 }
 // A small interaction belongs to the person across the split.
 const x=turn*(648-1131*ramp(0,4,t));
 const r=57+17*h;
 disc(x,0,r,cold?flush:midnight,back,7.4);
 if(version!==2||t<1.93){
   if(then)seal(x,0,r*.72,white,cold?flush:midnight,T*.75,hi);
   else markStroke(x,0,r*.673,white,7.6,{dot:.475})
 }else ring(x,0,r*.51,ice,2.4);
 pop();
 const fy=996;
 const c0=cold?stock:midnight;
 bar(445,952,1030,93,back);
 sub(key,X,fy,46,c0,{space:156});
 line(496,fy,655,fy,c0,1.64);line(1265,fy,1424,fy,c0,1.64);
 FX.light=.096*gauss(t,.068);
 FX.crack=version>=2?.165*h:0;FX.split=.56+1.29*h
}
function stimulant(){
 const t=beatIn(),u=fraction(),q=stress();
 ground('#120e4e',blue,midnight);
 const alpha1=qout(0,1.44,t),a=T*.35;
 push(X,Y,a,1+.052*q);
 for(let j=0;j<60;j++){
   const phi=j*U/60;
   const r=120+154*(.6+.78*sin(7*phi+a*2.4));
   const end=1412;
   const k=.048+.017*cos(19*phi+4*a);
   const fill=[aoi,'#2e50ef','#2626c6',ink,'#4554da',midnight][j%6];
   poly([polar(0,0,42,phi),polar(0,0,end,phi+.043),polar(0,0,end,phi+k+.034),polar(0,0,42,phi+.04)],fill);
   disc(...polar(0,0,611-r*.53,phi),5+9*hash(j),lime)
 }
 pop();
 const x=X+66*cos(t*1.61),y=Y+39*sin(t*1.43);
 const bloom=454+94*A.beat+71*q+182*(1-alpha1);
 flower({x,y,z:bloom,rx:.164+.145*sin(T),ry:.11*cos(t*1.3),rz:-.44*t+.083*A.beat,phase:1.7*t,wind:.71,
   quality:.81,bloom:.82+.11*cos(t*4),palette:['petal','red','petal','lemon'],coat:{rainbow:.13,metal:.28},pistilPal:'lemon'});
 haze(X,Y,939,white,151,.049*T,1.21);
 const k=1-s(1.16,2.24,t);
 const ty=257+103*k;
 push(X,ty,-.12-.02*q,1+.25*k);
 say(key,0,4,0,0,1214,179,white,{face:'I',anim:'bound',hit:lime,stroke:midnight,w:10});
 pop();
 const ramp0=qout(.12,1.31,t);
 const ry=643+145*(1-ramp0);
 push(X,ry,-.12+.041*sin(1.83*t));
 // Split coloured shadows that pulse on every syllable.
 for(let j=2;j>=0;j--){
    const delta=j*(12+11*q);
    say(key,4,0,-delta*.54,delta,1678,244,j===2?midnight:j===1?flush:stock,{in:.23,time:verse().on+.284,anim:'wave',space:8,hit:j===0?lime:null,stroke:j===2?midnight:ink,w:j===2?13:4.8,
       glyph:(g,l,n,cx,v)=>{
         const y0=67*sin(PI*(v*2+2*u));
         C.translate(0,y0);C.rotate(.184*cos(PI*(v*2+2*u)))
       }})
 }
 pop();
 sub(key,X,955,49,midnight,{bar:674,paper:lime});
 FX.split=1.24+q*1.84;FX.film=.55;FX.glow=.19;FX.light=.074*q
}
function pleasure(){
 const t=beatIn(),u=fraction();
 const x=X+272-381*u,y=506;
 const k=qout(.31,2.16,t);
 ground('#dafdf7',stock);
 push(x,y,-.12,1+.02*A.beat);
 const r=503,phi=t*1.66;
 disc(0,0,r,night);
 const wax=linear(-302,-376,301,355,midnight,'#333394',black,midnight,'#4d2591',night,black);
 disc(0,0,r-3,wax);
 for(let i=0;i<76;i++){
   const a=2.42*i+phi;
   const f=(i%13?1:.4);
   ring(0,0,218+3.56*i,alpha(i%4?ice:orchid,.34*f),1.63,a,a+4.2)
 }
 for(let j=0;j<6;j++){
   const a=phi+U*j/6;
   fanLines(0,0,496,alpha(white,.24),a,.017+j*.009,13,1.03,.43)
 }
 disc(0,0,218,red);ring(0,0,211,lemon,2.52);
 radialText('S','YOU   /   ME   /   YOU   /   ME   /   YOU   /   ME   /   ',0,0,180,26,white,phi*.61);
 seal(0,0,133,white,red,phi*.77,night,{w:14});
 pop();
 // Stylus and point of contact.
 const z=[1843,-97,1824,318,1708,444,x+293+45*u,552+34*sin(t*.7)];
 lineC(z,night,34);lineC(z,pale,22);lineC(z,white,8);
 redPoint(z[6],z[7],26,{halo:.71});
 push(364,270,-.143);
 bar(-262,-154,678,183,blue);
 say(key,0,2,58,-67,563,130,stock,{face:'I',hit:lime,anim:'press'});
 say(key,2,3,138,223,824,336,blue,{stroke:stock,w:17,hit:flush,anim:'axis',space:5});
 pop();
 push(X,724,-.084+.014*sin(t*1.23));
 say(key,3,0,0,0,1692,252,white,{future:'#e7ebff',hit:lime,time:verse().on+.278,stroke:midnight,w:10,anim:'swell',space:7});
 pop();
 sub(key,1456,972,46,stock,{bar:685,paper:midnight});
 FX.film=.81;FX.split=.86+A.accent
}
function happiness(){
 const t=beatIn(),u=fraction(),p=stress();
 ground(lime,lemon);
 const x=X,y=596,z=1+.021*p;
 const k=qout(.52,2.43,t);
 const turn=-.044+.057*sin(t*.83);
 const r=s(1.23,2.19,t),hold=qout(1.36,3.8,t);
 // Two apparently mechanical eyes open onto her spontaneous laugh.
 if(r<1){
   push(x,y,turn,z);
   for(let d of [-1,1]){
     const zz=161+23*gauss(t-.91,.23);
     const px=d*(431+39*sin(.61*t));
     const py=-157;
     if(d<0)seal(px,py,zz,midnight,lime,.59*t,flush);
     else{
       markStroke(px,py,zz*.86,flush,23.71,{part:qout(.413,1.74,t),dot:.74});
       if(visitor.tap)satelliteSun(px,py,97,flush,midnight,.48*t)
     }
     for(let j=0;j<3;j++){
        const a=PI*(-.86+j*.33);
        line(...polar(px,py,zz+10,a),...polar(px,py,zz+44+51*p,a),midnight,5.69)
     }
   }
   pop()
 }
 if(r>.0001){
   const open=()=>{
      const h=1-qout(2.81,3.67,t);
      stamp(32,X-40-26*hold,455-54*hold,1981+119*hold+65*(1-h),{flat:true});
      for(let j=0;j<3;j++){
        const radius=719+j*99;
        fanLines(X,513,radius*1.68,alpha(j===1?red:blue,.38*(1-.51*hold)),.043*t+.21*j,U,101,1.71,.611,
          (v,j)=>.621+.21*hash(j-91))
      }
      for(let j=0;j<61;j++){
        const a=U*hash(61+j)+.019*t,f=hash(j*5);
        const span=511+566*f+69*(t-2.22);
        const x1=X+span*cos(a),y1=Y+span*.73*sin(a);
        const size=(6+19*hash(66+j))*(1+.49*p);
        const c=[blue,lemon,flush,blue,lemon][j%5];
        if(j%3===0)spark(x1,y1,size,c,.21*t+hash(375-j),1.46);
        else if(j%3===1)ring(x1,y1,size*.64,c,4.9);
        else{
           push(x1,y1,1.38*t+87*f);
           bar(-7,-size*.72,14,size*1.44,c);pop()
        }
      }
   };
   if(r===1)open();
   else{
      const q=new Path2D();
      for(let d of [-1,1]){
         const a=X+d*469,b=Y-108,rad=918*r;
         q.moveTo(a+rad,b);q.arc(a,b,rad,0,U)
      }
      L(q,white,9);clip(q,open)
   }
 }
 push(x,y+5*r,turn,z);
 const f=v=>[v*1318-659,(1-(v*2-1)**2)*217*k+71+8*r];
 const pts=seq(51,f);
 ribbon(pts,t=>27+126*sin(PI*t)**.46,midnight);
 disc(...f(0),29,midnight);disc(...f(1),29,midnight);
 const fp=v=>f(.134+.732*v);
 sayOn(key,5,0,fp,153,stock,{hit:lemon,space:48,anim:'wave',stroke:night,w:7,future:'#9ba9e3',roll:.86});
 pop();
 push(X,137+2*r,-.037*r);
 if(r>.001)fade(r,()=>bar(-736,-99,1472,194,lemon));
 say(key,0,5,0,0,1444-119*r,154-11*r,midnight,{face:'I',hit:flush,anim:'swell',stroke:lime,w:12});
 pop();
 for(let d of [-1,1]){
   push(X+d*826,602);
   if(r>.05)bar(-50,-288,100,573,midnight);
   sub(key,0,0,46,r>.05?stock:midnight,{vertical:true,gap:1.71});pop()
 }
 FX.glass=.13;FX.light=.073*p;FX.split=.43+.71*gauss(t-1.5,.17)
}
function runWord(finale=false,code=false){
 const t=beatIn(),u=fraction(),h=stress();
 const back=finale?black:blue;
 const hot=finale?red:lime;
 ground(back,finale?midnight:deep);
 const text='EXECUTION';
 const a=qout(0,1.441,t);
 const z=1+.067*h+.174*(1-a);
 const turn=(finale?1:-1)*(.088-.173*s(2.91,4.13,t));
 push(X,Y,turn,z);
 const slant=.187+.082*h;
 for(let j=-2;j<=2;j++){
    if(j===0)continue;
    const du=fract((t*.441+.121*j)*Math.sign(j));
    for(let k=-1;k<=1;k++){
       const x0=(du+k)*1698,y0=j*278;
       fit('B',text,x0,y0,1621,241,finale&&j%2?alpha(red,.41):null,{stroke:finale?red:ice,w:2.46,slant})
    }
 }
 const w=(1-qout(0,1.23,t))*193;
 const rr=1641+35*h;
 bar(-1088,-169,2176,332,finale?red:midnight);
 say(key,4,0,w,0,rr,287,stock,{hit:finale?lemon:hot,anim:finale?'slice':'skate',space:14,slant,future:finale?black:ice,
   glyph:(g,j,n,x,v)=>{C.translate(0,12*sin(v*7+t*6))}});
 pop();
 const yy=202+151*(1-a);
 push(X,yy,-.034);
 bar(-491,-103,982,206,hot);
 say(key,0,4,0,0,901,135,midnight,{face:'I',hit:finale?stock:flush,anim:'press'});
 pop();
 const p=wrap(t*.46,1);
 let rt=finale?1:0;
 const xx=2259*p-162;
 line(xx-392,778,xx,778,flush,8.21);
 redPoint(xx,778,37+14*A.accent,{sparkle:1.19,color:finale?white:flush});
 sub(key,X,934,48,midnight,{bar:717,paper:stock});
 FX.crack=finale?.147*A.accent:.031;FX.split=1.48+1.71*h;FX.film=.41
}
function dragbox(x,y,w,h,stroke,handles=true,l=1.7){
 bar(x,y,w,h,null,stroke,l);
 if(handles)for(let j=0;j<3;j++)for(let k=0;k<3;k++){
    if(j===1&&k===1)continue;
    bar(x+j*w*.5-7,y+k*h*.5-7,14,14,white,stroke,l)
 }
}
function trapped(){
 const t=beatIn(),p=1-qout(0,1.59,t),u=fraction();
 ground(stock);
 tiltGrid(X,Y,1316,630,15,.096,alpha(blue,.17),1.41,-.12,u);
 const w=763+747*p,h=445+113*p;
 const x=X,y=Y+14;
 for(let j=1;j<7;j++){
   const f=fract(j*.16666+T*.49);
   const r=w+1193*f,q=h+539*f;
   dragbox(x-r/2,y-q/2,r,q,alpha(blue,(1-f)*.74),false,1.84)
 }
 bar(x-w*.5,y-h*.5,w,h,midnight);
 dragbox(x-w*.5,y-h*.5,w,h,aoi,true,4);
 const still=s(.29,1.97,t);
 papillon(x,y-4,579,-.096+.19*p,white,midnight,.95-.95*still);
 redPoint(x,y-49,58,{draw:1,halo:.46});
 for(let j=-3;j<=3;j++){
   const slide=1-qout(.52+.108*abs(j),2.34,t);
   const pos=x+w*.5*cap(.262*j,-1,1);
   bar(pos-13,y-h*.5-(h+13)*slide*Math.sign(j||1),26,h,aoi);
   disc(pos,y-h*.5-(h+13)*slide*Math.sign(j||1),10,red)
 }
 say(key,0,3,X,162,1036,144,midnight,{face:'I',hit:flush,anim:'axis',stroke:stock,w:9});
 say(key,3,0,X,864,1188,241,aoi,{hit:flush,future:'#828de2',anim:'line',stroke:stock,w:10.4,time:verse().from+.58});
 sub(key,153,566,47,midnight,{vertical:true,gap:1.37});
 sub(key,1767,566,47,midnight,{vertical:true,gap:1.37})
}
function strange(){
 const t=beatIn(),u=fraction();
 ground(blue);
 const tilt=.071*sin(1.213*t);
 const rot=t*.214+.013*A.beat;
 push(X,Y,tilt);
 for(let j=0;j<14;j++){
   const v=fract(.42*t);
   const r=1.59*pow(.777,j-v);
   push(0,0,-.091*j+rot,r);
   const c=[midnight,aoi,stock,flush][j%4],col=c===stock?midnight:stock;
   bar(-827,-425,1654,850,c);
   dragbox(-827,-425,1654,850,col,true,3.49);
   const pt=j%2?[0,-349]:[-773,0];
   if(j%2){
      for(let d of [-1,1])fit('S','world.execute(me);',0,d*355,671,66,col,{space:13})
   }else for(let d of [-1,1])seal(d*746,0,47,col,c,t*.54,flush);
   pop()
 }
 pop();
 const s0=stress(key);
 push(X,293,-.063);
 bar(-827,-135,1654,244,midnight);
 say(key,0,2,-531,-12,421,102,white,{face:'I',hit:lime,anim:'wave'});
 say(key,2,3,283,0,931,188,stock,{hit:lime,anim:'cast',space:19});
 pop();
 push(X,543,.047);
 bar(-664,-100,1328,200,stock);
 say(key,3,4,0,-6,1037,163,midnight,{face:'I',hit:flush,anim:'round',time:verse().from+.687});
 pop();
 push(X,835,-.033);
 say(key,4,0,0,0,1541,243,stock,{stroke:midnight,w:13,anim:'bound',hit:lime,time:verse().from+1.06,future:'#99b0ea',space:32});
 pop();
 sub(key,X,82,41,white,{bar:474,paper:blue});
 FX.split=1.18+s0;FX.glass=.34;FX.glow=.16
}
function firstRefrain(){
 switch(key){
   case 128:return refrain();
   case 132:return stimulant();
   case 136:return refrain(true);
   case 140:return pleasure();
   case 144:return happiness();
   case 148:return runWord();
   case 152:return trapped();
   case 156:return strange()
 }
}

