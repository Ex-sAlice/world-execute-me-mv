/* 11 • Twelve strikes. The same nine matrices are sent through twelve
   different mechanisms. The four notes that form each word stay legible. */
function trialColors(j){
 return [
  [pearl,midnight,flush],[china,ink,azure],[pale,night,magenta],['#9de6f2',night,deep],
  [azure,white,lime],[blue,stock,aqua],[ink,white,pink],['#3f1159',white,flush],
  ['#380d32',nacre,pink],['#5c0730',white,red],['#310825',lemon,flush],[black,stock,red]
 ][j]
}
function strikeAt(j,t,h,x,y,r,fore,back,live){
 const p=t*.5;
 const b=gauss(t-1.52,.127);
 const a=p*U;
 const c=alpha(fore,.43);
 const z=r*(.73+.163*h);
 const angle=(j%2?-1:1)*(.38*p+.28*sin(p*U))*.71;
 const accent=alpha(live,.84);
 const f=qout(.04,.52,t),v=s(1.52,1.97,t),keep=1-v;
 switch(j){
    case 0:{
       const s0=1+.31*p;
       for(let i=0;i<4;i++){
         const phase=fract(i*.25+p);
         ring(x,y,r*(.53+phase*2),alpha(live,.81-.61*phase),2.51)
       }
       for(let i=0;i<24;i++){
          const k=i*U/24+.27*p;
          const d=r*(.67+.161*sin(k*3+a));
          line(...polar(x,y,d,k),...polar(x,y,1382,k),alpha(live,.54),i%3?1.61:4.67)
       }
       break
    }
    case 1:{
       for(let k=0;k<8;k++){
         const a=k*PI/8+.61*p;
         const v=.372*sin(t+k*1.5);
         const p0=ellipsePts(x,y,786+196*p,192-81*v,a,-t*1.83+k,0,1)[0];
         wire(x,y,786+196*p,192-81*v,a,c,1.78);
         disc(...p0,16,live)
       }
       break
    }
    case 2:{
       for(let i=0;i<9;i++){
          const q=(i+fract(t*.83))/9;
          const width=q*1430;
          const c=alpha(fore,.69-.46*q);
          const a=p+.3*i;
          ring(x,y,width,c,i%2?1.43:5.92,a,a+4.92);
          if(i%2)tickRing(x,y,width+7,117,c,1.9,9,a,.77)
       }
       break
    }
    case 3:{
       for(let i=-12;i<=12;i++){
          const y0=Y+38*i;
          const data=seq(61,u=>[u*W,y0+138*sin(2.52*U*u+.101*i+3*p)+42*cos(8*u+.91*t)]);
          chain(data,i%4?c:live,i%4?1.78:4.76)
       }
       break
    }
    case 4:{
       render3d(knot3({n:237,m:7,height:.343,twist:1,phase:p,torsion:.53*t,path:u=>{
          const v=U*u;
          return [1.12*cos(v),.492*sin(2*v),.224*sin(v)]
       }}),{x,y,z:795*(1+.074*h),rx:.49*sin(a),ry:.31*cos(t*3),rz:-.51+.91*p,pal:'midnight',metal:.34,etch:.6,threads:51,
           type:inscription('EXECUTION','B',{style:2,space:14}),count:7,offset:-t*.94,ink:ice});
       break
    }
    case 5:{
       const w=586*(1-.48*sin(p*PI));
       disc(x-w*.65,y,r*1.41,'#371984');disc(x+w*.65,y,r*1.41,'#0780d0');
       apert(x-w*.65,y,r*1.41,()=>disc(x+w*.65,y,r*1.41,'#069ab1'));
       for(let d of [-1,1]){
          ring(x+d*w*.65,y,r*1.41,fore,2.51);
          radialText('S','ME   YOU   ME   YOU   ME   YOU   ME   YOU   ',x+d*w*.65,y,r*1.27,34,ice,t*d,U)
       }
       break
    }
    case 6:{
       const u=i=>.26*sin(t*.47+5.4*i);
       for(let i=-2;i<=2;i++){
         push(X+i*447,Y+(i%2?1:-1)*177*cos(1.717*t),u(i));
         const y=183+28*i;
         for(let d of [-1,1]){
           const free=362*d;
           stamp(21,38,free,331,{r:.89*u(i),rev:d===-1,ink:ice,under:[7,4,orchid]})
         }
         pop()
       }
       break
    }
    case 7:{
       const pts=seq(169,u=>polar(x,y,493+99*cos(u*U*9+2*t),u*U+t*.433));
       poly(pts,'#ac1b51',live,6);
       stamp(22,X,Y,1116+123*h,{r:.11+.45*t,ink:magenta,under:[-18,0,ruby]});
       sprayCircle(X,Y,646,p,flush,71,2,3.14);break
    }
    case 8:{
       stamp(23,x+373-414*p,y+139,1406,{r:-.176,ink:'#9c3352'});
       for(let d of [-1,1]){
           const x0=x+d*723;
           for(let k=0;k<3;k++){
              const z=x0+106*(k-1);
              const v=[z+171,-83,z+124,286,z-231,711,z-97,1129];
              brush(v,ruby,27,.42)
           }
       }
       break
    }
    case 9:{
       const u=.3+.09*h;
       for(let l=0;l<3;l++){
         const w=(2741-312*l)*(1+.19*p);
         stamp(13,X,675+101*l,w,{ink:[ruby,red,midnight][l]})
       }
       break
    }
    case 10:{
       seal(x,y,666+121*h,live,midnight,t*.643,null);
       ring(x,y,677,white,2.81);
       break
    }
    case 11:{
       markStroke(x,y,444,flush,79,{dot:.77,spark:true,part:1-qin(1.18,1.99,t)});
       for(let d of [-1,1])for(let i=0;i<5;i++){
          const a=145*i;
          const z=174*sin(.73*i+t*3);
          const x0=x+d*(91+a);
          line(x0,0,x0+z,1080,alpha(pink,.4),1.68)
       }
       break
    }
 }
}
function executionBody(j,t,bg,fg,hot){
 const g=verse();
 const turn=j%2?1:-1;
 const slope=[0,-.119,.069,0,-.051,.038,-.11,.106,.031,-.041,.107,-.052][j];
 const h=stress(key,.157);
 const n=9,p=t/2;
 const a=sin(t*3.1);
 const y=Y+16;
 const height=390-64*(j===4||j===9)+61*(j===0||j===11);
 const w=1622;
 const mat=[0,0,1,2,2,3,3,3,3];
 const lens=[.12,.132,.12,.126,.119,.118,.068,.128,.13];
 const limit=lens.reduce((c,d)=>c+d)*.5;
 const shunt=1-qout(0,.461,t);
 const exit=qin(1.61,2.17,t);
 const tilt=slope+.011*sin(4*t)+turn*.026*shunt;
 const zoom=1+.021*h+.046*shunt;
 push(X,y,tilt,zoom);
 for(let pass=0;pass<2;pass++){
    let z=-limit;
    for(let k=0;k<n;k++){
       const letter='EXECUTION'[k];
       const a=mat[k],b=g.vowels[a];
       const delta=B-b.on-.013*(k-mat.indexOf(a));
       const tap=gauss(delta-.036,.126);
       const arrived=s(-.047,.079,delta);
       const u=k/8;
       const span=1-u;
       const wave=U*(u*.69+p*.81);
       const start=(z+lens[k]*.5)*w;z+=lens[k];
       const dist=2*u-1;
       let x=start,y=0;
       let sx=1,sy=1,angle=0,skew=0;
       let ink=tone(tone(bg,fg,j<4?.518:.58),fg,arrived);
       const on=gauss(delta,.136);
       const sign=k%2?1:-1;
       switch(j){
         case 0:sy=1+.216*tap;y=-76*tap*sign;break;
         case 1:angle=.23*sin(wave);y=93*cos(wave);sx=1+.11*tap;break;
         case 2:sy=.22+.78*abs(cos(tap*PI));skew=.129*tap;angle=-.17*tap;break;
         case 3:y=147*sin(2.29*u*PI+3.46*t);angle=.31*cos(2.29*u*PI+3.46*t);break;
         case 4:sy=.916+.16*cos(wave);angle=.174*sin(wave);y=78*sin(wave+.5);break;
         case 5:y=sign*81*(1-arrived);skew=.151*sin(PI*p);sy=1+.09*tap;break;
         case 6:y=sign*147*tap;angle=.21*sign*tap;sy=1+.08*tap;break;
         case 7:angle=sign*(.041+.13*tap);y=-81*tap;sy=1+.16*tap;skew=-.161+.15*tap;break;
         case 8:skew=-.239-.21*tap;x+=31*sign*tap;y=31*sin(13*u-3*t);break;
         case 9:sy=.87+.46*abs(dist)+.11*tap;y=-132*dist*dist+87;angle=-.173*dist;break;
         case 10:y=48*sign*sin(wave);angle=tap*.41*sign;sy=1.14-.22*tap;break;
         case 11:sy=.83+.38*tap;y=-11*sign*tap+114*exit;skew=.16*tap;break
       }
       const spaced=cap(delta/.19);
       push(x,y+exit*83*sign,angle,sx,sy);
       C.transform(1,0,skew,1,0,0);
       const pad=j===3||j===1||j===7?23:j===9?19:13;
       const width=lens[k]*w-pad;
       const hit=tone(ink,hot,.96*tap);
       const stroke=j===4?night:j===11?black:bg;
       if(pass===0){
          if(j===5||j===7||j===8||j===10){
             for(let l=4;l>0;l--){
               const r=(l+1)*(.23+tap*.27);
               fit('B',letter,turn*l*10*r,l*13*r,width,height,null,{stroke:j===8?flush:hot,w:3.7})
             }
          }
          fit('B',letter,0,0,width,height,stroke,{stroke,w:28})
       }else{
          const c=j===11?fg:hit;
          fit('B',letter,0,0,width,height,c,{stroke:c,w:1.52});
          if(j===8){
            push();gate(-134,-8,277,81);
            fit('B',letter,14+23*tap,0,width,height,bg);
            fit('B',letter,11+23*tap,-1,width,height,pink);pop()
          }
          if(j===11){
             for(let l=0;l<4;l++){
                const y0=height*(hash(k*16+l)-.5);
                const d=18+.36*tap*133;
                push();gate(-192,y0,336,7+21*noise(3*T,k*13+l));
                fit('B',letter,d*sign,0,width,height,flush);pop()
             }
          }
       }
       pop()
    }
 }
 pop()
}

function trials(){
 const t=beatIn(),u=fraction(),j=(key-320)/2;
 const [bg,fg,hot]=trialColors(j);
 const h=stress(key,.103);
 ground(bg);
 strikeAt(j,t,h,X,540,476,fg,bg,hot);
 executionBody(j,t,bg,fg,hot);
 const onset=j+s(1.42,1.938,t)*.999;
 for(let i=0;i<2;i++){
   const yi=i?975:105;
   bar(0,yi-58,1920,116,bg);
   line(0,yi-59,1920,yi-59,fg,2.8);
   line(0,yi+59,1920,yi+59,fg,2.8);
   const x=210+1500*fract((t*.07+j*.08)+.19*i);
   if(!i){
      const v=String(j+1).padStart(2,'0');
      fit('S',v,132,yi,97,68,fg,{space:2});
      const off=qout(1.393,2.076,t);
      for(let k=0;k<12;k++){
         const x=273+k*125;
         const c=k===j?hot:k<j?alpha(fg,.47):fg;
         if(k<j)cross(x,yi,19,c,3.49);
         else if(k===j){
            disc(x,yi,47+6*h,c);
            keepsake(k,x,yi,36*(1-off),bg,c,bg)
         }else keepsake(k,x,yi,32,c,bg,c,0);
         if(k+j)line(x-63,yi-27,x-63,yi+27,fg,1.61)
      }
      fit('S','12',1787,yi,97,68,fg)
   }else{
      sub(key,X,yi,51,fg,{space:445,trail:.031});
      for(let d of [-1,1]){
        const x=489*d+X;
        const fill=42.8*(.4+.6*u);
        for(let k=0;k<14;k++){
           const px=x+(k-6.5)*45;
           const ratio=k/14;
           const on=ratio<u;
           const a=ratio-.43;
           bar(px-17,yi-(on?15:2),34,on?30:4,on?hot:fg)
        }
      }
   }
 }
 FX.crack=(j>7?.133:.017)*h;FX.split=.57+.84*h+.037*j;FX.light=.043*h
}
function sixNotes(){
 const i=key-344,t=beatIn(),u=fraction(),h=stress();
 const x=X-354,y=522;
 const r=426+58*gauss(t-.04,.18);
 const colors=[white,ice,stock,ice,white,lemon];
 ground(black);
 const b=B-344,angle=-.019+.261*b;
 starChart(X,Y,1154,755,ice,.071,214,T*.34);
 for(let j=0;j<6;j++){
    const theta=(j+1)*PI/3+angle;
    const a=polar(x,y,r*1.13,theta);
    ring(x,y,r*1.13,ice,1.98,theta+.17,theta+.871);
    const m=polar(x,y,r*.997,theta);
    line(...m,...a,j<=i?stock:ice,2.36);
    if(j<=i)disc(...a,15,flush);
    else ring(...a,8,ice,2.4)
 }
 push(x,y,angle,r*.01);
 const outline=p=>L(path(p,false),black,22.46);
 const side=j=>sixfold.slice(j*48,j*48+49);
 for(let j=0;j<6;j++)L(path(side(j),false),'#2a315d',1.52);
 const end=round(48*qout(-.011,.911,t));
 C.lineCap='butt';
 for(let j=0;j<=i;j++){
    const a=side(j).slice(0,j===i?end+1:49);
    outline(a);L(path(a,false),colors[j],17)
 }
 for(let j=0;j<=i;j++){
    const cut=j===i?min(25,end+1):25;
    const a=side(j).slice(0,cut);
    outline(a.slice(1,-1));L(path(a,false),colors[j],17);if(cut===25)disc(...a.at(-1),8.42,colors[j])
 }
 const point=side(i)[end];disc(...point,8.91,flush);
 pop();
 const px=1435;
 const n=String(i+1);
 const c=colors[i];
 line(1111,299,1754,299,c,2);
 line(1111,782,1754,782,c,2);
 const w=[457,554,669,389,525,377][i];
 fit('R',n,px,172,97,137,flush,{r:.061*(i%2?1:-1)});
 say(key,0,0,px,522,w,204+17*h,stock,{face:'I',anim:'axis',in:.081,hit:lemon,space:4});
 sub(key,px,899,82,stock,{trail:.03});
 FX.light=.064*h;FX.glow=.163;FX.split=.92+.78*h
}
function closingStrike(){
 const t=beatIn(),u=fraction();
 const [bg,fg,hot]=[aoi,white,flush];
 const r=489+97*A.bass+526*qin(1.32,2.05,t);
 ground(stock);
 seal(X,Y,r,bg,white,.28+t*.46,hot);
 for(let d of [-1,1]){
   for(let j=0;j<2;j++)wire(X,Y,1193,116+j*21,d*(.218-.22*u),aoi,2.51)
 }
 push(X,Y,-.079+.12*u);
 bar(-1269,-203,2538,406,aoi);
 say(key,0,0,0,0,1681,331,fg,{anim:'cast',future:midnight,hit:aqua,space:5});
 pop();
 sub(key,X,931,55,midnight,{paper:stock,bar:481});
 FX.crack=.057*stress();FX.split=1.2*A.accent+.58
}
function twelve(){
 if(key<344)return trials();
 if(key<350)return sixNotes();
 return closingStrike()
}

