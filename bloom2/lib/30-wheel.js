/* Twelve keepsakes, kept in singing order. The wheel under the glass runs
   in the opposite direction, cropping them a second time as it passes. */
function keepsake(j,x,y,r,col,back=white,hot=flush,tilt=0,sharp=false){
 if(r<.13)return;
 push(x,y,tilt,r*.01);
 switch(wrap(j,12)){
    case 0:
      for(let k=0;k<8;k++){
        const a=U*k/8;
        line(...polar(0,0,52,a),...polar(0,0,96,a),col,5)
      }
      disc(0,0,37,hot);break;
    case 1:
      for(let k=0;k<3;k++)wire(0,0,94,36,PI*k/3,col,4.93);
      disc(0,0,13,hot);break;
    case 2:
      ring(0,0,79,col,9);
      tickRing(0,0,88,24,col,5,6.72,0,1,6);
      disc(...polar(0,0,79,visitor.orientation),15,hot);break;
    case 3:
      chain(seq(65,u=>[u*180-90,54*sin(U*u+PI)]),col,13);
      line(-94,0,94,0,col,3.21);
      disc(0,0,13,hot);break;
    case 4:
      L('M0 0C47-86 90-64 90 0C90 64 47 86 0 0C-47-86-90-64-90 0C-90 64-47 86 0 0Z',col,12);
      disc(0,0,9,hot);break;
    case 5:
      for(let d of [-1,1]){
        disc(36*d,0,58,d===1?col:hot);
        disc(-22*d,0,19,back)
      }
      break;
    case 6:case 7:case 8:
      stamp(21+j-6,0,0,211,sharp?{}:{ink:col});break;
    case 9:stamp(13,0,0,228,sharp?{}:{ink:col});break;
    case 10:seal(0,0,98,col,back,0,hot);break;
    case 11:markStroke(0,0,84,hot,15.21,{dot:.42,fast:true});break
 }
 pop()
}
function keepsakeFrame(x,y,r,turn,no,light,open=1){
 if(r<9)return;
 const bg=light?stock:midnight,fg=light?midnight:stock;
 const col=no%3===0?flush:light?aoi:ice;
 push(x,y,turn,r*.01,r*.01*open);
 bar(-114,-136,228,273,bg,fg,1.66);
 bar(-106,-127,212,253,null,fg,1.1);
 for(let j of [-1,1]){
    for(let k of [-1,1])cross(j*94,k*112,5,col,1.27)
 }
 const h=82;
 disc(0,-12,h+11,col);
 disc(0,-12,h+6,bg);
 ring(0,-12,h,col,1.17);
 keepsake(no,0,-12,h*.83,col,bg,flush,0,true);
 const tiny=String(no+1).padStart(2,'0');
 fit('S',tiny,0,102,23,15,fg,{space:77});
 line(-76,101,-22,101,fg,1.43);line(22,101,76,101,fg,1.43);pop()
}
function gallery(){
 const t=B-304,u=t/8;
 const out=qin(5.73,8,t);
 const drive=t*.891+.085*sin(U*t)+3.06*out;
 const fg=midnight;
 const warm=s(2.51,6.32,t);
 ground('#f1ebff',stock,'#c7d4ff');
 const focusX=X+155*sin(.944*t)*(1-out);
 const focusY=Y-116*cos(.58*t);
 const focusR=69+151*u+824*out;
 const x=focusX,y=focusY;
 const skew=.094*sin(.705*t)-t*.111;
 for(let j=0;j<36;j++){
    const a=U*j/36;
    const f=polar(x,y,focusR,a);
    const k=polar(x,y,1733,a+skew);
    const m=polar(x,y,511,a+skew*.41);
    lineC([...f,...m,...k,...k],alpha(ink,.41),1.32)
 }
 for(let j=0;j<12;j++){
    const s=fract(drive/6+j/12);
    const r=1593*s**2+43;
    ring(x,y,r,alpha(ink,.294),1.46)
 }
 const a=t*1.73;
 disc(x,y,focusR+29,midnight);disc(x,y,focusR,blue);
 for(let j=5;j>=-1;j--){
    const k=j-fract(drive);
    const z=1/(1.053+.752*k);
    const r=(644+37*A.beat)*z;
    const size=(196+5*A.beat)*z;
    const wave=j+floor(drive);
    const b=(-.414*wave+.138*t+.074*sin(t*.73));
    for(let d of [0,1,2,3]){
       const alpha0=cap(1-k/6);
       const phi=PI*.5*d+b;
       const x0=x+r*cos(phi),y0=y+r*sin(phi)*.822;
       if(x0<-size*1.9||y0<-size*1.9||x0>W+1.9*size||y0>H+1.9*size)continue;
       const w=wrap(wave+d*3,12);
       const turn=phi+PI*.5+.089*sin(wave+drive);
       fade(alpha0,()=>keepsakeFrame(x0,y0,size,turn,w,(wave+d)%3!==0))
    }
 }
 disc(x,y,focusR,midnight);
 ring(x,y,focusR-11,ice,1.67);
 const r=min(focusR*.55,66);
 bar(x-6,y-r,12,r*2,alpha(white,.4+.6*gauss(fract(t)-.33,.24)));
 if(t<7.94){
    const w=896;
    fade(both(.267,.961,6.991,7.82,t),()=>{
      bar(X-w*.5,866,w,139,stock,midnight,2.56);
      han('下一笔，只能等你。',X,934,59,midnight,271)
    })
 }
 FX.glow=.108;FX.split=.911+1.02*A.accent;FX.glass=.147+.274*out;FX.film=.42
}
function memoryDial(x,y,r,p=0,del=0,stroke=stock,accent=flush,mini=false,bg=midnight){
 const radius=r*.841;
 ring(x,y,r,stroke,mini?2.04:2.9);
 if(!mini){
    tickRing(x,y,r*.988,240,stroke,1.53,-7.1,p,1,5);
    tickRing(x,y,r*1.03,72,accent,1.61,6.81,-2*p,1,6);
    ring(x,y,r*.73,stroke,2.53)
 }
 const soft=floor(del);
 for(let j=0;j<12;j++){
    const a=p-PI*.5+j*U/12;
    const [x0,y0]=polar(x,y,radius,a);
    const done=del>j+1-.01, f=cap(del-j);
    const c=done?alpha(stroke,.31):j===soft?accent:stroke;
    if(mini){
       disc(x0,y0,r*.087,done?bg:c,c,1.2);
       continue
    }
    const m=1-f;
    if(m>.005){
       keepsake(j,x0,y0,r*.109*m,c,bg,accent,a+PI*.5)
    }else{
       cross(x0,y0,r*.041,c,1.96)
    }
    const phi=a+U/24;
    line(...polar(x,y,r*.745,phi),...polar(x,y,r*.939,phi),alpha(stroke,.69),1.51)
 }
 const a=p-PI*.5+U*(soft+.96*qout(.07,.93,fract(del)))/12;
 const d=polar(x,y,r*.74,a);
 line(x,y,...d,accent,mini?2.83:4);
 disc(x,y,r*.047,accent);
 if(!mini)disc(...d,8,accent)
}
function verdict(){
 const t=B-312;
 const middle=1-qout(0,3.63,t);
 const end=qin(6.76,7.98,t);
 const x=X+111*cos(.63*t)*(1-end),y=536;
 const r=456-52*middle+71*A.bass;
 const spin=.115*t+.19*sin(.76*t);
 const turn=mix(-2.86*PI*middle+spin,U,s(3.6,7.81,t));
 ground(black);
 starChart(X,Y,1160,760,ice,-.119,264,.661*T);
 const hit=A.attack*A.beat;
 for(let j=0;j<7;j++){
    const u=fract(.356*t+j/7);
    wire(x,y,611+651*u,117+571*u,.56*sin(t*.971+j*.031),alpha(ice,.5-u*.44),1.93)
 }
 glow(x,y,691,'#4c2aaa',.77);
 const q=.482*U;
 for(let d of [-1,1]){
   const rot=turn*.49*d;
   const v=[x+336*d,y, x+582*d,y-190*d,x+698*d,y+296*d,x+1183*d,y];
   for(let j=0;j<8;j++){
      let c=v.slice();
      const h=35*j*sin(.49*t+rot);
      c[3]+=h*d;c[5]-=h*d;c[7]+=sin(1.23*t)*31*j;
      lineC(c,j%3?ice:flush,j===1?4.3:1.66)
   }
 }
 push(x,y,0,1+.39*middle+1.28*end);
 disc(0,0,r,midnight);
 memoryDial(0,0,r,turn,0,white,flush,false,midnight);
 const a=t*.226;
 const enter=s(-.13,1.874,t);
 const collapse=s(5.86,7.72,t);
 const h=enter*(1-collapse);
 const z=r*.74*h;
 const t0=visitor.orientation;
 if(z>0){
    stamp(14,0,0,1.754*z,{r:turn*.071-.143,ink:blue,under:[4,2,ice]});
    push();
    const show=qout(.58,5.078,t);
    const p=new Path2D();p.moveTo(0,0);p.arc(0,0,z*1.21,-PI/2,U*show-PI/2);p.closePath();
    C.clip(p);
    stamp(14,0,0,1.754*z,{r:turn*.071-.143});
    pop()
 }
 const height=(1-h)*114;
 if(height>1)bar(-7,-height,14,height*2,white);
 if(collapse)for(let j=0;j<6;j++){
    const a=U*j/6+.69*t;
    const m=(1-collapse)*r*.61;
    disc(...polar(0,0,m,a),4.5+8*collapse,flush)
 }
 pop();
 const step=s(5,7.85,t);
 FX.glow=.176;FX.etch=.41;FX.crack=.228*end;
 FX.split=.81+.87*A.accent+4.47*end;
 FX.light=.06*hit+.24*end;FX.vignette=.41
}
function woundTape(){
 if(B<296)return intake();
 if(B<304)return musicBox();
 if(B<312)return gallery();
 return verdict()
}

