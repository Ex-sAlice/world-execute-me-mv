/* 08 • The only time she actually touches the plane of the page. A vibration
   propagates outwards from the viewer's mark, on each sung attack. */
function touchGlass(){
 const t=beatIn(),p=fraction(),h=stress();
 const meet=s(.44,1.42,t);
 const w=1988+207*(1-p)+24*gauss(t-1.97,.47);
 const x=457+86*(1-p)+23*cos(t*1.84),y=590-28*p;
 ground(stock);
 stamp(17,x,y,w,{a:[.265,.564]});
 const col=[blue,flush,blue,flush,flush];
 for(const [j,n] of verse().vowels.entries()){
    const f=qout(-.02,3.54,B-n.on,1.32);
    if(f<=0||f>=1)continue;
    const r=73+1017*f;
    const q=(1-f)**1.77;
    const c=alpha(col[j],q);
    ring(x,y,r,c,2.3);
    ring(x,y,r+7,c,1.7,-T,-T+3.66);
    const pts=seq(271,v=>{
       const a=U*v;
       const b=sin(4*a+t*3)+sin(7*a-t*1.6)+.42*sin(15*a-T*2);
       return polar(x,y,r+18+(4+16*A.voice)*sin(a*51-5*t)*sin(3*a+2*t)+8*b,a)
    });
    chain(pts,c,(1.8+1.7*q))
 }
 glow(x,y,320+64*h,white,.868);
 const r=76+9*h;
 disc(x,y,r+8,white);
 markStroke(x,y,r*.87,flush,12.16,{part:qout(0,.89,t),dot:.72});
 ring(x,y,r+7,flush,3.47,-T,-T+U*meet);
 tickRing(x,y,r+27,64,flush,1.52,6+6*h,T*.62,meet,8);
 const j=x+208*cos(t*.42),k=y-243-26*sin(t*3);
 if(meet>.05){
    line(x+94,y-110,j,k,flush,1.97);spark(j,k,37*meet,flush,T,.96)
 }
 push(466,174,-.073);
 bar(-407,-108,816,216,midnight);
 say(key,0,2,0,-1,718,159,white,{face:'I',anim:'wave',hit:aqua});
 pop();
 const base=x=>862+49*sin(x*U-.59*t)+21*sin(x*U*2-2.3*t)*meet;
 const curve=v=>[86+1748*v,base(v)];
 ribbon(seq(72,v=>[v*2240-160,base((v*2240-246)/1748)]),138,aoi);
 sayOn(key,2,0,curve,206,white,{hit:aqua,anim:'wave',space:20,future:ice,strength:.64});
 sub(key,1436,84,47,midnight,{bar:647,paper:white});
 FX.glow=.153;FX.glass=.016+.153*meet;FX.light=.075*h;FX.split=.43+.87*h
}
function sewn(){
 const t=beatIn(),h=stress(),u=fraction();
 const join=qout(.88,2.56,t),out=qin(3.67,4.24,t);
 ground(white,'#e4f8ff',ice);
 const y=458;
 const z=424+23*A.bass+54*(1-join)+423*out;
 push(X,y,.36*t);
 for(let i=0;i<72;i++){
    const a=U*i/72;
    const b=i%2?alpha(aoi,.31):white;
    line(...polar(0,0,z*(.58+.33*hash(i)),a),...polar(0,0,1271,a),b,i%3?1.48:3.64)
 }
 pop();
 const r0=.057*sin(t*2.58)+.3*(1-join),off=596*(1-join);
 const sides=[-1,1];
 for(const d of sides){
   const x=X+d*off;
   ring(x,y,z*1.13,d===-1?flush:ink,2.46,-U*join*.5+.42*T,U*join*.5+.42*T);
   tickRing(x,y,z*1.16,106,d===-1?flush:ink,2,5.7,-T*.17,join*.76)
 }
 volume(draw=>{
    for(const d of sides){
       const x=X+d*off;
       const motif=knot3({path:a=>{
          const phi=a*U+PI*(d===1?1:0);
          const r=.824+.186*cos(3*phi);
          return [cos(phi)*r,sin(phi)*r,.193*sin(3*phi)+d*.061]
       },n:197,m:7,twist:3,height:.247,phase:t*1.18,rumple:.009,torsion:d*.45+t*.45});
       draw(motif,{x,y,z,rx:.23*sin(t)+.26*(1-join),ry:-r0*d,rz:.5*t+.77*(1-join)*d,
         pal:d===-1?'red':'blue',rainbow:.067,etch:.62,metal:.36,threads:52,
         type:inscription(d===-1?'YOU   YOU   YOU':'ME   ME   ME','S',{style:1}),offset:-t*.23*d,count:3,back:1})
    }
 });
 const r=(131+32*gauss(t-2.61,.24))*(1-out);
 disc(X,y,r*join,white);
 seal(X,y,r*1.34*qout(.21,1.93,t),aoi,white,-.54*t,null);
 disc(X,y,r*.55*join,white);
 markStroke(X,y,r*.44*join,flush,10,{part:qout(1.11,2.68,t),dot:.64});
 const k=1-qout(0,1.37,t);
 push(X,162+167*k,-.069+.056*join);
 say(key,0,2,0,0,1024,174,midnight,{face:'I',stroke:white,w:11,hit:flush,anim:'wave'});
 pop();
 push(X,787+21*(1-qout(.26,2.16,t)),-.025+.024*join);
 say(key,2,0,0,0,1631,251,aoi,{time:verse().from+.212,stroke:white,w:16,future:ink,hit:flush,anim:'bloom',
  glyph:(q,j,n,x,v)=>{move(0,64*(.53-v)*sin(t+U*v)*(1-join))}});
 pop();
 sub(key,X,1004,45,stock,{bar:733,paper:midnight});
 FX.glow=.15;FX.split=.82+h;FX.light=.15*gauss(t-2.4,.21)
}

/* Seven readings of "left". With every reading the vowel and the stored line
   lose more information. There is deliberately no new red ink in the last. */
function losing(){
 const count=key===240?0:(key-241)/2;
 const t=beatIn(),u=fraction(),h=stress();
 const last=wordT(key,-1),held=s(-.056,.26,last),hit=gauss(last-.012,.219);
 const z=1+.056*hit;
 const amount=(count+held)/6;
 const cold=count>=3;
 const bg=cold?['#14134b','#0f0c36','#090b24'][count-3]:['#f5f5fb','#e7eaff','#c7d6ff'][count];
 const fg=cold?stock:midnight;
 const hot=[flush,'#f42f5a','#dd436d','#f270aa','#ba89c4','#918abf'][count];
 const low=count===2?1:count===3?-1:count===5?.54:0;
 ground(bg);
 const x0=1421+58*cos(B*.89);
 const y0=499+35*cos(B*1.3);
 const radius=336-36*amount+41*hit+45*(1-u);
 const shake=hit*low;
 const gap=100*amount;
 for(let j=0;j<=count;j++){
    const y=Y+killRoll(j,count,last)*60;
    const dy=16+164*hash(921+j);
    const f=j/(count+1),a=amount*.2*(1+f)*sign(j%2-.5);
    const c=alpha(fg,.45);
    const p0=polar(x0,y0,radius+23,a+PI);
    line(0,y,p0[0],p0[1]+dy-89,c,1.52);
    line(p0[0],p0[1]+dy-89,x0+radius*.5,y0-dy,c,1.63)
 }
 disc(x0,y0,radius,bg,fg,2.7);
 for(let j=0;j<3+count;j++){
   const distance=j*(2+gap*.117);
   const x=x0+distance*noise(T*7,j*8),y=y0+distance*sin(t*4+7*j);
   const c=alpha(hot,1-j/(4+count));
   const a=4.56*j+T*(j%2?.53:-.26);
   ring(x,y,radius+distance,c,1.74,a,a+5.315-amount*4.33);
   const r=radius+distance;
   disc(...polar(x,y,r,a),j?4:9,c)
 }
 const shrink=s(-.051,.82,last);
 const mark=1-.929*amount;
 if(count<2){
    markStroke(x0-48*shrink,y0,radius*.761,hot,23,{dot:.39,part:1-.277*amount})
 }else{
    const z=(.769-.24*amount)*radius;
    const points=seq(181,v=>{
       const [a,b]=visitor.move(v);
       const s=(1.23+.81*amount)*v;
       return [a*z+125*(v-.5)*shake-48*shrink,b*z*(1+shake*.31)]
    });
    if(visitor.tap)disc(x0,y0,z*.682*mark,hot);
    const n=7+(count-2)*4;
    const l=floor(points.length/n);
    for(let j=0;j<n;j++){
       if(hash(count*703+j)>.98-.39*amount)continue;
       const f=(.18+hash(j+391)**2)*amount;
       const cut=points.slice(j*l,(j+1)*l+1);
       const dx=-f*(42+233*shrink)*amount;
       const dy=noise(T*11,j*21)*(13+36*abs(shake))*amount;
       push(x0+dx,y0+dy,(hash(j)-.5)*.34*amount);
       chain(cut,alpha(hot,.38+.62*mark),4+18*mark);
       if(count>2){
         move(-38*f,16*amount);
         chain(cut,alpha(hot,.41),2.26)
       }
       pop()
    }
 }
 const y=470;
 const tilt=low*(-.03-.039*hit);
 push(597-53*shrink,y,tilt,z);
 const f=verse().words.length-1;
 const w=count?782:945;
 bar(-w/2-22,-311,w+44,214,bg);
 say(key,0,f,0,-194,w,155,fg,{face:'I',anim:'echo',hit:hot,stroke:bg,w:6,in:.09});
 const wid=907,ht=398+91*shake+24*sin(u*3.41);
 const jump=shake*47;
 const dx0=-66*amount*held;
 const render=(q,y0,col,o)=>say(key,f,0,q,y0,wid,ht,col,{...o,in:.084,spread:.17,anim:'still',slant:.027+low*.046*held});
 for(let j=count;j>=0;j--){
   const delta=j*(8+11*held);
   const dx=j?55*noise(7*T,j*12)*amount*held:0;
   const dy=j*9*low*(1+1.2*held);
   const out=j?alpha(hot,.75-j*.087):fg;
   render(dx0+delta+dx,123+dy+jump,j?null:fg,{hit:j?null:hot,stroke:j?out:bg,w:j?1.62:5.2,future:j?null:tone(bg,fg,.33),
     glyph:(q,l)=>{move(-18*held*l*amount,shake*(l%2?24:-24))}})
 }
 if(count>=2)for(let j=0;j<2*count;j++){
    const y0=ht*(hash(j+817)-.5)+122;
    const dx=amount*227*noise(T*12,j*19)*(hit+.3);
    push();gate(-599,y0,1271,5+hash(j+82)*24);
    render(dx+dx0,123+jump,hot,{});
    pop()
 }
 pop();
 for(let j=0;j<7;j++){
    const x=92+j*76;
    if(j>=count+1)disc(x,953,11,hot);
    else{
      ring(x,953,13,fg,2.5);
      if(j===count)line(x-15,953,x+46,953,fg,3.64)
    }
 }
 sub(key,1012,951,52,fg,{space:227});
 line(1310,949,1822,949,fg,1.71);
 pierce(1310+(1-u)*477,949,38,fg,4,PI);
 FX.crack=(.16+.21*amount)*held*(.59+.41*hit);
 FX.split=.54+(2.31*amount+3.71*abs(shake))*held;
 FX.melt=amount*abs(shake)*.66;FX.etch=.42;FX.vignette=.21
}
function killRoll(j,count,v){return sin(j*5.1+6*v)*(count+1)*.1667}
function solitude(){
 const t=beatIn(),u=fraction();
 const exit=qout(-.03,1.12,t);
 const x=mix(1468,X,exit),y=488;
 const r=183+171*(1-u)+71*(1-exit);
 ground(black);
 starChart(X,Y,1103,704,alpha(ice,.711),-.12,141,T*.26);
 for(let j=0;j<7;j++){
   const b=2*PI*j/7+.086*t;
   const m=r+32+j*8+(644-86*j)*s(.31,2.83,t);
   ring(x,y,m,alpha(ice,.89-.081*j),1.83,b+1,b+5.81);
   disc(...polar(x,y,m,b+1),4.7,ice)
 }
 glow(x,y,r*1.39,blue,.47);
 stamp(14,x,y,1.765*r,{r:.11-.051*t});
 ring(x,y,r,stock,2.94);
 const shut=s(.046,.81,t);
 const ss=1-shut;
 const dx=532+157*shut;
 push(dx,414-312*shut,-.03*ss);
 say(key,0,3,0,0,mix(903,737,shut),mix(182,97,shut),stock,{face:'I',anim:'cast',hit:pink,in:.045,stroke:black,w:5.1});
 pop();
 say(key,3,5,1272,100,315,96,ice,{face:'I',anim:'wave',hit:stock,time:verse().from+.74,stroke:black,w:4.5});
 const track=548+1040*s(.95,2.69,t);
 say(key,5,0,X,834,track,103+74*s(.74,1.48,t),stock,{hit:ice,anim:'axis',reveal:.34,space:71,time:verse().from+.61});
 sub(key,X,997,43,ice,{space:234});
 FX.split=.48;FX.vignette=.34;FX.glow=.097
}
function absence(){
 switch(key){
    case 224:return refrain(false,1);
    case 228:return touchGlass();
    case 232:return refrain(true,1);
    case 236:return sewn();
    case 253:return solitude();
    default:return losing()
 }
}

