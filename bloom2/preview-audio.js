// Only included in the optional public preview. No server, storage or audio upload.
(()=>{
 const audio=document.getElementById('audio');
 const stage=document.getElementById('sheet');
 const edition=document.getElementById('edition');
 const transport=document.getElementById('transport');
 const loading=document.getElementById('tip');
 const style=document.createElement('style');
 style.textContent=
  '#trackButton{position:absolute;right:3.7%;bottom:6.4%;border:1px solid #29378b77;border-radius:40px;width:auto;height:auto;'+
  'display:flex;align-items:center;gap:.58em;background:#fbfbffed;color:#0d164c;font-size:clamp(11px,1.12vw,19px);'+
  'padding:.64em 1.1em;font-weight:550;letter-spacing:.035em;line-height:1.35;box-shadow:0 1px 6px #10103a18}'+
  '#trackButton::before{content:"";background:#2235dc;width:.55em;height:.55em;border-radius:50%}'+
  '#trackButton[data-track=yes]::before{background:#e51d43}#trackButton:hover{background:white;border-color:#2235dc}'+
  '#trackButton:focus-visible{outline:2px solid #2235dc}'+
  '#trackAlert{position:absolute;bottom:16%;right:3.7%;margin:0;max-width:91%;color:white;background:#101337ef;'+
  'border-radius:14px;padding:.8em 1em;pointer-events:none;font-size:clamp(11px,1.1vw,15px)}';
 document.head.appendChild(style);
 const choose=document.createElement('button');
 choose.id='trackButton';choose.type='button';choose.hidden=true;
 const picker=document.createElement('input');
 picker.id='trackFile';picker.type='file';picker.accept='audio/*';picker.hidden=true;
 const note=document.createElement('p');
 note.id='trackAlert';note.setAttribute('role','status');note.hidden=true;
 stage.append(choose,picker,note);

 // A generated 8-bit mono WAV keeps native media time, seeking and replay
 // identical to the audio-backed interface. All sample values are zero signal.
 function silentClock(duration){
    const rate=8000,frames=Math.round(duration*rate);
    const bytes=new Uint8Array(44+frames+(frames%2));
    const view=new DataView(bytes.buffer);
    const write=(pos,text)=>bytes.set(new TextEncoder().encode(text),pos);
    const u16=(i,n)=>view.setUint16(i,n,true),u32=(i,n)=>view.setUint32(i,n,true);
    write(0,'RIFF');u32(4,bytes.length-8);write(8,'WAVEfmt ');u32(16,16);
    u16(20,1);u16(22,1);u32(24,rate);u32(28,rate);u16(32,1);u16(34,8);
    write(36,'data');u32(40,frames);bytes.fill(128,44,44+frames);
    return new Blob([bytes],{type:'audio/wav'})
 }
 let current=null,timer=0;
 function setTrack(file){
    const old=current;
    current=URL.createObjectURL(file||silentClock(seconds));
    audio.src=current;
    choose.dataset.track=file?'yes':'no';
    choose.textContent=file?'已载入 · 更换配乐':'静音预览 · 选择配乐';
    choose.title=file?'点击更换本地音轨':'选择本地音轨。也可以直接落笔，静音预览全片。';
    document.getElementById('quiet').hidden=!file;
    document.getElementById('gain').hidden=!file;
    if(old)URL.revokeObjectURL(old)
 }
 const intro=()=>loading.hidden&&transport.hidden&&edition.hidden&&audio.paused;
 function update(){
    choose.hidden=!intro();
    if(choose.hidden)note.hidden=true
 }
 function say(text){
    clearTimeout(timer);note.textContent=text;note.hidden=false;
    timer=setTimeout(()=>{note.hidden=true},4400)
 }
 const observer=new MutationObserver(update);
 for(const el of [loading,transport,edition])observer.observe(el,{attributes:true,attributeFilter:['hidden']});
 for(const event of ['play','pause','ended'])audio.addEventListener(event,update);
 choose.addEventListener('click',()=>picker.click());
 picker.addEventListener('change',async()=>{
    const file=picker.files[0];picker.value='';
    if(!file||!intro())return;
    const probe=new Audio(),url=URL.createObjectURL(file);
    choose.disabled=true;
    let timeout;
    try{
       const time=await new Promise((ok,fail)=>{
          timeout=setTimeout(fail,10000);
          probe.preload='metadata';
          probe.onloadedmetadata=()=>ok(probe.duration);
          probe.onerror=fail;
          probe.src=url
       });
       if(!intro())return;
       if(!Number.isFinite(time)||Math.abs(time-seconds)>1.25){
          say('时长与分镜不符，请选择约 3 分 32 秒的录音。');return
       }
       setTrack(file);say('配乐已就绪。画一笔开始放映。')
    }catch{
       if(intro())say('无法读取这段配乐，请换一个音频文件。')
    }finally{
       clearTimeout(timeout);probe.removeAttribute('src');probe.load();
       URL.revokeObjectURL(url);choose.disabled=false;
       if(intro())stage.focus({preventScroll:true})
    }
 });
 audio.addEventListener('error',()=>{
    if(choose.dataset.track==='yes'){
       setTrack(null);say('配乐解码失败，已恢复静音预览。')
    }
 });
 setTrack(null);update()
})();
