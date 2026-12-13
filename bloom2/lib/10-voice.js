/* Voice. A piece of type knows which syllable it belongs to, when it sounds,
   where its neighbours are and where its own ink really ends. A line can pivot
   about a word, flow along a tangent or be lifted out of the paper one glyph at a time. */
let songRow=verses[0],key=0;
const rowsByTime=verses.slice().sort((a,b)=>a.on-b.on);
for(let i=0;i<rowsByTime.length;i++){
  const p=rowsByTime[i],next=rowsByTime[i+1];
  p.until=(next&&next.start<=p.end)?next.on-.053:p.end;
  if(p.start===0)p.from=-.5;else p.from=p.on-.053;
  p.len=p.until-p.from;
  p.words.forEach((w,i)=>{w.end=p.words[i+1]?.on||p.until})
}
function activeAt(b=B){const p=rowsByTime.findLast(v=>v.from<=b);return p&&b<p.until?p:null}
function verse(k=key){return typeof k==='object'?k:score.get(k)}
function fraction(k=key){const v=verse(k);return ramp(v.from,v.until)}
function beatIn(k=key){return B-verse(k).from}
function syll(k,i){const a=verse(k);return B-(a.vowels[i<0?a.vowels.length+i:i]?.on??a.on)}
function wordT(k,i){const q=verse(k);return B-q.words[i<0?q.words.length+i:i].on}
function stress(k=key,h=.21){return max(...verse(k).vowels.map(v=>pulse(B-v.on,h)))}
function sung(k=key,i=0,j=0){return verse(k).words.slice(i,j||undefined).map(w=>w.text).join(' ')}
const scores=new Map();
function letterStaff(k,i,j,opt={}){
 const q=verse(k),face=opt.face||'B',space=opt.space??(face==='B'?7:face==='S'?-22:-14);
 const capital=opt.upper??(face==='B'||face==='S');
 const code=[q.start,i,j,face,space,capital,opt.straight,opt.tight,opt.it||'',opt.comma].join('/');
 let stock=scores.get(code);if(stock)return stock;
 const v=q.words.slice(i,j||undefined);
 let script='',roll=[];
 const pieces=[];
 for(const w of v){
   const n=w.pieces.length;
   if(script.length&&!opt.tight){script+=' ';roll.push(null)}
   for(const [l,note] of w.pieces.entries()){
      let word=note.raw;
      if(opt.comma===false||(face==='B'&&!opt.comma))word=word.replaceAll(',','');
      if(!opt.straight)word=word.replaceAll("'",'’');
      if(capital)word=word.toUpperCase().replaceAll('Ù','U');
      if(opt.it&&typeof opt.it==='string'&&v.length===1&&w.pieces.length===1)word=opt.it;
      const next=w.pieces[l+1]?.on??w.end;
      const part={note,on:note.on,end:next,word:w,index:l};
      pieces.push(part);
      for(let a=0;a<word.length;a++){
         script+=word[a];roll.push({part,letter:a,amount:word.length})
      }
   }
 }
 const data=run(face,script,space);
 let top=0,bot=0,letters=[];
 data.letters.forEach((g,j)=>{
    if(!g.data||!roll[j])return;
    const {box}=g;
    top=min(top,box[1]);bot=max(bot,box[3]);
    letters.push({...roll[j],g,j,mid:(box[0]+box[2])*.5,x:g.x})
 });
 stock={q,face,data,script,letters,pieces,top,bot,mid:(bot+top)*.5,first:v[0].on,to:v.at(-1).end};
 scores.set(code,stock);
 return stock
}
function partAt(a,o){
 const {word,on,end}=a.part;
 const live=o.block?word.on:on;
 const run=o.block?word.end:end;
 const delay=o.spread??.11,shift=typeof o.shift==='function'?o.shift(a):o.shift||0;
 const wave=delay*(a.amount===1?0:a.letter/(a.amount-1));
 const t=(o.b??B)+.026-live-wave-shift;
 const at=(o.b??B)-live;
 const p=ramp(live,run,o.b??B);
 const hit=gauss(t-.044,o.tap??.158);
 const slide=s(-.058,.15,t),impulse=pulse(t,.19);
 return {a,t,at,live,run,p,hit,slide,impulse,shift,index:word.i}
}
function setLetter(g,o,k,l,r,z,glide){
 const {t,hit,impulse,slide,a}=g;
 const anim=o.anim||'press';
 const m=(1-s(-.125,.149,t))*(o.reveal??0),n=1-m;
 const y=1/z;
 let dx=0,dy=0,rot=0,sx=1,sy=1,skew=0;
 switch(anim){
   case 'still':break;
   case 'soft':dy=(3*m-3*hit)*y;sy=1+.016*hit;break;
   case 'hinge':sy=.085+.915*n;dy=-(1-sy)*k*.46;skew=.3*m;sx=1+.074*hit;break;
   case 'bloom':sx=sy=.12+.88*n+.14*hit;rot=(l%2?.19:-.19)*m;break;
   case 'drop':dy=(-1.21*m+.056*impulse)*k;rot=.16*m;sy=1-.089*hit;break;
   case 'axis':sx=max(.043,abs(cos(.5*PI*m)));dy=-18*y*hit;break;
   case 'round':dy=-k*.094*hit;rot=-.21*hit+.53*m;break;
   case 'line':sy=.064+.936*n;sx=1-.08*hit;break;
   case 'slice':dy=(l%2?-1:1)*k*(.93*m+.05*hit);skew=.11*hit;break;
   case 'bound':dy=-k*(.13*hit+.49*m);sx=1+.051*hit;sy=1+.12*hit;rot=.063*sin(PI*l*.5)*hit;break;
   case 'wave':dy=-k*.116*hit;rot=.096*cos(PI*l*.7)*hit;break;
   case 'skate':dx=-(m*.55+.058*hit)*k;skew=-.315*m+.098*hit;break;
   case 'off':sx=1-.19*hit;sy=1-.43*hit;break;
   case 'cast':dx=impulse*cos(l*.71)*.09*k;dy=impulse*sin(l*.64)*.12*k;rot=.059*cos(l*2)*impulse;break;
   case 'flip':sy=cos(PI*m);skew=.18*hit;break;
   case 'swell':sx=sy=1+.153*hit;dy=-k*.045*hit;break;
   case 'in':sx=sy=.39+.61*n;rot=.45*m;break;
   case 'echo':dy=.093*k*hit;skew=.097*hit;break;
   default:dy=k*(.018*impulse-.043*hit);sy+=.034*hit;sx-=.024*hit;break
 }
 if(o.strength!=null){
    const f=o.strength;
    dx*=f;dy*=f;rot*=f;skew*=f;sx=mix(1,sx,f);sy=mix(1,sy,f)
 }
 if(glide>0){
   const dir=o.enter||1;
   dy+=dir*k*.096*glide;skew-=dir*.17*glide
 }
 C.translate(dx,dy);if(rot)C.rotate(rot);
 if(skew)C.transform(1,0,skew,1,0,0);if(sx!==1||sy!==1)C.scale(sx,sy)
}
function onInk(g,col,o){
 const {a,t,at,hit,slide,index}=g;
 const ink=typeof col==='function'?col(g):col;
 let f=ink;
 const next=typeof o.future==='function'?o.future(g):o.future;
 if(next&&typeof ink==='string')f=tone(next,ink,slide);
 const sung=typeof o.hit==='function'?o.hit(g):o.hit;
 if(sung&&typeof f==='string'){
   const h=o.word?both(-.07,.056,g.a.part.word.end-g.a.part.word.on-.047,g.a.part.word.end-g.a.part.word.on+.11,(o.b??B)-g.a.part.word.on):hit;
   f=tone(f,sung,h)
 }
 if(o.after&&g.run<(o.b??B))f=tone(f,o.after,s(g.run,g.run+.34,o.b??B));
 return f
}
// From word i, up to (but excluding) word j. Zero for j means the end of the line.
// Unless a cap line is requested, widths and heights are actual ink bounds.
function say(k,i,j,x,y,w,h,col,o={}){
 if(w<.05||h<.05)return;
 const l=letterStaff(k,i,j,o),{data,letters,mid,top,bot}=l;
 const sx=w/data.width,sy=h/(o.cap?data.h:bot-top);
 const align=o.align||'center';
 const ax=align==='left'?0:align==='right'?1:.5;
 const origin=data.left+ax*data.width,originY=o.base?0:o.cap?-data.mid:mid;
 const n=letters.length,script=l.face==='I'||l.face==='R';
 const b=o.b??B,fadeIn=o.in??.17,t0=o.time??l.q.from;
 const reveal=o.reveal??0;
 const fadeAll=fadeIn>0?qout(t0,t0+fadeIn,b):1;
 if(fadeAll<=0)return;
 push(x,y,o.r||0);
 if(o.slant)C.transform(1,0,-o.slant,1,0,0);
 const q=o.hit||o.future;
 for(let j=0;j<n;j++){
    const a=letters[j],g=partAt(a,o);
    const arrive=reveal?mix(1,s(-.117,.073,g.t),reveal):1;
    const ratio=n>1?j/(n-1):0;
    const opacity=(o.opacity??1)*fadeAll*arrive*(o.dim?mix(o.dim,1,g.slide):1);
    if(opacity<.001)continue;
    const fill=onInk(g,col,o);
    const future=o.hollow&&g.t<0;
    const stroke=typeof o.stroke==='function'?o.stroke(g):o.stroke;
    const thick=script?(o.weight??.013*h+1.08):0;
    const edge=o.w??2.3;
    const cx=(a.x+a.mid-origin)*sx,cy=(mid-originY)*sy;
    push(cx,cy);
    C.globalAlpha*=cap(opacity);
    if(o.glyph)o.glyph(g,j,n,cx,ratio);
    C.scale(sx,sy);
    setLetter(g,o,bot-top,j,ratio,sy,1-fadeAll);
    move(-a.mid,-mid);
    const outlineColor=stroke||future&&fill;
    if(outlineColor)inkLetter(a.g,null,outlineColor,(edge*2+thick)/sy);
    if(!future&&fill)inkLetter(a.g,fill,thick?fill:null,thick/sy);
    pop()
 }
 pop()
}
function sayOn(k,i,j,fn,h,col,o={}){
 const l=letterStaff(k,i,j,o),{data,letters,mid,top,bot}=l,sy=h/(bot-top);
 const n=letters.length;
 for(let a of letters){
   const f=(a.x+a.mid-data.left)/data.width;
   const p=fn(f),u=fn(f-.001),v=fn(f+.001);
   const x=v[0]-u[0],y=v[1]-u[1];
   const g=partAt(a,o),opacity=o.reveal?s(-.166,.076,g.t):1;
   const angle=atan2(y,x)*(o.roll??1),sx=cap(hypot(x,y)*500/data.width,.25*sy,2.4*sy);
   const color=onInk(g,col,o);
   push(p[0],p[1],angle);
   C.globalAlpha*=opacity*(o.opacity??1);
   if(o.glyph)o.glyph(g,a.j,n,f);
   C.scale(sx,sy);
   setLetter(g,o,bot-top,a.j,f,sy,0);move(-a.mid,-mid);
   if(o.stroke)inkLetter(a.g,null,o.stroke,(o.w||2.6)/sy);
   const wt=l.face==='I'||l.face==='R'?(.011*h+.9)/sy:0;
   inkLetter(a.g,color,wt?color:null,wt);pop()
 }
}
function sub(k,x,y,h,col,o={}){
 const q=verse(k),v=o.text||q.cn,sp=o.space??136,entry=o.time??q.from;
 const chars=Array.from(v),n=chars.length;
 const f=(o.trail??.27)/n;
 push(x,y,o.r||0);
 const k0=stress(q);
 const a=cap((o.b??B)-entry,0,1);
 if(o.bar)bar(-o.bar/2,-h*.88,o.bar,h*1.76,o.paper||stock);
 if(o.vertical){
    for(let j=0;j<n;j++){
       const t=qout(j*f,.168+j*f,a);
       fade(t,()=>han(chars[j],(1-t)*h,(j-(n-1)/2)*(o.gap||1.29)*h,h,col,0))
    }
 }else{
    const z=h/895;
    type('H',v,0,0,h,col,{space:sp,align:o.align,glyph:(g,j)=>{
      const s=qout(j*f,.142+j*f,a);
      C.globalAlpha*=s;
      C.translate(0,(1-s)*(.29*h)/z)
    }})
 }
 pop()
}
function nextWord(k,b=B){const q=verse(k);return q.words.findLast(w=>b>=w.on)||q.words[0]}
function currentPiece(k=key,b=B){const v=verse(k);return v.vowels.findLast(p=>b>=p.on)||v.vowels[0]}
function lineHero(k,x,y,w,h,col,o={}){
 say(k,0,0,x,y,w,h,col,o)
}
function typeset(k,rows,col=midnight,o={}){
 for(const r of rows){
    const [i,j,x,y,w,h,c,f]=r;say(k,i,j,x,y,w,h,c||col,{...o,...f})
 }
}

