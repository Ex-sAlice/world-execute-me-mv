/* 13 • A primer on love. Every page is ruled from the same schoolbook.
   Its theorem is solvable. The next hand on the other side is not. */
function studyPages(){
 const t=beatIn(),p=fraction(),beat=stress();
 const turn=qout(.65,2.62,t),carry=gauss(t-2,.24);
 ground(midnight,ink,midnight);
 const angle=-.134+.206*turn;
 const z=.943+.026*beat+.078*gauss(t-.052,.32);
 const y=516;
 push(X,y,angle,z);
 for(let d of [-1,1]){
   const w=876;
   push(0,0,0,d,1);
   for(let j=8;j>=0;j--){
      const dt=j*6.43;
      const col=j?j===8?blue:'#cad3ff':stock;
      const l=new Path2D();
      l.moveTo(0,-407+dt);
      l.bezierCurveTo(188,-503+dt,676,-398+dt,878+dt,-447+dt);
      l.lineTo(w+dt,375+dt);
      l.bezierCurveTo(652,423+dt,204,315+dt,0,410+dt);
      l.closePath();
      pen(l,col,night,j?2.43:4);
      if(j===0)clip(l,()=>{
         for(let i=-9;i<=9;i++){
           const y=i*53;
           lineC([0,y+7,248,y-78,645,y+16,884,y-23],alpha(aoi,.27),1.82)
         }
         bar(0,-501,241,961,linear(0,0,242,0,'#7985cb',alpha(ice,0)));
         line(791,-454,791,467,pink,2.83);
         for(let i=0;i<11;i++){
            const b=(i-5)*73;
            disc(38,b,14,night);
            line(0,b-5,37,b-5,ice,8.7)
         }
      })
   }
   pop()
 }
 for(let j=0;j<2;j++){
   const d=j===0?-1:1,x=d*448,dt=t-1.98*j;
   const k=qout(.94,1.728,dt);
   push(x,0,.022*d);
   const c=j===1?aoi:midnight;
   fit('S','0'+(j+1),292*d,-344,68,41,c);
   say(key,j*2,1+j*2,0,-139,509,198,c,{face:'I',anim:'press',hit:flush});
   say(key,1+j*2,2+j*2,0,78,695,169,c,{hit:flush,future:'#849acf',anim:'wave',space:18});
   const z=-351+701*k;
   if(k>0){
     const q=seq(25,u=>[mix(-341,z,u),211+14*sin(4*u)+21*cos(14*u)*.17]);
     ribbon(q,f=>4+6*sin(PI*f),flush)
   }
   const n=ramp(1.33,1.62,dt);
   ring(197,240,91*k,flush,4.3,.315,.315+n*U);
   if(k>.05)seal(197,240,78*k,flush,null,-.28,flush,{w:9});
   pop()
 }
 // A curved page crosses the binding during the delay before the second utterance.
 const flip=ramp(.64,2.286,t);
 if(flip>.003&&flip<.995){
   const q=sin(PI*flip);
   const cx=cos(PI*flip);
   const geom=fabric(36,16,(u,v)=>{
     const f=(1-v);
     const y=(u-.5)*.954;
     const a=PI*(1-flip)+.33*sin(f*PI)*q;
     const c=cos(a),s=sin(a);
     const x=-v*c;
     return [x,y-.048*sin(v*PI)-.039*sin(f*U),v*s*.75+.221*q*sin(PI*v),-.09*v]
   });
   move(-X,-Y);
   fade(cap(q*1.71),()=>render3d(geom,{x:X,y:Y,z:839,rz:0,rx:.06,ry:.06,f:6.1,
     pal:'pearl',metal:.09,threads:22,etch:.63,border:.004,rainbow:.016,
     type:movieFilm(),count:1,offset:0,back:2,ink:ink,coverage:.41}));
   move(X,Y)
 }
 pop();
 sub(key,X,1002,46,stock,{paper:midnight,bar:753});
 FX.glow=.113;FX.vignette=.283;FX.film=.53
}
function loveBeat(row=key){
 const t=wordT(row,-1);
 const q=[t,t-.487,t-1.001];
 return {t,q,hit:max(...q.map(x=>pulse(x,.177))),p:max(...q.map(x=>gauss(x-.048,.161)))}
}
function loveLetters(k,x,y,w,h,fg,bg,hot,ang=0,o={}){
 const {t,q,hit,p}=loveBeat(k);
 const j=verse(k).words.length-1;
 const face=o.face||'B';
 const w0=w*(.97+p*.031),h0=h*(.96+.084*hit);
 const x0=x,y0=y;
 push(x0,y0,ang);
 let fade0=qout(o.delay||-.892,(o.delay||-.892)+.319,t);
 if(o.all)fade0=1;
 const z=gauss(t-.06,.146);
 fade(fade0,()=>{
   for(let i=2;i>=0;i--){
      const a=q[i];
      if(a<-.062)continue;
      const life=ramp(-.04,.83,a);
      const twist=sin(PI*life)*.14;
      const xx=(1.63-i)*72*life;
      const yy=-112*life;
      const expand=1+.039*life;
      const opacity=1-life;
      const spin=-.048*life;
      fade(opacity,()=>{
         say(k,j,0,xx,yy,w0*expand,h0*(1+.21*life),null,{face,upper:true,anim:'still',stroke:hot,w:6,r:spin,space:9})
      })
   }
   const ct=tone(fg,hot,.69*hit);
   say(k,j,0,0,0,w0,h0,ct,{face,anim:'wave',upper:true,stroke:bg,w:o.edge||12,hit:hot,space:9,future:o.future||fg,strength:.37,
      glyph:(a,j,n,x,v)=>{
         const dy=q.reduce((s0,v)=>max(s0,gauss(v-.037-.036*j,.11)),0);
         move(0,-.104*h*dy);C.rotate(dy*(j%2?.091:-.099))
      }})
 });
 pop()
}
function method(){
 const {t,hit,q}=loveBeat(),v=beatIn(),p=fraction();
 const answer=key===396;
 const fg=answer?white:midnight,bg=answer?midnight:stock,hot=answer?lemon:flush;
 ground(answer?blue:stock,answer?ink:'#badaff');
 const x=963,y=535;
 const grow=.53+.47*qout(0,2.16,v);
 const scale=grow*(1+.076*hit);
 const turn=answer?.13-.226*p:-.124+.261*p;
 push(x,y,turn,scale);
 const w=664;
 for(let i=-6;i<=6;i++){
   line(i*153,-701,i*153,712,alpha(fg,.23),1.97);
   line(-1238,i*117,1238,i*117,alpha(fg,.23),1.91)
 }
 if(!answer){
    const g=qout(.17,1.419,v);
    const r=552*(1+.081*hit);
    crackedHeart(0,54,r,0,red,'#b62c70');
    for(let i=0;i<6;i++){
       const l=1+.147*fract((.51*v)+i/6);
       const q=alpha(white,.181+i*.111);
       for(let d of [-1,1]){
          push(0,54,0,r/380*l*d,r/380*l);
          L(halfHeart,q,1.35);pop()
       }
    }
    for(let j=0;j<15;j++){
       const a=j*2.399963+t*.693;
       const r=678+191*hash(j);
       const u=r*cos(a),v0=r*sin(a)*.681;
       const f=hash(j+9);
       fit('R','abcxyz+-='[j%9],u,v0,46+54*f,41+76*f,ink,{r:.21*sin(a)})
    }
 }else{
    const phase=qout(1.62,3.73,v);
    const rol=hit*.22;
    for(let j=0;j<4;j++){
       const z=538+j*88;
       const r=z+12*j+hit*31;
       ring(0,0,r,pink,1.83);
       tickRing(0,0,r-11,96,pale,1.91,7,PI*j/48+v*.4,1,8)
    }
    const z=539+49*hit;

    for(let i=0;i<8;i++){
       const a=i*U/8-t*.097;
       const x=z*cos(a),y=z*sin(a);
       disc(x,y,59,stock);
       fit('I','!',x,y,32,76,blue,{r:a+.5*PI})
    }
    seal(0,0,z,lemon,blue,-v*.48,red,{w:12,outline:3});
    disc(0,0,202,blue);
    markStroke(0,0,183,white,21.77,{dot:.63,part:qout(.12,1.643,v)})
 }
 pop();
 const ty=234;
 if(!answer){
   push(X,ty,-.103+.081*p);
   bar(-744,-107,1488,221,midnight);
   say(key,0,3,0,0,1359,164,stock,{face:'I',hit:pink,anim:'wave'});pop()
 }else{
   push(X,ty,-.073+.038*p);
   bar(-763,-112,1526,222,stock);
   say(key,0,4,0,0,1408,171,blue,{face:'I',hit:flush,anim:'wave'});pop()
 }
 loveLetters(key,X,660,1218,421,answer?white:stock,answer?ink:midnight,answer?pink:lemon,turn*.49,{all:true,future:answer?ice:pale});
 sub(key,X,988,47,answer?blue:midnight,{paper:stock,bar:774});
 FX.glow=.122;FX.split=.62+.82*hit;FX.light=.071*hit
}

function askMe(){
 const t=beatIn(),u=fraction(),k=s(1.31,2.46,t);
 const open=qout(-.01,.98,t,2.43);
 ground('#ffbeda',stock);
 push(X,Y,.194-.39*k);
 for(let i=-19;i<=19;i++)line(i*71,-908,i*71,908,'#c085a9',1.83);
 pop();
 // The book in the previous lesson reopens here. The speaker and the
 // listener are the two dots under the questions, on either side of it.
 const x=X-36+24*k,y=38-21*u+181*(1-open);
 const w=1062+21*u;
 const x0=x-w/2;
 push(x,y);
 const page=path([[-.5*w,0],[.5*w,0],[.5*w,.73*w],[.418*w,w],[-.391*w,w],[-.5*w,.73*w]]);
 clip(page,()=>{
    stamp(36,0,0,w,{a:[.5,0],under:[-5,7,ink]})
 });
 pop();
 for(let j=0;j<2;j++){
    const d=j?1:-1;
    const v=wordT(key,2*j),h=gauss(wordT(key,2*j+1)-.051,.215);
    const f=1-qout(-.126,.68,v);
    const col=j?blue:flush;
    const call=j?k:1-k;
    const cx=X+d*(390+210*open)+23*(1-call),cy=451+113*call;
    const sx=.594+.098*call+.036*h;
    const rot=d*(.121+.09*f-.03*call);
    const px=cx+sx*(6*cos(rot)-298*sin(rot)),py=cy+sx*(298*cos(rot)+6*sin(rot));
    const tail=[px,py,px-52*d,1096,814+398*d,807,x+420*d,1130];
    const s0=qout(-.136,.88,v);
    if(s0>.003){
       const seg=seq(55,v=>atC(tail,v),0,s0);
       chain(seg,stock,15);
       chain(seg,col,5.04);
       for(let m=0;m<5;m++){
          const q=fract(.52*v+m/5);
          if(q>s0)continue;
          const a=atC(tail,q);
          disc(...a,10,stock,col,3.19);
          if(m===0)spark(...a,36,col,0,.94)
       }
    }
    push(cx,cy,rot,sx);
    fit('R','?',0,0,671,815,null,{stroke:col,w:7.51});
    fade(.46+.54*s(-.094,.16,v),()=>{
       fit('R','?',0,0,677,831,col);
       disc(6,298,132,stock,col,9);
       if(j)seal(7,298,103,blue,white,t*.63);
       else markStroke(7,298,88,flush,13,{dot:.62})
    });
    bar(-417,-229,834,249,midnight);
    say(key,j*2,j*2+1,0,-109,777,196,white,{hit:j===0?pink:ice,future:pale,anim:'axis',in:.071,space:11});
    say(key,j*2+1,2*j+2,0,86,333,138,col,{face:'I',upper:false,comma:false,hit:midnight,anim:'swell',stroke:stock,w:11});
    pop();
    // The reflection is on the rim; leave the eyes visible above both lenses.
    const lx=x0+(j?.698:.392)*w,ly=y+(j?.554:.621)*w;
    if(h>.003){
       glow(lx,ly,122*h,lemon,.49*h);
       spark(lx,ly,64*h,blue,.27,1.31);
       spark(lx,ly,51*h,white,.19,1.35)
    }
 }
 sub(key,X,1008,48,white,{bar:622,paper:midnight});
 FX.split=.41+A.accent*.94
}
// Positive branch of r² - 1 = |x|^(2/3) y. A single monotone root in every direction.
const theorem=seq(314,q=>{
 const a=q*U,c=cos(a),v=sin(a);
 let m=.01,n=3;
 for(let j=0;j<18;j++){
    let r=(m+n)*.5;
    if(r*r-1-pow(abs(r*c),2/3)*r*v>0)n=r;else m=r
 }
 return [m*c,-m*v]
});
function algebra(){
 const t=beatIn(),u=fraction(),g=stress();
 const pull=1-qout(0,1.842,t);
 const r=288+51*A.bass+177*pull;
 const cx=995+326*pull-103*u,cy=471;
 const lift=qout(.07,1.77,t);
 ground(white,'#d4e5ff');
 push(cx,cy,-.13+.21*u);
 for(let k=-9;k<=9;k++){
    const w=k*101;
    line(w,-851,w,851,k?aoi:midnight,k?1.09:3.14);
    line(-1406,w,1406,w,k?alpha(aoi,.5):midnight,k?1.1:3.17);
    for(let d of [-1,1]){
      if(k===0||d===-1)continue;
      line(w,-9,w,9,midnight,3.22);
      line(-9,w,9,w,midnight,3.22)
    }
 }
 for(let j=0;j<7;j++){
    const q=fract(-.23*t+j/7),z=r*(.71+q*.349);
    const dots=theorem.slice(0,1+round(lift*314)).map((p,j)=>[p[0]*z,p[1]*z+51]);
    if(j===0&&dots.length>256)pen(path(dots),alpha(red,.329));
    chain(dots,j===2?flush:alpha(ruby,.781*q+.131),j===2?7.4:2.16,lift>=1)
 }
 const phi=fract(.389*t);
 const [a,b]=theorem[floor(314*phi)];
 line(0,b*r+51,a*r,b*r+51,flush,4.26);
 line(a*r,0,a*r,b*r+51,flush,4.26);
 redPoint(a*r,b*r+51,27,{halo:.61});
 pop();
 push(1482,181,.041);
 bar(-345,-86,690,172,blue);
 const formula='(x2+y2-1)3=x2y3';
 fit('I',formula,0,0,632,71,white,{space:19,glyph:(g,j)=>{
   if(g.ch==='2'||g.ch==='3'){
      C.translate(-106,-248);C.scale(.624,.654)
   }
 }});
 pop();
 push(590,193,-.093);
 bar(-451,-122,902,232,midnight);
 say(key,0,3,0,0,795,164,white,{face:'I',anim:'wave',hit:lemon});pop();
 const y=737;
 push(X,y,.031-.092*u);
 say(key,3,0,-13,0,1644,273,midnight,{hit:flush,future:ink,anim:'hinge',stroke:stock,w:15,space:9});
 pop();
 sub(key,X,985,47,white,{bar:688,paper:aoi});
 FX.light=.054*g;FX.glow=.071;FX.split=.52+.58*A.accent
}
function primer(){
 switch(key){
    case 384:return studyPages();
    case 388:case 396:return method();
    case 392:return askMe();
    case 400:return algebra()
 }
}

