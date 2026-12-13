/* An original, fully path-based print. The same reed, mesh, angle and mark
   are projected into pen lines, independently of the display resolution.
   No screenshot, bitmap, external font, script, timestamp or input coordinates. */
function vectorEdition(id=visitor){
 const color='#10279f',paper='#f7f6f2',aqua='#84bdff';
 const V=[],cx=700,cy=972;
 const put=a=>V.push(a);
 const num=v=>round(v*10)*.1;
 const fmt=v=>String(round(v*10)/10);
 const xy=a=>fmt(a[0])+' '+fmt(a[1]);
 const point=(x,y)=>fmt(x)+' '+fmt(y);
 const lineOf=(pts,closed=false)=>'M'+pts.map(xy).join(' ')+(closed?'Z':'');
 const draw=(d,fill='none',stroke='none',w=1,more='')=>put('<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+fmt(w)+'" '+more+'/>');
 const line=(a,b,c,d=1)=>draw(lineOf([a,b]),'none',c,d);
 const ball=(x,y,r,f='none',stroke='none',w=1)=>put('<circle cx="'+fmt(x)+'" cy="'+fmt(y)+'" r="'+fmt(r)+'" stroke="'+stroke+'" stroke-width="'+fmt(w)+'" fill="'+f+'"/>');
 const reg=(x,y,l=15,h=midnight,w=1.6)=>{
    line([x-l,y],[x+l,y],h,w);
    line([x,y-l],[x,y+l],h,w)
 };
 const shine=(x,y,r,ink=flush,ratio=1.31)=>{
    put('<path fill="'+ink+'" transform="translate('+point(x,y)+') scale('+r/100+' '+ratio*r/100+')" d="M0-100Q6-6 100 0Q6 6 0 100Q-6 6-100 0Q-6-6 0-100Z"/>')
 };
 const lettering=(face,str,x,y,width,h,fill,space=0,angle=0)=>{
    const {r,sy,sx,ax,base}=compose(str,face,width,h,{space});
    const thick=face==='R'||face==='I'?max(5,.011*h/sy):0;
    put('<g fill="'+fill+'" stroke="'+(thick?fill:'none')+'" stroke-width="'+thick+'" transform="translate('+point(x,y)+') rotate('+fmt(angle)+') translate(0 '+fmt(base)+') scale('+sx.toFixed(7)+' '+sy.toFixed(7)+')">');
    for(let g of r.letters)if(g.data)put('<path transform="translate('+fmt(g.x+ax)+' 0)" d="'+g.data+'"/>');
    put('</g>')
 };
 const arc=(r,a,b,c=midnight,w=1,x=cx,y=cy)=>draw('M'+xy(polar(x,y,r,a))+'A'+point(r,r)+' 0 '+(b-a>PI?1:0)+' 1 '+xy(polar(x,y,r,b)),'none',c,w);
 const radial=(name,r,angle,span,h,c)=>{
    const row=run('S',name,83);
    const scale=h/row.h,step=span/row.len;
    for(let a of row.letters)if(a.data){
       const ang=a.center*step+angle;
       put('<path fill="'+c+'" transform="translate('+xy(polar(cx,cy,r,ang))+') rotate('+fmt((ang+PI/2)/D)+') scale('+(r*step).toFixed(5)+' '+scale.toFixed(6)+') translate('+point(-a.advance*.5,row.mid)+')" d="'+a.data+'"/>')
    }
 };
 const reed=(x,y,r,col,w,dot=.33)=>{
    if(id.tap){
       ball(x,y,r*dot,col);
       ball(x,y,r*dot*1.66,'none',col,w*.18);return
    }
    const pts=id.pts.map(p=>[x+p[0]*r,y+p[1]*r]);
    const sides0=sides(pts,(t,i)=>w*.5*id.pts[i][2]*(.71+.36*sin(PI*t)+.17*cos(t*34+id.orientation)));
    draw(lineOf(sides0[0].concat(sides0[1].reverse()),true),col,col,.51);
    ball(...pts[0],.37*w,col);ball(...pts.at(-1),.37*w,col)
 };
 const ringLogo=(cx,cy,r,c)=>{
    const a=sixfold.map(([x,y])=>[cx+r*x*.01,cy+r*y*.01]);
    const k=r/100;
    draw(lineOf(a),'none',c,17*k);
    for(let j=0;j<6;j++){
       const i=48*j;
       draw(lineOf(a.slice(i+1,i+24)),'none',paper,24*k);
       draw(lineOf(a.slice(i,i+25)),'none',c,17*k)
    }
    ball(cx,cy,.113*r,flush)
 };
 const palette=[
   [night,ink,'#2246ed','#1c38b7','#92b7ff'],
   ['#0f28a4','#6685f5','#fdfaf7','#b2caff',white],
   ['#060e58','#0d42b9',aqua,'#2565e3','#d9ebff'],
   ['#11279b','#859afa','#fffef6','#e0e5ff',white]
 ];
 put('<?xml version="1.0" encoding="UTF-8"?>');
 put('<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="1980" viewBox="0 0 1400 1980" stroke-linejoin="round" stroke-linecap="round" role="img" aria-labelledby="title desc">');
 put('<title id="title">在场证明 · '+id.tag+' · world.execute(me);</title>');
 put('<desc id="desc">Mili. 我们在同一刻，存在过。由一次落笔和片尾的立体花瓣生成的矢量印花。</desc>');
 put('<rect width="1400" height="1980" fill="'+paper+'"/>');
 draw('M51 51H1349V1929H51Z','none',midnight,1.64);
 draw('M64 64H1336V1916H64Z','none',color,.82);
 for(let x of [51,1349])for(let y of [51,1929]){ball(x,y,7,paper,midnight,1.63);reg(x,y,18.5)}
 for(let i=0;i<2;i++){
    const x=i?1349:51;
    reg(x,cy,18,midnight,2);
    ball(x,cy,11,paper,color,1.7);
    ball(x,cy,4,flush)
 }
 // Masthead and imprint.
 lettering('H','在场证明',270,151,321,64,midnight,246);
 lettering('S','A  PROOF  OF  PRESENCE',885,149,541,25,aoi,136);
 ringLogo(1232,151,56,blue);
 line([105,246],[1295,246],midnight,2.2);
 lettering('I','world.execute(me);',697,312,785,77,midnight,-16);
 ball(132,325,12,flush);
 ball(1268,325,12,flush);
 for(let i=0;i<2;i++)line(i?[1124,325]:[156,325],i?[1244,325]:[273,325],aoi,1.91);
 const rolls=[.226,-.493,-.83].map((a,k)=>[559+37*k,286-24*k,a]);
 for(let [i,p] of rolls.entries()){
    const [w,h,a]=p;
    draw(lineOf(ellipsePts(cx,cy,w,h,a,0,U,189),true),'none',i===0?flush:blue,1.24)
 }
 // Each tiny division of the outer dial corresponds to one of the 460 beats of the side.
 ball(cx,cy,532,'none',color,.87);
 ball(cx,cy,529,'none',color,2.61);
 for(let k=0;k<460;k++){
    const ang=k*U/460-PI/2;
    const len=k%20===0?21:k%5===0?13:5.8;
    const c=k%20?ink:flush;
    line(polar(cx,cy,539,ang),polar(cx,cy,539+len,ang),c,k%20?1.32:2.61)
 }
 radial('WORLD.EXECUTE(ME);     /     MILI',581,-2.019,.894,19,ink);
 for(let j=0;j<44;j++){
   const a=U*id.key(672+j),r=477+127*id.key(416+j);
   const [x,y]=polar(cx,cy,r,a);
   if(y<443&&r>518)continue;
   if(j%7===0)shine(x,y,10+11*id.key(179+j),j%2?blue:flush);
   else ball(x,y,1.6+2.3*id.key(j),j%4?color:flush)
 }
 for(let i=0;i<2;i++){
    const x=i?1276:124;
    const y=i?619:1312;
    shine(x,y,24,flush);
    line([x,y+58],[x,y+137],midnight,1.82);
    reg(x,y+151,6.3,color);
    ball(x,y-66,4.1,color)
 }

 // A second reading of the mesh as ribbons of intaglio. Sort by mean depth
 // within each whorl. The ripples are computed from the stored pressure curve.
 const k0=blossomState(id),res=31,ribs=22;
 const type=botany(id);
 const look={...k0,x:0,y:0,z:1,f:5};
 const proj=projection(look);
 const [dx,dy]=proj(0,0,.72);
 let extent=0,shapes=[];
 for(let l=0;l<4;l++){
    const g=petals(l,{...k0,res,ribs,type});
    for(let k=0;k<g.reps;k++){
       let depth=0;
       const grid=[];
       for(let j=0;j<=ribs;j++){
          const row=[];
          for(let i=0;i<=res;i++){
             const n=((k*(res+1)+i)*(ribs+1)+j)*10;
             const [x,y,_,z]=proj(g.a[n],g.a[n+1],g.a[n+2]);
             const angle=atan2(g.a[n+6],g.a[n+5]);
             const shine=(g.a[n+5]*-.43+g.a[n+6]*-.54+g.a[n+7]*.71);
             const wash=abs(shine)*.69+.061*sin(3*angle)+.23*(g.a[n+2]-.11)+g.a[n+8]+.11;
             depth+=z;
             row.push([x-dx,y-dy,wash]);
             extent=max(extent,hypot(x-dx,y-dy))
          }
          grid.push(row)
       }
       shapes.push({l,k,grid,depth})
    }
 }
 const s0=488/extent;
 shapes.sort((a,b)=>a.l-b.l||a.depth-b.depth);
 for(const [index,p] of shapes.entries()){
    const {l,k,grid}=p;
    const inks=palette[l===2&&k0.palette[l]==='blue'?0:l];
    const leaf=grid.map(row=>row.map(([x,y])=>[cx+s0*x,cy+s0*y]));
    const id0='c'+index;
    const m=leaf[ribs/2];
    const [X,Y]=m.at(-1);
    const start=m[2];
    const phi=atan2(Y-cy,X-cx);
    const tip=lerp([cx,cy],[X,Y],.941);
    const [x1,y1]=start;
    const L=grid[ribs/2];
    const end=grid[ribs/2].map(p=>p[2]);
    const k1=pow(abs(cos(phi+PI*.47)),.551);
    put('<defs><linearGradient id="'+id0+'" gradientUnits="userSpaceOnUse" x1="'+fmt(x1)+'" y1="'+fmt(y1)+'" x2="'+fmt(X)+'" y2="'+fmt(Y)+'">');
    for(let t=0;t<=5;t++){
       const bands=[ink,inks[0],inks[1],inks[2],inks[3],inks[4]];
       const vu=[0,.24,.431,.68,.91,1];
       const s=vu[t];
       const j=round(res*s);
       const c=tone(bands[t],inks[t===3?4:3],cap(end[j]*.311+.243*k1));
       put('<stop offset="'+s+'" stop-color="'+c+'"/>')
    }
    put('</linearGradient></defs>');
    const whole=leaf[0].concat(leaf.at(-1).slice().reverse());
    draw(lineOf(whole,true),'url(#'+id0+')',midnight,2.74);
    const pale0=l%2===1;
    const shade=pale0?ink:midnight;
    for(let j=0;j<ribs;j++){
       const a=leaf[j],b=leaf[j+1],v=j/ribs;
       const f=grid[j];
       const points=a.concat(b.slice().reverse());
       const s0=cap(f[19][2]);
       const light=sin(19*v+.617*k+.83*s0);
       const col=light>.16?white:shade;
       const weight=pale0?.104:.136;
       draw(lineOf(points,true),col,'none',1,'opacity="'+(.029+abs(light)*weight).toFixed(2)+'"');
       if(j>0){
          const h=cap(.21+.71*abs(cos(11*v+.31*k))+.18*f[13][2]);
          const d=light>.44?white:pale0?ink:'#9bb2ff';
          const r=j===ribs/2?2.1:j%4===0?1.2:.87;
          draw(lineOf(a),'none',d,r,'opacity="'+h.toFixed(2)+'"')
       }
    }
    for(let h=0;h<19;h++){
       const f=6+.94*h;
       const p=grid.map((column,j)=>{
          const i=cap(f+.764*sin(j*.33+phi)+2.34*(j/ribs-.5)**2,0,res-.01);
          const row=leaf[j],left=floor(i);
          return lerp(row[left],row[left+1],i-left)
       });
       const side=h%3?0:ribs-7;
       const a=p.slice(side,side+6+round(1.6*cos(h)));
       draw(lineOf(a),'none',h%2?white:ink,.94,'opacity=".51"')
    }
    draw(lineOf(whole,true),'none',color,1.77);
    draw(lineOf(leaf.at(-2)),'none',paper,1.44)
 }
 // Stamens and the visitor's pressure record at the point of contact.
 const p0=pistils({type,bloom:1,phase:k0.phase,lines:32});
 for(let j=0;j<32;j++){
    let points=[];
    for(let i=0;i<=17;i++){
       const n=((j*18+i)*4)*10;
       const [x,y]=proj(p0.a[n],p0.a[n+1],p0.a[n+2]);
       points.push([cx+(x-dx)*s0,cy+(y-dy)*s0])
    }
    draw(lineOf(points),'none',midnight,4.21);
    draw(lineOf(points),'none',lemon,2.87);
    const [a,b]=points.at(-1);
    ball(a,b,5.4,flush,paper,1.38);
    if(j%8===0)shine(a+11,b-11,12,white)
 }
 const size=88;
 ball(cx,cy,size+13,paper,midnight,2);
 ball(cx,cy,size+6,'none',color,1.53);
 ball(cx,cy,size,flush);
 reed(cx,cy,65,paper,7,.351);
 // Two fields of type and registration numbers remain scalable when printed.
 lettering('H','我们在同一刻，存在过。',712,1622,961,73,midnight,159);
 line([105,1742],[1295,1742],midnight,2.21);
 lettering('I','Mili',203,1821,196,71,blue,-21);
 lettering('S','01    /    01',454,1823,131,23,midnight,57);
 line([589,1823],[813,1823],color,1.53);
 lettering('S','NO.',884,1823,62,26,midnight,87);
 lettering('S',id.tag,1130,1823,331,51,aoi,157);
 put('</svg>');
 return V.join('\n')
}

