/* Point sets. The ink in the counter of a letter is as significant as
   the ink along its edges. Re-sample the actual paths, including kerning. */
function wordCloud(face,text,w=151,h=51,space=12){
 const key=[face,text,w,h,space].join('~');
 if(samples.has(key))return samples.get(key);
 const old=C;C=surface(w+4,h+4,{willReadFrequently:true});
 fit(face,text,w*.5+2,h*.5+2,w,h,white,{space});
 const bits=C.getImageData(2,2,w,h).data;C=old;
 let pts=[];
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const k=j*w+i,ink=bits[k*4+3]/255;
   if(ink<.32)continue;
   pts.push({x:i,y:j,k,u:(i+.5)/w,v:(j+.5)/h,a:ink,seed:hash(k+84),q:hash(k+341),m:hash(k+623)})
 }
 const data={pts,w,h};samples.set(key,data);return data
}
function migrating(data,x,y,w,h,fn,palette,unit=1,block=false){
 const ink=palette.map(()=>new Path2D()),unitX=w/data.w*.5,unitY=h/data.h*.5;
 const base=min(unitX,unitY)*unit;
 push(x,y);
 for(const a of data.pts){
   const p=fn(a,(a.u-.5)*w,(a.v-.5)*h);
   if(!p||p[2]<=0)continue;
   const [xx,yy,k,i=0]=p;
   const radius=base*k*a.a;
   if(radius<.04)continue;
   const d=ink[i];
   if(block)d.rect(xx-radius,yy-radius,radius*2,radius*2);
   else{d.moveTo(xx+radius,yy);d.arc(xx,yy,radius,0,U)}
 }
 for(let j=0;j<ink.length;j++)pen(ink[j],palette[j]);pop()
}
function tracePoints(t,x,y,r,col=flush,n=54,w=5,angle=0){
 const d=new Path2D();
 push(x,y,angle);
 for(let j=0;j<n;j++){
    const v=(j+1)/n;
    if(t<v)break;
    const [px,py]=visitor.move(v);
    const xx=r*px,yy=r*py,rad=w*(.81+.34*hash(j));
    d.moveTo(xx+rad,yy);d.arc(xx,yy,rad,0,U)
 }
 pen(d,col);pop()
}
function starChart(x,y,rX,rY,colour,tilt=0,n=244,time=T){
 push(x,y,tilt);
 const crosses=new Path2D(),motes=new Path2D(),stars=new Path2D();
 for(let j=0;j<n;j++){
    const u=2*hash(j+216)-1,v=2*hash(j+971)-1;
    const a=hash(j+743);
    const k=1+.07*cos(time*.56+3*a);
    const x0=rX*u*k+24*sin(time+12*j),y0=rY*v*k+17*sin(time*.47+j*.91);
    const z=1+2*a+sin(2*time+j);
    if(j%17===0){
      const f=z*2.31;
      crosses.moveTo(x0-f,y0);crosses.lineTo(x0+f,y0);
      crosses.moveTo(x0,y0-f);crosses.lineTo(x0,y0+f)
    }else if(j%29===0)spark(x0,y0,z*7.41,colour,.24*k,1.23);
    else{motes.moveTo(x0+z*.72,y0);motes.arc(x0,y0,z*.72,0,U)}
 }
 L(crosses,colour,1.77);pen(motes,colour);pop()
}
function cubes(cx,cy,z,rx,ry,rz,color=aoi,opts={}){
 const {n=10,point=0,proj=4.2,guide=0,dot=0,wire=1.65}=opts;
 const view=projection({x:cx,y:cy,z,rx,ry,rz,f:proj});
 const path=new Path2D(),secondary=new Path2D(),field=new Path2D();
 for(let j=0;j<=n;j++){
   const a=2*j/n-1;
   for(let k=0;k<=n;k++){
      const b=2*k/n-1;
      if(dot>0){
        for(let i=0;i<=n;i++){
           const [x0,y0,f]=view(a,b,2*i/n-1);
           const r=dot*f**1.7;
           field.moveTo(x0+r,y0);field.arc(x0,y0,r,0,U)
        }
      }
      const edge=abs(b)===1&&abs(a)===1;
      if(!edge&&(!guide||(abs(b)!==1&&abs(a)!==1)))continue;
      for(let v=0;v<3;v++){
        const u=s=>v===0?view(a,b,s):v===1?view(a,s,b):view(s,b,a);
        const d=edge?path:secondary;
        d.moveTo(...u(1));d.lineTo(...u(-1));
        if(point&&edge){const [x0,y0,d0]=u(-1);disc(x0,y0,point*d0,color)}
      }
   }
 }
 if(guide)L(secondary,alpha(color,guide),1.19);
 if(dot)pen(field,color);
 L(path,color,wire);
 return view
}
function rosette(x,y,r,col,n=6,k=.53,twist=0,stroke=1.47,grades=13,t=0){
 push(x,y,twist);
 const d=new Path2D();
 for(let i=0;i<grades;i++){
   const z=i/(grades-1),a=U*z/n+t;
   const radius=r*(.77+.23*cos(z*3.9+t));
   const points=seq(168,v=>{
      const p=v*U,q=(1-n)*p+a;
      const w=k+.11*cos(U*z+t);
      return [radius*(cos(p)*w+(1-w)*cos(q)),radius*(sin(p)*w+(1-w)*sin(q))]
   });
   d.moveTo(...points[0]);for(let j=1;j<points.length;j++)d.lineTo(...points[j])
 }
 L(d,col,stroke);pop()
}
function orbitRibbon(x,y,r,rd,a,t,col,w=1.9,rounds=37,step=3.1){
 const d=new Path2D();
 for(let j=0;j<rounds;j++){
   const f=j/rounds,g=cos(U*f+t);
   const p=ellipsePts(x,y,r+step*j,rd+step*j*.84,a+.18*g,0,U,94);
   d.moveTo(...p[0]);for(let j=1;j<p.length;j++)d.lineTo(...p[j])
 }
 L(d,col,w)
}

