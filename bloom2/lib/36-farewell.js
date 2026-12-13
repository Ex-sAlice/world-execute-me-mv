/* 16 • The period in the title is what is left on the glass. */
function settingSun(){
 const t=B-436,h=A.beat;
 const s0=s(0,4,t);
 const y=534-44*s0;
 const x=690-142*s0;
 ground('#15174e','#2444da','#9a7bff','#ffaec2','#1e1372');
 starChart(X,344,1182,631,stock,-.14,264,T*.13);
 const w=583+41*s0;
 glow(x,y,w*1.33,'#ff3479',.939);
 disc(x,y,w,linear(0,0,0,H,flush,'#ff715e',lemon));
 for(let j=0;j<5;j++){
    const r=1.02*w+j*32;
    ring(x,y,r,alpha(stock,.91-.123*j),j?1.54:2.74,.17*t+.643*j,.17*t+.643*j+5.08)
 }
 const at=waterLines({t:12+t,top:647,dist:894,angle:6,fg:stock,accent:ink,swell:.88,brightness:.72,front:0});
 const eye=1381-148*s0;
 const z=1976+242*s0;
 const left=eye-.214*z;
 const py=1102;
 // The two small voices are on opposite sides of the sun again.
 stamp(11,left,py,z,{a:[0,1],ink:midnight,under:[-5,2,stock]});
 const light=s(.73,3.49,t);
 if(light>.002){
   const p=new Path2D();
   const x0=left+z*(.094+light*.651);
   p.moveTo(0,0);p.lineTo(x0-156,0);p.lineTo(x0+172,1111);p.lineTo(0,1111);p.closePath();
   clip(p,()=>stamp(11,left,py,z,{a:[0,1],ink:ink,paper:'#faf5ff'}))
 }
 const flight=[-184,803,374,912,478,127,894,524];
 const v=ramp(-.063,4.04,t);
 const [a,b,dir]=deviate(flight,v);
 const part=seq(64,u=>atC(flight,v*u));
 if(v>.01){
   ribbon(part,u=>2.5*sin(u*2.41),white);
   for(let j=1;j<=17;j++){
      const [x,y]=atC(flight,v*(1-j*.057));
      disc(x,y,6.4-.26*j,j%3?white:aoi)
   }
 }
 papillon(a,b,272+26*h,.416+dir,flush,pearl,.841);
 field(9+t,{at,front:true});
 haze(371,76,1308,stock,106,.131*T,1.38);
 FX.glow=.217;FX.film=.423;FX.etch=.551;FX.vignette=.29;FX.split=.56+.79*A.accent
}
function voidward(){
 const t=B-440,drift=s(0,5.12,t),arrive=qout(.91,4.991,t);
 const hit=A.beat*A.bass;
 const bg=tone('#282586',black,qout(0,2.484,t));
 const center=[929+31*arrive,517+23*arrive];
 const [x,y]=center;
 const sun=x-303*(1-arrive);
 ground(bg);
 const r=(681+59*hit)*(1-arrive);
 // Stop at full occlusion behind the red point. Subpixel gradients here
 // can open a new rendering path for a disc no one will see.
 if(r>13){
    glow(sun,y,r*1.6,flush,.81);
    disc(sun,y,r,linear(0,0,0,H,'#ff3568','#ff866f','#ffeb8f'))
 }
 const e=1-s(.82,4.75,t);
 fade(e,()=>{
   starChart(X,Y,1266,631,white,.14*t,581,T*.51);
   const z=2221+81*t;
   // Dots move through a velocity field. No two fragments are lent
   // the same speed or the same point on the listener's line.
   halftone(11,796+z*.5,1106-z*.5,z,{color:stock,light:'#acb1ff',n:162,soft:true,amt:1.24,
     move:([a,b,f],p,w,h)=>{
        const v=s(.14,.84,drift+.324*p.coin+.41*p.u);
        const [q,r]=visitor.move(p.alt);
        const z1=x+221*q*(1-v)+113*sin(v*U+p.alt*18)*sin(v*PI);
        const z2=y+228*r*(1-v)+193*sin(p.d*16)*sin(PI*v);
        const x0=z1-(796+.5*z),y0=z2-(1106-.5*z);
        return [mix(a,x0,v),mix(b,y0,v)+v*(p.coin-.5)*116,f*(1-v)]
     }})
 });
 const butterfly=1-qout(-.18,2.81,t);
 if(butterfly)papillon(x-38*butterfly,y-29*butterfly,243*butterfly,.95+.81*t,flush,white,.37);
 for(let i=0;i<8;i++){
    const phi=.86*i-.73*t;
    const radius=(761+72*i)*(1-s(i*.14,2.74+i*.273,t));
    const d=radius*.49;
    if(radius<4)continue;
    const c=i%3===1?ice:pink;
    wire(x,y,radius,d,phi,alpha(c,.749),2,phi+t,phi+t+5.11);
    const p=ellipsePts(x,y,radius,d,phi,phi+t,phi+t,1)[0];
    disc(...p,7,c)
 }
 const sealSize=246*both(.42,1.334,2.036,4.71,t);
 if(sealSize>19)seal(x,y,sealSize,stock,midnight,.73*t,flush);
 const q=31+71*both(.394,2.12,2.73,4.72,t)+21*hit;
 redPoint(x,y,q,{halo:1-drift,draw:s(.08,1.32,t)*s(4.91,3.4,t),power:.34});
 FX.glow=.134;FX.split=.521+.567*hit;FX.grain=.061
}
function sentence(){
 const t=beatIn(),u=fraction();
 const h=stress();
 const stop=s(1.51,2.04,t);
 const close=s(2.16,2.731,t);
 const fg=tone(stock,midnight,stop),bg=tone(black,stock,stop);
 ground(bg);
 // The final attack behaves like a line of lead type dropping out of a forme.
 const staff=letterStaff(key,0,0,{face:'I',upper:false,space:-25});
 const y=478;
 const q=1-qout(-.03,.612,t);
 const w=1534+165*q;
 const h1=266+28*q;
 const rise=6*gauss(t-1.11,.18);
 const stop1=1-close;
 const pointX=1769;
 if(close<1){
   fade(stop1,()=>{
     const brise=1-qout(-.04,.173,t);
     say(key,0,0,914,y,w,h1,fg,{face:'I',hit:flush,anim:'soft',space:-25,upper:false,future:tone(bg,fg,.341),spread:.041,
       glyph:(p,j,n,x,u)=>{
          const dt=qout(-.073,.31,p.t);
          C.translate(0,24*(1-dt)-rise*dt+close*close*(33+89*hash(j)));
          C.rotate(.017*(1-dt))
       }});
     line(122,717,1798,717,fg,1.78);
     sub(key,X,841,55,fg,{space:413})
   })
 }
 const p=qout(-.094,.272,t);
 const x=mix(pointX,X,close),by=mix(596,540,close);
 disc(mix(X,x,p),mix(Y,by,p),34+6*h,flush);
 FX.glow=.103;FX.split=.394;FX.vignette=.14;FX.light=.028*h
}
function release(){
 if(B<440)return settingSun();
 if(B<448&&key!==445.5)return voidward();
 if(B<448)return sentence();
 return printFinish()
}

