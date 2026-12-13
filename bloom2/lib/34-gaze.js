/* 14 • The solution and the proof do not have the same outline.
   Camera marks are in unprinted, normalized coordinates on the eye plate. */
function irisPlate(w=2011,x=X,y=496,occlusion=0){
 const iris=[.5,.5],drop=[.593,.856];
 const h=w*941/1672;
 const at=(u,v)=>[x+w*(u-iris[0]),y+h*(v-iris[1])];
 const a=at(...drop);
 stamp(15,x,y,w,{a:iris});
 if(occlusion>.005){
    // A pair of printing shutters closes over a page. The ink is not warped.
    const v=s(0,1,occlusion),z=1-v;
    for(let d of [-1,1]){
       const q=seq(66,u=>[u*W,y+d*(79+755*(1-.81*(2*u-1)**2))*z]);
       const m=new Path2D();
       m.moveTo(0,y+768*d);
       for(let p of q)m.lineTo(...p);
       m.lineTo(W,y+768*d);m.closePath();
       pen(m,midnight,d===1?aoi:ink,3.2);
       chain(q,blue,8.8)
    }
 }
 return {at,tear:a,pupil:[x,y],w,h}
}
function reading(){
 const {hit,p,t}=loveBeat(),v=beatIn(),z=fraction();
 const k=1-qout(0,2.26,v);
 const cx=966+43*cos(z*3.2),cy=529-42*z;
 const w=1965+873*k+76*(1-z)+36*hit;
 ground(stock);
 const look=irisPlate(w,cx,cy);
 const r=.151*w;
 const phi=.21*v;
 const col=ink;
 const enter=s(.04,2.19,v);
 ring(cx,cy,r,col,2.7,-PI*.5,-PI*.5+U*enter);
 ring(cx,cy,r*1.046,col,2.1,phi,phi+U*.72);
 tickRing(cx,cy,r*1.081,174,col,1.41,6,phi,enter,7);
 const space=67+37*p+41*k;
 disc(cx,cy,space,midnight);
 markStroke(cx,cy,space*.79,flush,11.1,{part:qout(.711,1.822,v),dot:.676});
 // The heart in the formula keeps the same centre as the iris.
 if(v<2.533)fade(s(2.531,.953,v),()=>{
    const q=theorem.map(([a,b])=>[cx+a*(r-31),cy+56+b*(r-31)]);
    chain(q,flush,4.2,true);
    const pos=q[round(fract(v*.62)*314)];
    redPoint(...pos,21,{sparkle:.9})
 });
 push(X,157,-.039+.016*sin(1.8*v));
 say(key,0,2,0,0,1418,188,midnight,{face:'I',anim:'wave',hit:blue,stroke:stock,w:12});pop();
 loveLetters(key,564,847,897,284,red,white,ink,.061-.13*z,{delay:-2.06,future:blue,edge:13});
 sub(key,1517,902,46,white,{paper:midnight,bar:650});
 FX.glow=.162;FX.split=.433+.56*p;FX.vignette=.135;FX.film=.116
}
function airborne(){
 const t=beatIn(),u=fraction(),b=stress();
 const loose=qout(.96,3.64,t,1.48);
 const x=948-289*u,y=499+41*sin(.93*t);
 const z=2147+226*u;
 ground(white);
 irisPlate(z,x,y);
 const r=260+33*b+82*sin(PI*u);
 ring(x,y,r,blue,3.17,-PI/2+loose*1.87,1.5*PI-loose*3.77);
 const f=[x,y,x+514,y-558,x+804,883,1956,163];
 const end=qout(.36,3.33,t,1.26);
 const [bx,by,dir]=deviate(f,end);
 const pts=seq(64,i=>atC(f,i*end));
 if(end>.01){
    ribbon(pts,q=>2.62*(.11+sin(PI*q)**.54),flush);
    for(let i=0;i<7;i++){
       const k=end-i/7;
       if(k<0)continue;
       const [xx,yy]=atC(f,k);
       disc(xx,yy,7.3-i*.56,flush)
    }
 }
 disc(x,y,62,midnight);
 markStroke(x,y,47,white,5.2,{dot:.48,part:1-s(.29,1.26,t)});
 papillon(bx,by,163+221*loose,dir+1.22,flush,white,.847);
 const tx=582-38*s(1,2,t);
 push(tx,161,-.074);
 bar(-456,-96,912,199,aoi);
 say(key,0,3,0,0,812,131,stock,{face:'I',hit:lemon,anim:'axis'});pop();
 push(1234,789,-.128+.066*u);
 say(key,3,0,0,-29,1003,289,flush,{hit:blue,stroke:stock,w:14,anim:'wave',time:verse().from+.053,
    glyph:(q,i,n,x,v)=>{move(41*(v-.5)*loose,-51*loose*v);C.rotate(-.134*v*loose)}});
 pop();
 sub(key,466,901,48,midnight,{bar:633,paper:stock});
 FX.glow=.113;FX.etch=.41;FX.split=.61
}
function prisoner(){
 const t=beatIn(),u=fraction(),p=stress();
 const {hit,q}=loveBeat();
 const first=wordT(key,2),second=wordT(key,3);
 const appear=qout(-.085,.454,first);
 const again=qout(-.086,.407,second);
 const nightfall=s(3.11,4.78,t);
 const rect=278-106*again+13*p;
 const z=2211+761*(1-s(.287,3.441,t));
 const x=964+32*sin(t),y=478;
 ground(night);
 const look=irisPlate(z,x,y);
 const col=midnight;
 const r=138+32*p;
 const width=832-446*again;
 const release=s(2.16,4.91,t);
 // The whole world remains on the outside of the brackets.
 for(let i=0;i<2;i++){
    const d=i?1:-1;
    const a=1-qout(-.333,.591,i?second:first);
    const xx=x+d*(rect+486*a);
    fit('R',d===-1?'(':')',xx,y+42,123,337+89*(1-again),ink,{stroke:stock,w:11})
 }
 disc(x,y,r,midnight);
 const m=119-37*again;
 seal(x,y,m,stock,midnight,.074*t,flush);
 if(again){
    dragbox(x-rect+3,y-rect+3,rect*2-6,rect*2-6,blue,true,4);
    const h=rect;
    for(let j=-3;j<=3;j++){
       const x0=x+rect*j/3;
       bar(x0-6,y-h,12,2*h*again,blue)
    }
 }
 const k=.056-.098*u;
 push(X,159,k);
 const r2=174+28*appear;
 say(key,0,2,-452,0,462,156,black,{face:'I',anim:'drop',hit:blue,stroke:white,w:12});
 say(key,2,3,256,0,881,r2,ink,{anim:'axis',hit:flush,future:night,stroke:white,w:12,space:8});
 pop();
 const below=wordT(key,3);
 push(541,811,-.067);
 say(key,3,4,-89,0,679,189,ink,{future:ink,stroke:white,w:12,time:verse().on+.817,anim:'axis',hit:flush});
 say(key,4,5,388,0,161,146,midnight,{stroke:white,w:9,face:'I',time:verse().on+1.611,hit:flush});
 pop();
 loveLetters(key,1413,826,753,232,flush,white,blue,.031,{delay:-1.866,edge:11});
 sub(key,X,997,45,white,{paper:midnight,bar:668});
 FX.glow=.139;FX.vignette=.19;FX.etch=.412;FX.split=.614+.914*hit
}
function eyes(){
 switch(key){
    case 404:return reading();
    case 408:return airborne();
    case 412:return prisoner()
 }
}

