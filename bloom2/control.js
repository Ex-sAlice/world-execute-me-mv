/* All input paths are local to this sheet. "Intro" and "print" have
   independent, silent clocks. The film itself follows the recording. */
let insist=()=>{};
function operate(){
 const id=name=>document.getElementById(name);
 const stage=id('sheet'),foil=id('foil'),cover=id('expand'),audio=id('audio');
 const bar=id('transport'),seek=id('seek'),gain=id('gain'),msg=id('notice');
 const album=id('edition'),pause=id('pause'),tip=id('tip'),big=id('big'),speaker=id('quiet');
 const ctx=foil.getContext('2d',{alpha:true});
 const now=()=>performance.now();
 let mode='loading',finished=false,drawn=false,busy=0,due=0,dirty=true,loop=0;
 let uiUntil=0,hover=false,noticeTimer=0,lastT=-1,rebase=now(),origin=0;
 let pointer=null,raw=[],seekGrab=false,canStart=false,penActive=false;
 let initialWidth=1920,touchClock=0,reflow=0;
 const commands=[];
 const prefersStill=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
 const on=(el,name,fn,opt)=>el.addEventListener(name,fn,opt);
 const full=()=>document.fullscreenElement||document.webkitFullscreenElement;
 const duration=()=>Number.isFinite(audio.duration)&&audio.duration>.1?audio.duration:seconds;
 const atEnd=t=>t>=timeAt(448)+4.79;
 function notice(text,duration=1710){
    clearTimeout(noticeTimer);msg.textContent=text;msg.hidden=false;
    if(duration>0)noticeTimer=setTimeout(()=>msg.hidden=true,duration)
 }
 const time=t=>{const n=floor(max(0,t));return floor(n/60)+':'+String(n%60).padStart(2,'0')};
 function layOut(){
    if(!canvas)return;
    const rect=stage.getBoundingClientRect();
    const physical=rect.width*max(devicePixelRatio||1,1);
    const capWidth=glass?2560:1920;
    initialWidth=cap(physical,880,capWidth);
    resizePress(initialWidth);
    if(foil.width!==px){foil.width=px;foil.height=px*9/16}
    dirty=true;insist()
 }
 function resize(){
    cancelAnimationFrame(reflow);
    reflow=requestAnimationFrame(layOut)
 }
 function syncPlay(){
    const state=audio.paused?'no':'yes';
    pause.dataset.play=state;
    pause.setAttribute('aria-label',state==='yes'?'暂停':'播放');
    speaker.dataset.mute=(audio.muted||audio.volume===0)?'yes':'no';
    speaker.setAttribute('aria-label',speaker.dataset.mute==='yes'?'开启声音':'静音');
    gain.value=audio.muted?0:audio.volume;
    gain.style.setProperty('--fill',gain.value*100+'%');
    gain.setAttribute('aria-valuetext',round(gain.value*100)+'%')
 }
 function syncTime(){
    const sum=duration(),p=audio.currentTime;
    const m=time(p);
    if(id('position').textContent!==m)id('position').textContent=m;
    if(+seek.max!==sum){seek.max=sum;id('duration').textContent=' / '+time(sum)}
    if(!seekGrab)seek.value=p;
    seek.style.setProperty('--fill',100*cap(p/sum)+'%');
    seek.setAttribute('aria-valuetext',m+' / '+time(sum))
 }
 function ui(value,show){
    if(!value.hidden&&(value.getAttribute('aria-hidden')==='false')===show)return;
    if(!show&&value.contains(document.activeElement))stage.focus({preventScroll:true});
    value.hidden=false;
    value.inert=!show;
    value.setAttribute('aria-hidden',String(!show))
 }
 const fullscreenAvailable=!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen);
 function overlays(ts=now()){
    const ending=mode==='print'||mode==='film'&&atEnd(audio.currentTime);
    const transport=mode==='film'&&(!ending||seekGrab);
    const shown=transport&&(ts<=uiUntil||hover||seekGrab||bar.contains(document.activeElement)&&document.activeElement.matches(':focus-visible'));
    if(transport){
       syncTime();ui(bar,!!shown)
    }else if(!bar.hidden){
       if(bar.contains(document.activeElement))stage.focus({preventScroll:true});
       bar.hidden=true
    }
    const canFull=fullscreenAvailable&&mode==='intro'&&pointer===null;
    if(canFull)ui(cover,ts<=uiUntil);
    else if(!cover.hidden)cover.hidden=true;
    if(ending!==!album.hidden){
       if(!ending&&album.contains(document.activeElement))stage.focus({preventScroll:true});
       album.hidden=!ending
    }
    const cursor=mode==='loading'?'progress':mode==='intro'?'crosshair':ending?'default':shown||ts<touchClock?'default':'none';
    if(cursor!==stage.style.cursor)stage.style.cursor=cursor
 }
 function showBar(ms=1900){
    uiUntil=now()+ms;
    touchClock=uiUntil;
    overlays();insist()
 }
 function playOrWait(){
    if(mode!=='film')return;
    const n=++busy;
    const path=audio.play();
    if(path)path.catch(e=>{
       if(n!==busy||mode!=='film'||e.name==='AbortError')return;
       notice('轻点画面继续播放',4200);syncPlay();showBar()
    })
 }
 function start(points,again=false){
    if(!canStart)return;
    if(!again||!visitor)visitor=family(points||[[X,Y]]);
    if(audio.currentTime>0||audio.ended)audio.currentTime=0;
    uiUntil=0;touchClock=0;hover=false;finished=false;
    msg.hidden=true;mode='film';lastT=-1;endFocus=-1;
    stage.focus({preventScroll:true});playOrWait();
    removeFoil();dirty=true;insist();syncPlay();overlays()
 }
 function toggle(){
    if(!canStart)return;
    if(mode==='intro'){start([[X,Y]]);return}
    if(mode==='print'||audio.ended){start(null,true);return}
    if(audio.paused){
       if(atEnd(audio.currentTime)){start(null,true);return}
       playOrWait();uiUntil=0;hover=false;
       if(!seekGrab)stage.focus({preventScroll:true})
    }else{++busy;audio.pause();showBar()}
    syncPlay();insist()
 }
 function reset(){
    ++busy;audio.pause();mode='intro';visitor=null;
    if(audio.currentTime>0)audio.currentTime=0;
    rebase=now();lastT=-1;finished=false;uiUntil=0;endFocus=-1;
    msg.hidden=true;hover=false;pointer=null;raw.length=0;seekGrab=false;
    removeFoil();stage.focus({preventScroll:true});
    dirty=true;overlays();insist()
 }
 function finish(){
    if(mode!=='film'||!audio.ended)return;
    origin=now();mode='print';finished=true;dirty=true;
    endFocus=-1;hover=false;uiUntil=0;overlays();insist()
 }
 function travel(value){
    if(!canStart||!visitor||mode==='intro')return;
    if(mode==='print'){mode='film';finished=false;lastT=-1}
    const h=duration();
    audio.currentTime=cap(value,0,h-.009);
    dirty=true;showBar();syncTime();insist()
 }
 function mute(){
    if(audio.muted||!audio.volume){audio.muted=false;if(!audio.volume)audio.volume=.75}
    else audio.muted=true;
    syncPlay();showBar(1370)
 }
 function volume(v){
    audio.muted=false;audio.volume=cap(v);
    syncPlay();showBar(1370)
 }
 function changeScreen(){
    const state=!!full();
    for(let el of [big,cover,id('rotateBig')]){
       el.dataset.big=state?'yes':'no';
       el.setAttribute('aria-label',state?'退出全屏':'全屏');
       el.title=state?'退出全屏（F）':'全屏（F）'
    }
    id('rotateBig').textContent=state?'退出全屏':'全屏';resize()
 }
 async function screenToggle(){
    try{
       const target=document.documentElement;
       if(full()){
         if(document.exitFullscreen)await document.exitFullscreen();
         else document.webkitExitFullscreen()
       }else if(target.requestFullscreen)await target.requestFullscreen();
       else if(target.webkitRequestFullscreen)target.webkitRequestFullscreen();
       else notice('浏览器不支持全屏，可以横屏放映');
       stage.focus({preventScroll:true});changeScreen()
    }catch{notice('此窗口无法全屏，请用浏览器打开文件')}
 }
 function keep(){
    if(!visitor||album.hidden)return;
    const url=URL.createObjectURL(new Blob([vectorEdition()],{type:'image/svg+xml;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;
    a.download='在场证明 - '+visitor.tag+'.svg';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
    notice('印花已生成  ·  '+visitor.tag+'  ·  SVG',2031)
 }
 function point(e){
    const box=stage.getBoundingClientRect();
    return [cap((e.clientX-box.left)/box.width,0,1)*W,cap((e.clientY-box.top)/box.height,0,1)*H,e.timeStamp,e.pressure||.5]
 }
 function appendPoint(e,end=false){
    const p=point(e);
    const last=raw.at(-1);
    if(end&&last&&hypot(last[0]-p[0],last[1]-p[1])<.66)return;
    if(last&&!end&&hypot(last[0]-p[0],last[1]-p[1])<1.31&&p[2]-last[2]<13)return;
    if(raw.length>=3584)raw=raw.filter((_,i)=>i%2===0||i===raw.length-1);
    raw.push(p);penActive=true
 }
 function removeFoil(){
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,foil.width,foil.height);drawn=false;penActive=false
 }
 function trace(){
    if(!penActive||!raw.length)return;
    removeFoil();
    const old=C;C=ctx;C.setTransform(scale,0,0,scale,0,0);C.lineJoin=C.lineCap='round';
    const q=raw.at(-1);const x=q[0],y=q[1];
    for(let j=0;j<2;j++){
       const c=j?flush:white;
       const w=j?11:17;
       C.beginPath();C.moveTo(raw[0][0],raw[0][1]);
       for(let k=1;k<raw.length;k++)C.lineTo(raw[k][0],raw[k][1]);
       C.lineWidth=w;C.strokeStyle=c;C.stroke();
       disc(x,y,w*1.51,c)
    }
    ring(x,y,36,flush,2.97);C=old;drawn=true
 }

 function down(e){
    if(!canStart||pointer!==null||!e.isPrimary||e.button!==0||e.target!==stage)return;
    if(mode!=='intro'&&(mode!=='film'||!album.hidden))return;
    e.preventDefault();
    const [x,y]=point(e);
    pointer={id:e.pointerId,mode,start:[x,y],drift:0,t:now()};
    stage.focus({preventScroll:true});
    try{stage.setPointerCapture(e.pointerId)}catch{}
    if(mode==='intro'){
       raw=[];appendPoint(e);uiUntil=0;overlays();insist()
    }
 }
 function track(e){
    const [x,y]=point(e);
    finger={x,y,p:1};
    if(pointer){
       if(pointer.id!==e.pointerId)return;
       pointer.drift=max(pointer.drift,hypot(x-pointer.start[0],y-pointer.start[1]));
       if(pointer.mode==='intro'){
          const list=e.getCoalescedEvents?.();
          if(list?.length)for(const a of list)appendPoint(a);
          else appendPoint(e);
          insist()
       }
    }else if(e.pointerType!=='touch'){
       touchClock=now()+1353;
       if(mode==='intro'&&x>W*.74&&y<271)showBar(1537);
       else if(mode==='film'&&(audio.paused||y>H*.782))showBar(1832);
       else{overlays();insist()}
    }
 }
 function up(e,cancel=false){
    if(!pointer||pointer.id!==e.pointerId)return;
    const was=pointer;pointer=null;
    if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId);
    if(cancel||mode!==was.mode){raw=[];removeFoil();return}
    e.preventDefault();
    if(mode==='intro'){
       appendPoint(e,true);
       start(raw);raw=[]
    }else if(was.drift<42&&now()-was.t<802)toggle();
    else showBar()
 }
 function bind(){
    on(stage,'pointerdown',down);on(stage,'pointermove',track);
    on(stage,'pointerup',e=>up(e));
    on(stage,'pointercancel',e=>up(e,true));
    on(stage,'lostpointercapture',e=>up(e,true));
    on(stage,'pointerleave',()=>{finger.p=0;hover=false;insist()});
    on(stage,'contextmenu',e=>{if(pointer)e.preventDefault()});
    on(pause,'click',toggle);on(id('home'),'click',reset);
    on(speaker,'click',mute);on(gain,'input',()=>volume(+gain.value));
    on(seek,'input',()=>travel(+seek.value));
    on(seek,'pointerdown',()=>{seekGrab=true;showBar()});
    on(seek,'focus',()=>showBar());
    for(let e of ['pointerup','pointercancel','change','lostpointercapture']){
       on(seek,e,()=>{seekGrab=false;syncTime();showBar()})
    }
    on(bar,'pointerenter',e=>{if(e.pointerType!=='touch'){hover=true;showBar()}});
    on(bar,'pointerleave',()=>{hover=false;showBar(884)});
    cover.innerHTML=big.innerHTML;
    for(const el of [big,cover,id('rotateBig')]){
       on(el,'click',screenToggle);el.hidden=!fullscreenAvailable
    }
    for(const [j,a] of endOptions.entries()){
       const el=document.createElement('button');el.id='cmd-'+a.cmd;
       el.setAttribute('aria-label',a.label);
       const sty=el.style;
       sty.left=a.x*100/W+'%';sty.top=a.y*100/H+'%';
       sty.width=a.w*100/W+'%';sty.height=a.h*100/H+'%';
       const focus=v=>{endFocus=v;dirty=true;insist()};
       on(el,'pointerenter',()=>focus(j));on(el,'pointerleave',()=>focus(-1));
       on(el,'focus',()=>focus(j));on(el,'blur',()=>focus(-1));
       on(el,'click',()=>j===0?keep():j===1?start(null,true):reset());
       album.appendChild(el);commands.push(el)
    }
    on(document,'keydown',e=>{
       if(!canStart||e.metaKey||e.ctrlKey||e.altKey||pointer)return;
       const target=document.activeElement;
       if(target?.tagName==='BUTTON'&&(e.code==='Enter'||e.code==='Space'))return;
       if(e.key==='Tab'){
          if(mode==='film'&&!atEnd(audio.currentTime))showBar(4201);
          if(mode==='intro')showBar(2900);
          return
       }
       if(e.repeat&&!e.key.startsWith('Arrow'))return;
       switch(e.code){
          case 'Space':case 'Enter':case 'NumpadEnter':case 'KeyK':toggle();break;
          case 'KeyR':reset();break;
          case 'KeyS':if(album.hidden)return;keep();break;
          case 'KeyF':screenToggle();break;
          case 'KeyM':mute();break;
          case 'ArrowUp':case 'ArrowDown':
             volume((audio.muted?0:audio.volume)+(e.code==='ArrowUp'?.05:-.05));
             break;
          case 'ArrowRight':case 'ArrowLeft':
             travel(audio.currentTime+(e.code==='ArrowRight'?1:-1)*(e.shiftKey?1:5));break;
          case 'Home':travel(0);break;
          case 'End':travel(timeAt(448));break;
          case 'Escape':uiUntil=0;stage.focus({preventScroll:true});overlays();break;
          default:return
       }
       e.preventDefault()
    });
    for(const name of ['play','pause','playing','volumechange','seeking','seeked','loadedmetadata','durationchange','ratechange'])on(audio,name,()=>{
       dirty=true;syncPlay();insist()
    });
    on(audio,'pause',()=>{if(mode==='film'&&!audio.ended)showBar(3070)});
    on(audio,'ended',finish);
    on(audio,'error',()=>notice('浏览器未能读取内嵌音轨，请在新版 Chrome 或 Edge 中打开。',0));
    on(window,'resize',resize);on(window,'pageshow',()=>{dirty=true;resize()});
    on(document,'fullscreenchange',changeScreen);on(document,'webkitfullscreenchange',changeScreen);
    on(document,'visibilitychange',()=>{dirty=true;insist()});
    new ResizeObserver(resize).observe(stage)
 }
 function animate(ts){
    loop=0;
    if(!canStart)return;
    const p=audio.currentTime,playing=mode==='film';
    const time=playing?p:mode==='intro'?(ts-rebase)*.001:duration()+max(0,ts-origin)*.001;
    const live=mode==='film'?!audio.paused:!prefersStill&&(mode==='intro'||time-duration()<24||touchClock>ts);
    const hz=playing?60:mode==='print'?24:30;
    const elapsed=ts-due,interval=1000/hz;
    if((live&&elapsed>=-.67||dirty)&&(!playing||dirty||abs(time-lastT)>.001)){
       frame(time,playing?0:mode==='intro'?1:2);
       lastT=time;due=ts+interval-(elapsed>0?elapsed%interval:0);dirty=false
    }
    if(mode==='intro'&&penActive)trace();
    overlays(now());
    if(live||penActive||uiUntil>=ts||touchClock>=ts)insist()
 }
 insist=()=>{if(!loop)loop=requestAnimationFrame(animate)};
 function proofColours(){
    const jobs=[
       ()=>dotsOf(11,119),()=>dotsOf(11,136),()=>printInk(24,flush,stock),
       ()=>printInk(24,white,midnight),()=>printInk(24,white,flush),()=>printInk(24,white,red),
       ()=>dotsOf(13,124),()=>printInk(13,'#101064'),
       ()=>printInk(21,'#241368','#ffecfe'),()=>printInk(22,'#c60724','#ffffea'),
       ()=>printInk(22,'#12349c','#e4eaff'),()=>printInk(22,'#df1227','#fff3d9'),
       ()=>dotsOf(17,149),()=>dotsOf(11,162),
       ()=>wordCloud('B','POINTS',181,40,31),()=>wordCloud('B','POINTLESS',186,31,19),()=>wordCloud('B','FRAGMENTS',186,31,19)
    ];
    const next=()=>{
       if(!jobs.length||!canStart)return;
       jobs.shift()();later()
    };
    const later=()=>{if(window.requestIdleCallback)requestIdleCallback(next,{timeout:1700});else setTimeout(next,260)};
    later()
 }
 async function prepare(){
    openPress();startLoom();layOut();
    // Prime the curved paper shader while the illustrations are decoding.
    const ready=readPlates();
    primePaper();
    await ready;
    bind();syncPlay();syncTime();canStart=true;
    mode='intro';rebase=now();layOut();
    frame(0,1);tip.hidden=true;
    stage.focus({preventScroll:true});overlays();
    insist();setTimeout(proofColours,125)
 }
 prepare().catch(e=>{
    tip.textContent='未能完成初始化。请用新版 Chrome 或 Edge 直接打开本地 HTML 文件。';
    console.error(e)
 })
}
operate();

