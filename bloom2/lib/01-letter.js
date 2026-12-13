/* Letterpress. Glyphs are paths. All five type cuts share a 1000-unit em.
   Baselines, individual counters and side bearings remain accessible in every layout. */
const clusters=new Map();
function run(face,text,spacing=0){
 const id=face+'|'+spacing+'|'+text;
 let cached=clusters.get(id);if(cached)return cached;
 const f=facebank[face],han=face==='H';
 let x=0,left=Infinity,right=-Infinity,prev='',letters=[];
 for(const ch of text){
   let g=(ch==='　'?[750,'',[0,0,0,0]]:f.g[ch])||facebank.S.g[ch]||facebank.S.g['?'];
   x+=f.k[prev+ch]||0;
   const [advance,data,box]=g;
   if(data){left=min(left,x+box[0]);right=max(right,x+box[2])}
   letters.push({ch,x,advance,data,box,center:x+advance*.5});
   x+=advance+spacing;prev=ch
 }
 if(!Number.isFinite(left)){left=0;right=x}
 const width=right-left,h=han?895:f.h,mid=han?361:h*.5;
 cached={letters,width,h,mid,left,right,len:x-spacing,face};
 if(clusters.size<3800)clusters.set(id,cached);
 return cached
}
function inkLetter(glyph,fill,stroke,w){
 if(!glyph.data)return;
 const p=outline(glyph.data);
 if(stroke&&w>0){C.strokeStyle=stroke;C.lineWidth=w;C.stroke(p)}
 if(fill){C.fillStyle=fill;C.fill(p)}
}
function compose(text,face,width,height,opt={}){
 const r=run(face,text,opt.space||0);
 const sy=height/r.h,want=width?width/r.width:sy;
 const sx=width?(opt.natural?min(want,sy):want):sy;
 const align=opt.align||'center';
 const ax=-(align==='left'?r.left:align==='right'?r.right:r.left+r.width*.5);
 return {r,sx,sy,ax,width:sx*r.width,base:r.mid*sy}
}
function fit(face,text,x,y,width,height,col=black,o={}){
 if(!text||height<=0)return;
 const {r,sx,sy,ax,base}=compose(text,face,width,height,o);
 push(x,y,o.r||0);
 if(o.slant)C.transform(1,0,-o.slant,1,0,0);
 C.scale(sx,sy);
 const hairline=o.auto!==false&&(face==='I'||face==='R')&&typeof col==='string';
 const k=(o.w||(hairline?.014*height+.81:1.4))/sy;
 for(let j=0;j<r.letters.length;j++){
   const a=r.letters[j],u=ax+a.center;
   if(!a.data)continue;
   push(u,r.mid);
   if(o.glyph)o.glyph(a,j,r.letters.length);
   move(-a.advance*.5,0);
   if(hairline&&o.stroke)inkLetter(a,null,o.stroke,k+(.014*height+.81)/sy);
   inkLetter(a,typeof col==='function'?col(j,a):col,hairline?col:o.stroke,hairline&&o.stroke?(.014*height+.81)/sy:k);
   pop()
 }
 pop();return {width:r.width*sx,base}
}
function type(face,text,x,y,h,f,o){return fit(face,text,x,y,0,h,f,o)}
function txt(text,x,y,h,f,space=72,align='center',r=0){return type('S',text,x,y,h,f,{space,align,r})}
function han(text,x,y,h,f,space=113,align='center',r=0){return type('H',text,x,y,h,f,{space,align,r})}
function radialText(face,text,x,y,r,h,f,a=0,span=U,opt={}){
 const data=run(face,text,opt.space||0),z=h/data.h;
 const end=span/(data.len||1);
 const zX=opt.natural?min(z,abs(end*r)):abs(end*r);
 for(const c of data.letters){
    if(!c.data)continue;
    const phi=a+c.center*end;
    push(...polar(x,y,r,phi),phi+(span>0?1:-1)*PI/2,zX,z);
    move(-c.advance*.5,data.mid);inkLetter(c,f,opt.stroke,(opt.w||1.6)/z);pop()
 }
}
// Typeset a phrase on a moving parametric path with tangent-continuous letter orientation.
function pathText(face,text,pathFn,h,f,space=0,g={}){
 const data=run(face,text,space),z=h/data.h;
 for(const [i,v] of data.letters.entries()){
    if(!v.data)continue;
    const t=v.center/data.len,p=pathFn(t),a=pathFn(t-.001),b=pathFn(t+.001);
    const dx=b[0]-a[0],dy=b[1]-a[1];
    const k=cap(hypot(dx,dy)*500/data.len,z*(g.min??.35),z*(g.max??1.35));
    push(...p,atan2(dy,dx)*(g.roll??1),k,z);move(-v.advance*.5,data.mid);
    inkLetter(v,typeof f==='function'?f(t,i):f,g.stroke,(g.w||1.6)/z);pop()
 }
}
function vertical(text,x,y,h,col,gap=1.29){
 const ch=Array.from(text);
 for(let i=0;i<ch.length;i++)han(ch[i],x,y+(i-(ch.length-1)/2)*gap*h,h,col,0)
}
function measureLyric(face,text,h,space=0){const r=run(face,text,space);return r.width*h/r.h}
