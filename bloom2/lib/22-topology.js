/* 03 • "If I" is a hypothesis. "Then I" is a gift.
   The very same period is the first point, a vertex, the contact point on
   a rolling circle, the rider on a tangent and the limit of the last sum. */
function points(){
 const t=B-64,u=fraction(),beat=stress();
 const x=X,y=579,w=1726,h=376;
 ground(stock);
 tiltGrid(X,Y,1136,701,19,0,alpha(lapis,.11),1.23,-.023*cos(t*1.74),t);
 const data=wordCloud('B','POINTS',181,40,31);
 const enter=qout(-.11,1.19,t),disperse=s(3.03,3.68,t);
 const n=1-s(.18,2.14,t);
 const path=visitor;
 ring(X,Y,(1+enter*11)*49,alpha(aoi,.33*n),1.72);
 starChart(X,Y,1043,608,alpha(aoi,.27*n),.07,126);
 const lift=(1-enter)*56;
 const opacity=s(-.15,.26,t);
 fade(opacity,()=>{
   say(key,0,3,586,198+lift,748,154,midnight,{face:'I',hit:flush,anim:'bound'});
   say(key,3,5,1394,207+lift,638,123,aoi,{face:'S',future:'#8593e8',hit:flush,anim:'swell',time:verse().on+.22})
 });
 const top=t+2;
 migrating(data,x,y,w,h,(a,x0,y0)=>{
   const v=1-qout(-.094+a.seed*.93+abs(a.u-.45)*.39,1.24+a.q*.97+a.u*.38,t);
   const k=cap(v+disperse*(.14+.67*a.q));
   const [u0,v0]=path.move(a.u);
   const warp=gauss(v-.58,.223);
   const tx=x0*(1-k)+k*(281*u0+74*(a.q-.5))+warp*(a.seed-.46)*978;
   const ty=cap(y0*(1-k)+k*(205*v0-15)+warp*(a.m-.5)*367,-261-12*a.m,245+17*a.q);
   const z=.7+.37*enter+.1*beat+a.q*k*.17;
   const red=gauss(a.u-(t-2.79)*1.66,.138);
   return [tx,ty,z,red>.86?2:k>.51?1:0]
 },[aoi,midnight,flush],1.02);
 
 // Dot of the I, lifted out to make room for a visitor.
 const p=s(-.1,2.61,t);
 const coords=drawMarkPath(X,Y,290,cap(.32+.215*t));
 const xx=mix(coords[0],851,p),yy=mix(coords[1],328,p);
 redPoint(xx,yy,32+beat*11,{halo:.61});
 sub(key,X,920,52,midnight,{space:193});
 keyline(98,921,688,921,lapis);keyline(1232,921,1822,921,lapis);
 FX.etch=.21
}
function dimensions(){
 const u=fraction(),t=beatIn(),inkT=stress();
 ground(night,midnight);
 const w=1580-39*u;
 const x=X,y=Y-15;
 const rx=.12+.42*sin(t*1.16),ry=.22+.77*t,rz=-.19+.15*cos(t*1.3);
 const r=(277+119*u)*(.39+.61*qout(-.15,.91,t));
 starChart(X,Y,1208,703,alpha(ice,.56),.18,175,.6*T);
 const view=cubes(x,y,r,rx,ry,rz,'#6376dc',{n:7,point:6,guide:.36,dot:2.53,wire:2.25});
 const a=view(-1,-1,-1),b=view(1,1,1);
 line(a[0],a[1],b[0],b[1],flush,4.17);
 redPoint(...a.slice(0,2),22*a[2],{color:flush,halo:.7});
 const d=qout(0,2.37,t);
 const cor=lerp(a,b,d);
 redPoint(...cor,(24+inkT*18)*b[2],{color:flush,sparkle:1});
 const dyn=measureLyric('I','Then I will give you my',114);
 say(key,0,6,X,174,1354,125,white,{face:'I',hit:lime,anim:'press',stroke:midnight,w:4.42});
 const z=qout(.47,2.41,t);
 const v=s(1.6,2.63,t);
 const len=7;
 push(X,550,-.11+.04*cos(t));
 for(let j=len;j>=1;j--){
    const p=j/len;
    const h=z*(.95+.05*sin(t+2*p));
    if(h<.01)break;
    fit('B','DIMENSION',-h*133*p*cos(t*1.4),h*122*p*sin(.96*t+.77),w*(1-.23*p),321*(1-.28*p),alpha(blue,.45),{space:19,stroke:tone(white,azure,p),w:2.7})
 }
 const k=.72+.28*z;
 say(key,6,0,0,0,w,k*321,white,{hit:lime,stroke:midnight,w:4,future:'#8594f6',time:verse().from+.52,in:.49,anim:'swell',space:19});
 pop();
 sub(key,X,932,54,stock,{bar:586,paper:lapis});
 FX.glow=.27;FX.film=.64;FX.split=.4+1.06*A.accent
}
function circle(){
 const t=beatIn(),u=fraction(),r=429+11*A.beat;
 ground('#fff5e7');
 const x=X,y=526;
 const phase=-1.74+.594*t;
 const arc=spring(0,2.78,t,5.843);
 const dk=s(.06,2.03,t);
 const rotation=t*.327;
 for(let d of [-1,1]){
    const a=x+d*675;
    const rr=398-u*194;
    orbitRibbon(a,y,rr,rr*.94,.05*d+.059*T,t,aoi,1.37,18,3.6);
    disc(a,y,rr-13,tone('#ffe7e3',stock,u));
    seal(a,y,122+14*sin(1.36*t),aoi,stock,-d*t*.23,flush);
    if(d===1){
       disc(a,y,146,stock);
       markStroke(a,y,125,flush,13,{part:arc,dot:.27})
    }
 }
 const br=r*(.59+.41*qout(0,1.24,t));
 disc(x,y,br,stock);
 ring(x,y,br,aoi,2.3);
 ring(x,y,br-23,deep,19.2,phase,phase+arc*U);
 tickRing(x,y,br+9,126,deep,1.72,5,phase,.99);
 const ringPos=polar(x,y,br-23,phase+arc*U);
 redPoint(...ringPos,39,{halo:.54});
 say(key,0,3,x,y-154,486,111,midnight,{face:'I',hit:flush,anim:'wave'});
 say(key,3,0,x,y+50,654,181,aoi,{hit:flush,future:'#8697e6',time:verse().from+.33,anim:'round',glyph:(g,j,n,cx,v)=>{
   const q=1-dk;C.translate(0,q*67*cos(PI*2*v));C.rotate(q*.73*(v-.5))
 }});
 sub(key,x,y+245,41,midnight);
 const px=104+1611*u;
 line(104,1016,1816,1016,aoi,1.44);
 disc(px,1016,8,flush);ring(px,1016,16,flush,1.21)
}
function circum(){
 const u=fraction(),t=beatIn();
 const r=211,tau=U*r;
 const lead=s(-.27,3.88,t),unroll=s(.32,3.86,t);
 const x0=X-tau/2,base=781;
 // The printed paper keeps its length while it unwinds. The zero of
 // arclength is fixed. The free end follows a cycloid.
 const xx=x0+tau*unroll,yy=base-r;
 ground(stock);
 for(let j=0;j<6;j++){
   const cx=194+j*305;
   const a=112+13*sin(t*1.7+j*.44);
   ring(cx,yy,a,alpha(blue,.143),1.6);
   disc(cx,yy,4,alpha(blue,.33))
 }
 line(83,base,W-83,base,midnight,1.87);
 const path=t=>{
    if(t<=unroll)return [x0+tau*t,base];
    const a=PI*.5-U*(t-unroll);
    return polar(xx,yy,r,a)
 };
 const end=path(1);
 ring(xx,yy,r,aoi,2.52);
 ring(xx,yy,r-16,alpha(aoi,.43),1.42);
 tickRing(xx,yy,r-31,84,aoi,1.34,4,U*unroll);
 line(xx,yy,...end,flush,3.72);
 disc(xx,yy,13,midnight);
 disc(xx,base,13,flush);
 const ribbon1=seq(215,path);
 chain(ribbon1,aoi,124);
 chain(ribbon1,stock,109);
 sayOn(key,6,0,path,78,aoi,{face:'S',space:28,hit:flush,anim:'wave'});
 const ep=path(.9999),aa=atan2(end[1]-ep[1],end[0]-ep[0]);
 redPoint(...polar(...end,51,aa-.37),19,{halo:.42});
 const mm=U*unroll;
 markStroke(xx,yy,104,flush,12.23,{tilt:mm,dot:.31});
 say(key,0,6,X,144,1416,132,midnight,{face:'I',anim:'press',hit:flush,stroke:stock,w:5.5});
 sub(key,970,970,47,aoi,{space:119});
 fit('I','2',127,961,37,50,midnight);type('R','r',229,962,55,midnight);
 push(169,965,0,.56);pen('M-29-30H36L31-20H21L14 14Q10 27 22 23L30 17Q27 35 11 34Q-1 33 4 14L11-20H-8Q-17 29-28 31Q-43 34-37 21Q-22 11-18-20Q-29-21-37-13Z',midnight);pop();
 fit('S',tau.toFixed(2),1785,967,174,29,midnight,{align:'right',space:39});
 FX.etch=.28
}
const wavePath=(x,a,b,c)=>b+sin(a+x*c)*215;
function sine(){
 const t=beatIn(),u=fraction(),sine=s(-.19,1.93,t),phase=-.3-2.48*t;
 ground(midnight);
 const k=U/1347,y=593;
 const fn0=(x,p=0)=>y+sin(k*x+phase+p)*(143+26*A.bass)*sine;
 for(let j=0;j<16;j++){
    const x=j*139-22;
    line(x,202,x,919,alpha(ice,.17),1.23);
    const yy=fn0(x,0);
    disc(x,yy,5.2,ice)
 }
 line(0,y,W,y,alpha(white,.62),2);
 for(let j=-12;j<=12;j++){
   const u=j/12;
   const pts=seq(134,v=>[v*W,fn0(v*W,u*.973)+12*u]);
   chain(pts,j===0?white:alpha(azure,.83-abs(u)*.45),j===0?5.26:1.84)
 }
 const g=v=>[124+v*1672,fn0(124+v*1672)];
 say(key,0,3,X,171,653,145,white,{face:'I',hit:flush,anim:'wave'});
 sayOn(key,3,0,g,210,white,{space:24,hit:lime,future:'#9babff',roll:.83,anim:'wave',stroke:night,w:13.62});
 const x=U*1.25/k-phase/k;
 const q=wrap(x,1347);
 redPoint(q,fn0(q),19+17*stress(),{halo:.72});
 sub(key,X,964,49,white,{space:230});
 FX.glow=.25;FX.film=.47
}
function tangent(){
 const t=beatIn(),u=fraction(),hit=stress();
 const bg=stock;
 ground(bg);
 // A travelling rack of tangents. The moving line is defined by the
 // derivative of precisely the blue sine beneath it, at the red point.
 const glide=qout(-.06,3.9,t,1.69),arrive=qout(-.14,1.13,t);
 const k=U/1510,amp=117;
 const pos=118+791*glide;
 const a=PI/2+.096*cos(t*1.24-.47);
 const slope=cos(a)*k*amp,theta=atan2(slope,1);
 const ay=702+(pos-1460)*slope;
 const phase=a-pos*k;
 const val=x=>ay+amp*(sin(k*x+phase)-sin(a));
 for(let j=0;j<43;j++){
    const x=j*47+1,d=cos(k*x+phase)*k*amp;
    const y=val(x);
    line(x-126,y-126*d,x+126,y+126*d,alpha(aoi,.26),1.52)
 }
 for(let j=0;j<9;j++)chain(seq(119,v=>[v*W,val(v*W)+(j-4)*8*sin(v*U+T)]),alpha(ice,.53),1.69);
 chain(seq(124,x=>[x,val(x)],0,W),blue,6.3);
 push(1460,702,theta);
 const rest=382*(1-arrive)+37*(1-glide);
 // The underside of her sleeve is exactly aligned with the tangent.
 stamp(31,-468+rest,4,1044,{a:[0,.975]});
 bar(-1813,-9,2623,18,midnight);pop();
 const lift=s(1.48,3.08,t);
 const z=[pos,ay-104,pos+67,ay-161,837,489,984+23*sin(t*2.24),432+44*cos(t*1.95)];
 const [bx,by]=atC(z,lift);
 if(lift>.001)threadTail(z,lift,.55,flush,2.13);
 const span=148+14*hit+51*(1-lift);
 papillon(bx,by,span,.14-theta+.19*cos(2*t),flush,stock,.87);
 disc(pos,ay,18,flush);
 ring(pos,ay,27+9*hit,flush,2.51);
 push(475,213,-.046+.036*sin(t));
 say(key,0,3,0,-72,801,148,midnight,{face:'I',hit:flush,anim:'wave',stroke:bg,w:6.32});
 say(key,3,7,0,111,741,131,blue,{face:'I',hit:flush,future:'#7c91ed',anim:'bound',stroke:bg,w:7,time:verse().from+.37});
 pop();
 say(key,7,0,624,902,1132,225,aoi,{future:'#94a9f6',hit:flush,anim:'axis',time:verse().on+.76,stroke:bg,w:6.3,space:57});
 push(1553,906,-.039);
 bar(-312,-79,624,158,midnight);
 sub(key,0,0,41,stock,{space:108});
 pop();
 FX.glow=.086;FX.etch=.25
}
function lemniscate(rot,t,p=.38){
 const a=t*U;
 return [cos(a),sin(2*a)*p,sin(a)*.313+sin(a*3+rot)*.04]
}
function infinity(){
 const t=beatIn(),u=fraction(),a=.21*cos(t*1.29);
 ground(night,black);
 starChart(X,Y,1119,731,ice,.17,316,t*.33);
 const z=632+176*qout(0,1.6,t)+43*A.beat,tilt=.3*sin(t*1.33);
 const camera={x:X,y:552,z,rx:tilt,rz:a,ry:.21*cos(.88*t),f:4.9};
 const proj=projection(camera);
 const curve=t0=>lemniscate(t*.66,t0,.37);
 const y=v=>proj(...curve(v));
 const p=seq(94,y);
 for(let j=-2;j<=2;j+=4){
   push(X,Y,0,1+.107*j);move(-X,-Y);chain(p,alpha(ice,.45),1.52);pop()
 }
 render3d(knot3({path:curve,height:.115+.047*u,twist:1,torsion:-.97+.65*t,
   n:288,rumple:.006,wave:.004,swell:.33,phase:.16*t,part:.15+.85*qout(-.05,1.89,t)}),
   {...camera,pal:'pearl',ink:night,metal:.19,rainbow:.22,count:4,type:inscription('INFINITY','B',{space:82,style:1}),offset:-t*.31});
 const [x0,y0,l]=y(t*.33+.18);
 redPoint(x0,y0,29*l,{halo:.61,sparkle:1.14});
 say(key,0,3,X,128,989,129,white,{face:'I',hit:lime,anim:'skate',stroke:night,w:4.14});
 say(key,3,0,X,535,962,183,white,{time:verse().on+.62,future:'#91a5ff',anim:'bloom',hit:lime,stroke:night,w:5.3});
 sub(key,X,962,49,stock,{space:213});
 FX.glow=.23;FX.split=.84+A.accent;FX.film=.44
}
function limits(){
 const t=beatIn(),u=fraction(),k=1-qout(-.132,2.81,t);
 const x0=X+513*(1-k),r=145+515*k;
 ground(night,midnight);
 const c=s(.27,2.81,t);
 const sx=X+597*c;
 const path=z=>lemniscate(t*.66,z,.35);
 for(let j=0;j<7;j++){
    const v=fract(j*.139-.33*t);
    const z=r*(.42+v*1.02);
    const p=seq(102,q=>{
       const [a,b]=path(q);
       return [x0+a*z,574+b*z]
    });
    chain(p,alpha(ice,.51*(.2+sin(PI*v)*.8)),1.58)
 }
 render3d(knot3({path,height:.15,twist:1,n:218,m:7,swell:.2,rumple:.006,wave:.003}),
   {x:x0,y:571,z:r,rx:.18,ry:.13*sin(t),rz:-k*.19,pal:'blue',ink:stock,count:4,type:inscription('INFINITY','B',{space:82}),offset:-t*.26});
 const pad=693-175*c;
 const x=X-246*c;
 push(x,561);
 for(let d of [-1,1]){
    type('R',d<0?'(':')',d*pad,-33,416+57*k,white,{stroke:night,w:2.9});
 }
 pop();
 say(key,0,5,X,161,1208,152,white,{face:'I',hit:lime,stroke:night,w:4.1});
 say(key,5,0,x,539,2*pad-194,197,white,{hit:lime,anim:'line',stroke:night,w:3.9,in:.28,future:'#6c84c9',time:verse().on+.43});
 const [ax,ay]=path(.39*t+.46);
 const p=[mix(x0+ax*r,sx,s(.18,2.13,t)),mix(571+ay*r,568,s(.18,2.13,t))];
 const r0=30+122*s(1.475,3.29,t);
 redPoint(...p,r0,{draw:1,halo:.3});
 sub(key,X,928,51,white,{space:183});
 FX.glow=.18;FX.etch=.24
}
function geometry(){
 ({64:points,68:dimensions,72:circle,76:circum,80:sine,84:tangent,88:infinity,92:limits})[key]()
}

