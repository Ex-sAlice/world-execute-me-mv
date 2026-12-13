// Local test driver. Starts its own empty browser profile, uses a private pipe or the isolated Edge instance on loopback.
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';

export const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const temp = path.join(project,'_temp');
export const delay = n => new Promise(r=>setTimeout(r,n));

export async function browser(name='chrome',opts={}){
  const exe=process.env.MV_BROWSER || (name==='edge'?'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe':'C:/Program Files/Google/Chrome/Application/chrome.exe');
  const data=path.join(temp,'test-'+name+(opts.suffix||''));
  fs.mkdirSync(data,{recursive:true});
  const viaSocket=(name==='edge');
  const started=Date.now();
  const flags=[
    '--headless=new','--no-first-run','--no-default-browser-check','--disable-background-networking',
    '--disable-default-apps','--disable-component-update','--disable-sync','--disable-extensions',
    '--mute-audio','--disable-session-crashed-bubble','--disable-breakpad','--metrics-recording-only',
    '--user-data-dir='+data,'--disk-cache-dir='+path.join(data,'cache'),'--disk-cache-size=8388608',
    '--window-size=1920,1080','--force-device-scale-factor=1',
    ...(viaSocket?['--remote-debugging-address=127.0.0.1','--remote-debugging-port=0']:['--remote-debugging-pipe']),...(opts.flags||[]),'about:blank'
  ];
  const child=spawn(exe,flags,{cwd:temp,env:{...process.env,TEMP:temp,TMP:temp},windowsHide:true,stdio:viaSocket?['ignore','ignore','pipe']:['ignore','ignore','pipe','pipe','pipe']});
  let inbound=[],serial=0,sessionId,closed=false;
  let pending=new Map(),errors=[],events=[],diagnostic='';
  child.stderr.on('data',b=>{diagnostic=(diagnostic+b.toString()).slice(-1000)});

  const quit=(code)=>{closed=true;for(const {fail,timer} of pending.values()){clearTimeout(timer);fail(new Error('Browser exited. '+code+' '+diagnostic))}pending.clear()};
  child.on('error',quit);
  let socket;
  const receive=chunk=>{
    let i;
    while((i=chunk.indexOf(0))>=0){
      if(i===0&&!inbound.length){chunk=chunk.subarray(1);continue}
      const bytes=chunk.subarray(0,i);
      const item=JSON.parse((inbound.length?Buffer.concat([...inbound,bytes]):bytes).toString('utf8'));
      chunk=chunk.subarray(i+1);inbound=[];
      if(item.id){
        const req=pending.get(item.id);if(!req)continue;
        clearTimeout(req.timer);pending.delete(item.id);
        if(item.error)req.fail(new Error('CDP '+req.method+' failed. '+item.error.message));
        else req.ok(item.result||{});
      } else {
        if(item.method==='Runtime.exceptionThrown')errors.push(item.params.exceptionDetails.exception?.description||item.params.exceptionDetails.text);
        if(item.method==='Runtime.consoleAPICalled'&&item.params.type==='error')errors.push(item.params.args.map(a=>a.value??a.description).join(' '));
        if(events.length>300)events.shift();events.push(item.method);
      }
    }
    if(chunk.length)inbound.push(chunk);
  };
  if(viaSocket){
    const portFile=path.join(data,'DevToolsActivePort');
    let debug;
    for(let i=0;i<200;i++){
      try{
        if(fs.statSync(portFile).mtimeMs>=started-25){
          const [port,endpoint]=fs.readFileSync(portFile,'utf-8').trim().split(/\r?\n/);
          if(/^\d+$/.test(port)&&/^\/devtools\/browser\/[a-z0-9-]+$/i.test(endpoint)){
            debug='ws://127.0.0.1:'+port+endpoint;
            break
          }
        }
      }catch{}
      await delay(50);
    }
    if(!debug)throw Error('No endpoint from local headless instance. '+diagnostic);
    socket=new WebSocket(debug);
    await new Promise((ok,fail)=>{socket.onopen=ok;socket.onerror=()=>fail(Error('Could not connect to test instance'))});
    socket.onmessage=e=>receive(Buffer.from(e.data+'\0'));
    socket.onclose=e=>quit(e.code);
  }else{
    child.on('exit',quit);
    child.stdio[3].on('error',()=>{});
    child.stdio[4].on('data',receive);
  }
  const send=(method,params={},session=true)=>new Promise((ok,fail)=>{
    if(closed)return fail(new Error('Browser is closed'));
    const id=++serial, timer=setTimeout(()=>{pending.delete(id);fail(new Error('Timeout '+method+' '+diagnostic))},opts.timeout||30000);
    pending.set(id,{method,ok,fail,timer});
    const m=JSON.stringify({id,method,params,sessionId:session?sessionId:undefined});
    if(socket)socket.send(m);else child.stdio[3].write(m+'\0');
  });
  const evaluate=async(expression,gesture=false)=>{
    const out=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true,userGesture:gesture});
    if(out.exceptionDetails)throw Error(out.exceptionDetails.exception?.description||out.exceptionDetails.text);
    return out.result?.value;
  };
  const load=async file=>{
    const url=typeof file==='string'&&file.startsWith('file:')?file:pathToFileURL(path.resolve(project,file)).href;
    const nav=await send('Page.navigate',{url});
    if(nav.errorText)throw Error(nav.errorText);
    for(let n=0;n<400;n++){
      try{if(await evaluate('location.href==='+JSON.stringify(url)+'&&document.readyState==="complete"'))return}catch{}
      await delay(25);
    }
    throw Error('Document did not load. '+errors.join(' '));
  };
  const close=async()=>{
    if(closed)return;
    try{await send('Browser.close',{},false)}catch{}
    for(let i=0;!closed&&i<55;i++)await delay(40);
    if(!closed){if(socket)socket.close();else child.kill()}
  };
  const viewport=(width,height,deviceScaleFactor=1)=>send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor,mobile:false});
  const click=async (x,y)=>{
    await send('Input.dispatchMouseEvent',{type:'mouseMoved',x,y});
    for(const type of ['mousePressed','mouseReleased'])await send('Input.dispatchMouseEvent',{type,x,y,button:'left',clickCount:1});
  };
  const key=async(code,key,keyCode)=>{
    for(const type of ['keyDown','keyUp'])await send('Input.dispatchKeyEvent',{type,code,key,windowsVirtualKeyCode:keyCode});
  };
  try{
    const version=(await send('Browser.getVersion',{},false)).product;
    const {targetId}=await send('Target.createTarget',{url:'about:blank'},false);
    sessionId=(await send('Target.attachToTarget',{targetId,flatten:true},false)).sessionId;
    await send('Runtime.enable');await send('Page.enable');await send('Page.bringToFront');
    await viewport(1920,1080);
    return {send,evaluate,load,viewport,click,key,close,errors,version};
  }catch(e){await close();throw e}
}
