/* 17 • The song ends about five seconds before the recording.
   Use that unscored time as the exposure for the print. */
const endOptions=[
 {x:101,y:748,w:404,h:108,cmd:'keep',label:'保存这朵花'},
 {x:98,y:894,w:274,h:103,cmd:'again',label:'再听一次'},
 {x:403,y:894,w:276,h:103,cmd:'new',label:'重新落笔'}
];
let endFocus=-1;
function endButtons(){
 for(let [i,a] of endOptions.entries()){
    const hot=i===endFocus;
    const fg=i?hot?aoi:midnight:white;
    const bg=i?hot?mist:stock:hot?flush:blue;
    const x=a.x,y=a.y,r=a.h*.5;
    if(!i){
       pill(x,y,a.w,a.h,r,bg);
       push(x+66,y+r);
       L('M0-22V11M-14-3L0 12 14-3M-23 10V25H23V10',fg,3.6);
       pop();
       han(a.label,x+135,y+r-1,38,fg,114,'left')
    }else{
       push(x+34,y+r);
       if(hot)disc(0,0,33,bg);
       if(i===1){
          ring(0,0,22,fg,3.31,-.57*PI,1.21*PI);
          L('M3-31L-9-22 4-13',fg,3.81)
       }else{
          L('M-23 23L-17 4 10-23 23-10-4 17ZM-17 4L-4 17M4-17L17-4',fg,3.04)
       }
       pop();
       han(a.label,x+88,y+r,33,fg,53,'left')
    }
 }
}
function blossomState(id=visitor){
 return {phase:1.25+id.key(643)*1.42,rz:.07+.114*id.bend,rx:.087+.059*id.key(33),ry:.067*(id.key(46)*2-1),
          bloom:1,pump:.16,wind:.172,quality:.951,palette:['blue','pearl',id.key(12)<.5?'blue':'cyan','pearl'],
          pistilPal:'lemon',engraved:.984,ink:flush,paper:white,markDot:.344,coat:{metal:.219,etch:1.23}}
}
function lastPrint(sec,ended=false){
 const burst=qout(.204,2.368,sec);
 const bloom=s(.51,2.817,sec);
 const set=s(1.71,3.75,sec);
 const time=sec-3.81;
 const u=sin(.56*time);
 const [dx,dy]=wander(13);
 const x=X+409*set+dx*set,y=540+dy*set;
 const tone0=blossomState();
 const angle=tone0.rz-1.14*(1-burst)+.069*u;
 const z=(461-56*set)*burst;
 ground(stock);
 if(burst>.012){
    const r=498*burst;
    tickRing(x,y,r+7,252,aoi,1.31,4.46,.121*sec,burst,7);
    ring(x,y,r,aoi,1.74,visitor.orientation,visitor.orientation+U*burst);
    ring(x,y,r-14,alpha(aoi,.54),1.31,.51+u*.269,PI*1.53+.264*u);
    const phi=.511-.086*sec;
    for(let j=0;j<2;j++){
       const tilt=-.627+.51*j+.046*u;
       const r0=555*burst;
       const w=231*burst+56*j;
       wire(x,y,r0,w,tilt,alpha(aoi,.651),1.42,phi,phi+U*burst);
       const p=orbitPoint(x,y,r0,w,tilt,phi*1.17-PI*j);
       disc(...p,j?14:7,j?flush:aoi);
       ring(...p,j?23:13,j?flush:aoi,1.87)
    }
    haze(x,y,r*1.13,blue,66,sec*.017,.93);
    if(z>7){
        const rx=tone0.rx+.047*u+.69*(1-bloom),ry=tone0.ry+.053*sin(time*.33);
        const aim=projection({x:0,y:0,z,f:5,rz:angle,rx,ry})(0,0,.72);
        const cx=x-aim[0],cy=y-aim[1];
        flower({...tone0,x:cx,y:cy,z,rz:angle,rx,ry,
          phase:tone0.phase+.361*sin(.4*time),bloom:.033+.967*bloom,wind:.154+.32*(1-burst),
          engraved:0})
    }
 }
 const redR=33+43*s(.12,1.12,sec)+11*sin(PI*set)*bloom;
 disc(x,y,redR,flush);
 markStroke(x,y,redR*.71,white,redR*.083,{part:qout(.114,1.19,sec),dot:.344});
 if(sec>.077&&sec<1.71)ring(x,y,36+326*qout(.19,2.16,sec),alpha(red,1-s(.25,1.71,sec)),2.64);
 const show=(x,y,delay,fn)=>{
    const k=qout(2.44+delay,3.68+delay,sec);
    push(x-93*(1-k),y);
    fade(k,fn);pop()
 };
 show(103,127,0,()=>{
    han('在场证明',0,0,37,aoi,317,'left');
    line(232,1,316,1,aoi,2.5);
    type('I','Mili',351,-1,44,aoi,{align:'left'})
 });
 show(99,336,.189,()=>{
    han('我们在同一刻',0,0,91,midnight,10,'left');
    fit('H','，',652,0,23,76,midnight)
 });
 show(94,501,.317,()=>{
    han('存在过',0,0,141,midnight,86,'left');
    // The period is red once more.
    disc(534,39,19,flush);
    const p=orbitPoint(634,-28,66,23,-.637,-2+.617*sec);
    wire(634,-28,66,23,-.637,flush,1.49);
    papillon(...p,86,-.43+.16*u,flush,stock,.57)
 });
 show(105,638,.468,()=>{
    fit('I','world.execute(me);',0,0,408,49,blue,{align:'left',space:-23});
    line(447,0,486,0,blue,1.52);
    txt(visitor.tag,513,1,19.5,blue,86,'left')
 });
 const a=s(4.01,4.92,sec);
 if(a)fade(a,endButtons);
 FX.glow=.092;FX.etch=.411;FX.vignette=.16;FX.split=.372
}
function printFinish(){lastPrint(T-timeAt(448))}
function afterword(){lastPrint(T-timeAt(448),true)}

