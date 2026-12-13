/* 在场证明 / A proof of presence
   x, y are in an unscaled 1920 by 1080 plane. B denotes a quarter note.
   All moving geometry can be constructed again from t, the visitor's line and the pointer. */
const {sin,cos,tan,atan2,hypot,pow,max,min,abs,round,floor,ceil,exp,sqrt,sign,PI}=Math;
const U=2*PI,D=PI/180,W=1920,H=1080,X=960,Y=540;
const timeAt=b=>(b+.5)*6/13,beatAt=t=>t*13/6-.5,seconds=9364655/44100;
const black='#080924',night='#080f47',sumi='#101565',ink='#101b9b',blue='#1634ee',deep='#0a21c6',
  ice='#92bcff',azure='#2a73ff',pale='#cad4ff',pearl='#f8f6ec',white='#fffef9',china='#eff1ff',
  ruby='#a80547',red='#ff2145',scarlet='#fa3231',pink='#ff8bca',orchid='#9550ee',lime='#e3ff53',lemon='#ffed6a',aqua='#56fbdc';
let B=0,T=0,A={},FX={},finger={x:1020,y:440,p:0},C,canvas,plate,glass,scale=1,px=1920;
const fract=x=>x-floor(x),wrap=(x,n)=>x-n*floor(x/n);
const mix=(x,y,k)=>x+(y-x)*k,cap=(x,m=0,h=1)=>min(h,max(m,x)),lerp=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
function ramp(x,y,v=B){return cap((v-x)/(y-x))}
function soften(v){v=cap(v);return v*v*(3-2*v)}
function s(x,y,v=B){return soften((v-x)/(y-x))}
function qin(x,y,v=B){return ramp(x,y,v)**3}
function qout(x,y,v=B,e=3){return 1-pow(1-ramp(x,y,v),e)}
function spring(x,y,v=B,f=7.45){const k=ramp(x,y,v);return 1-cos(k*f)*exp(-k*5.8)}
const both=(x,y,z,t,v=B)=>s(x,y,v)*s(t,z,v);
const pulse=(v,d=.25)=>v<0?0:exp(-v/d),gauss=(x,k=.23)=>exp(-x*x/k/k);
const swing=(a,b,v=B)=>.5-.5*cos(PI*ramp(a,b,v));
function hash(n){
 n=(n|0)+0x58b509;n=Math.imul(n^n>>>16,0x7feb352d);n=Math.imul(n^n>>>15,0x846ca68b);
 return ((n^n>>>16)>>>0)/4294967296
}
function rand(n=9){return ()=>hash(n+=0x51d)}
function noise(x,n=0){let i=floor(x);return mix(hash(i+n),hash(i+1+n),soften(x-i))*2-1}
const osc=(n,h=1,t=T)=>sin(t*h+U*hash(n));
const polar=(x,y,r,a,ry=r)=>[x+r*cos(a),y+ry*sin(a)];
const bez=(a,b,c,d,v)=>((d-3*c+3*b-a)*v*v+(3*c-6*b+3*a)*v+3*(b-a))*v+a;
const atC=(z,t)=>[bez(z[0],z[2],z[4],z[6],t),bez(z[1],z[3],z[5],z[7],t)];
const rgb=(a,b,c)=>'#'+((1<<24)+(cap(round(a),0,255)<<16)+(cap(round(b),0,255)<<8)+cap(round(c),0,255)).toString(16).slice(1);
function tone(a,b,t){let u=parseInt(a.slice(1,7),16),v=parseInt(b.slice(1,7),16);t=cap(t);
 return rgb(mix(u>>16,v>>16,t),mix(u>>8&255,v>>8&255,t),mix(u&255,v&255,t))}
function alpha(a,k){return a.slice(0,7)+round(cap(k)*255).toString(16).padStart(2,'0')}
function stops(g,colors){for(let j=0;j<colors.length;j++){const c=colors[j];if(typeof c==='string')g.addColorStop(j/(colors.length-1),c);else g.addColorStop(c[0],c[1])}return g}
function linear(x,y,u,v,...colors){return stops(C.createLinearGradient(x,y,u,v),colors)}
function radial(x,y,r,...colors){return stops(C.createRadialGradient(x,y,0,x,y,max(.01,r)),colors)}
function push(x=0,y=0,a=0,z=1,h=z){
 C.save();if(x||y)C.translate(x,y);if(a)C.rotate(a);if(z!==1||h!==1)C.scale(z,h)
}
function move(x,y=0){C.translate(x,y)}
function pop(){C.restore()}
function fade(v,fn){if(v<=.001)return;C.save();C.globalAlpha*=min(1,v);fn();C.restore()}
function blend(mode,fn){C.save();C.globalCompositeOperation=mode;fn();C.restore()}
function cam(x=X,y=Y,z=1,r=0,ax=X,ay=Y){push(ax,ay,r,z);move(-x,-y)}
const library=new Map();
function outline(d){if(typeof d!=='string')return d;let path=library.get(d);
 if(!path){path=new Path2D(d);if(library.size<4096)library.set(d,path)}return path}
function clip(d,fn,rule='nonzero'){C.save();C.clip(outline(d),rule);fn();C.restore()}
function gate(x,y,w,h){C.beginPath();C.rect(x,y,w,h);C.clip()}
function pen(d,f,h,w=1,rule='nonzero'){
 d=outline(d);
 if(f){C.fillStyle=f;C.fill(d,rule)}
 if(h&&w>0){C.lineWidth=w;C.strokeStyle=h;C.stroke(d)}
 return d
}
function L(d,h=ink,w=2.1){return pen(d,null,h,w)}
function bar(x,y,w,h,f,stroke,k=1){
 if(f){C.fillStyle=f;C.fillRect(x,y,w,h)}
 if(stroke){C.lineWidth=k;C.strokeStyle=stroke;C.strokeRect(x,y,w,h)}
}
function ground(...f){bar(-2,-2,1924,1084,f.length===1?f[0]:linear(0,0,0,H,...f))}
function pill(x,y,w,h,r,f,col,k=1){const p=new Path2D();p.roundRect(x,y,w,h,r);return pen(p,f,col,k)}
function line(x,y,u,v,col,w=1.7){
 if(w<=0)return;
 C.beginPath();C.moveTo(x,y);C.lineTo(u,v);C.lineWidth=w;C.strokeStyle=col;C.stroke()
}
function disc(x,y,r,f,col,k=1){
 if(r<=0)return;
 C.beginPath();C.arc(x,y,r,0,U);
 if(f){C.fillStyle=f;C.fill()}
 if(col&&k>0){C.lineWidth=k;C.strokeStyle=col;C.stroke()}
}
function ring(x,y,r,col,w=1.5,a=0,b=U){
 if(r<=0||w<=0)return;
 C.beginPath();C.arc(x,y,r,a,b);C.strokeStyle=col;C.lineWidth=w;C.stroke()
}
function oval(x,y,a,b,f,h,w=1.6,ang=0){
 const d=new Path2D();if(a>0&&b>0)d.ellipse(x,y,a,b,ang,0,U);return pen(d,f,h,w)
}
function glow(x,y,r,h,a=.7){
 if(a<.001||r<1)return;
 bar(x-r,y-r,r*2,r*2,radial(x,y,r,alpha(h,a),[.43,alpha(h,.24*a)],alpha(h,0)))
}
function spline(points,loop=false,tau=.16,d){
 const n=points.length,shape=d||new Path2D();
 if(!n)return shape;
 if(!d)shape.moveTo(...points[0]);else shape.lineTo(...points[0]);
 for(let i=0;i<(loop?n:n-1);i++){
   const a=points[i-1]||(loop?points[n-1]:points[0]),b=points[i],c=points[(i+1)%n],e=points[i+2]||(loop?points[(i+2)%n]:points[n-1]);
   shape.bezierCurveTo(b[0]+tau*(c[0]-a[0]),b[1]+tau*(c[1]-a[1]),c[0]-tau*(e[0]-b[0]),c[1]-tau*(e[1]-b[1]),...c)
 }
 if(loop)shape.closePath();
 return shape
}
function path(points,loop=true){
 const d=new Path2D();if(!points.length)return d;
 d.moveTo(...points[0]);for(let i=1;i<points.length;i++)d.lineTo(...points[i]);
 if(loop)d.closePath();return d
}
function poly(a,f,h,w){return pen(path(a),f,h,w)}
function chain(a,h,w=1.6,loop=false){return L(path(a,loop),h,w)}
function swell(a,h,w=1.6,loop=false){return L(spline(a,loop),h,w)}
function lineC(v,h,w=1.6){
 C.beginPath();C.moveTo(v[0],v[1]);C.bezierCurveTo(v[2],v[3],v[4],v[5],v[6],v[7]);C.strokeStyle=h;C.lineWidth=w;C.stroke()
}
function seq(n,fn,a=0,b=1){const points=[];for(let i=0;i<=n;i++)points.push(fn(mix(a,b,i/n),i));return points}
function sides(points,width,offset=0){
 let lo=[],hi=[],l=points.length;
 for(let j=0;j<l;j++){
    let a=points[max(j-1,0)],p=points[j],b=points[min(j+1,l-1)];
    let dx=b[0]-a[0],dy=b[1]-a[1],v=j/(l-1),u=1/(hypot(dx,dy)||1);
    let w=typeof width==='function'?width(v,j):width;
    let m=(w+offset)*u,n=(w-offset)*u;
    lo.push([p[0]-dy*m,p[1]+dx*m]);hi.push([p[0]+dy*n,p[1]-dx*n])
 }
 return [lo,hi]
}
function ribbon(points,width,f,h,w,tau=.16){
 const [l,r]=sides(points,width),d=spline(l,false,tau);
 spline(r.reverse(),false,tau,d);d.closePath();return pen(d,f,h,w)
}
function brush(v,col,w=1.6,peak=.42,n=11){
 const points=seq(n,t=>atC(v,t));
 return ribbon(points,t=>w*(.015+.985*max(0,sin(PI*(t<peak?t*.5/peak:.5+(t-peak)*.5/(1-peak))))**.78),col)
}
function spark(x,y,r,f,a=0,v=1){
 if(r<.2)return;
 push(x,y,a,r/100,v*r/100);
 pen('M-100 0C-14-7-8-15 0-100C9-12 16-8 100 0C15 8 9 15 0 100C-9 13-17 9-100 0Z',f);pop()
}
function cross(x,y,r,f,w=1.5){line(x-r,y,x+r,y,f,w);line(x,y-r,x,y+r,f,w)}
function tickRing(x,y,r,n,f,weight=2,l=10,a=0,pct=1,m=4){
 const d=new Path2D(),d2=new Path2D();
 for(let j=0;j<n*pct;j++){
   const k=a+U*j/n,q=j%m?d:d2;
   q.moveTo(...polar(x,y,r,k));q.lineTo(...polar(x,y,r+(j%m?l:l*2.45),k))
 }
 L(d,f,weight);L(d2,f,weight*1.54)
}
function pear(x,y,r,f,h,a=0,k=1){
 push(x,y,a,r/10,k*r/10);pen('M0-10L6 0L0 10L-6 0Z',f,h,14/r);pop()
}
