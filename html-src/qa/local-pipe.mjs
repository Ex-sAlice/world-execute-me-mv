// Optional local-only, transient pipe between the isolated capture build and ffmpeg.
// The viewer has no network access. This module is never packed in the deliverable.
// Use one pre-authorised origin, a single page, a per-run secret and a fixed-size,
// consecutive frame body. No routing by filesystem path, no files written or served from a directory.
import http from 'node:http';
import {randomBytes} from 'node:crypto';
import fs from 'node:fs';
import {once} from 'node:events';
import {delay} from '../../work/browser.mjs';

function install(){
 const surface=document.getElementById('film'),gl=surface.getContext('webgl2');
 let pixels;
 window.transferOneFrame=async function(j,t,w){
    window.magazine.frame(t,w,-1);
    if(!gl||gl.isContextLost())throw Error('Capture context is lost');
    if(!pixels||pixels.byteLength!==w*w*9/4)pixels=new Uint8Array(w*w*9/4);
    gl.readPixels(0,0,w,w*9/16,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
    const err=gl.getError();
    if(err!==gl.NO_ERROR)throw Error('Cannot read pixels, error '+err);
    const ack=await fetch('./f'+j,{method:'POST',body:pixels,credentials:'omit',mode:'same-origin',
       cache:'no-store',referrerPolicy:'no-referrer',redirect:'error'});
    if(ack.status!==204)throw Error('Pipe returned status '+ack.status);
    return pixels.byteLength
 };
}

export async function localPipe(browser,pageFile,width){
 const secret='/'+randomBytes(28).toString('hex')+'/',size=width*width*9/4;
 if(!Number.isInteger(width)||width<480||width%16||width>4096)throw Error('invalid width');
 let page=fs.readFileSync(pageFile,'utf8').replace("default-src 'none';","default-src 'none'; connect-src 'self';");
 let host,origin,frame=-1,received=0,stream,reading=false;
 const server=http.createServer(async(req,res)=>{
   const reject=()=>{res.writeHead(404,{'Connection':'close'});res.end()};
   if(req.socket.remoteAddress!=='127.0.0.1'||req.headers.host!==host)return reject();
   const policy={'Cache-Control':'no-store','Referrer-Policy':'no-referrer','Cross-Origin-Resource-Policy':'same-origin','X-Frame-Options':'DENY','X-Content-Type-Options':'nosniff'};
   if(page&&req.method==='GET'&&req.url===secret+'reel'){
       res.writeHead(200,{...policy,'Content-Type':'text/html; charset=utf-8'});res.end(page);page=null;return
   }
   if(!stream||frame!==received||reading||req.method!=='POST'||req.url!==secret+'f'+frame||
      req.headers.origin!==origin||Number(req.headers['content-length'])!==size)return reject();
   reading=true;
   try{
      let written=0;
      for await(const chunk of req){
         written+=chunk.length;
         if(written>size)throw Error('excess input');
         if(!stream.write(chunk))await once(stream,'drain')
      }
      if(written!==size)throw Error('incomplete input');
      received++;
      res.writeHead(204,policy);res.end()
   }catch(e){res.destroy(e)}
   finally{reading=false}
 });
 server.listen(0,'127.0.0.1');await once(server,'listening');
 const close=()=>{server.close();server.closeAllConnections()};
 try{
    host='127.0.0.1:'+server.address().port;
    origin='http://'+host;
    const url=origin+secret+'reel',nav=await browser.send('Page.navigate',{url});
    if(nav.errorText)throw Error(nav.errorText);
    let ready=false;
    for(let n=0;n<400;n++){
       try{if(await browser.evaluate('location.href==='+JSON.stringify(url)+'&&document.readyState==="complete"&&!!window.magazine')){ready=true;break}}catch{}
       await delay(25)
    }
    if(!ready)throw Error('Local capture document did not load');
    await browser.evaluate('('+install.toString()+')()');
    return {
      close,
      async submit(time,j,sink){
         if(j!==received||j!==frame+1)throw Error('frame order');
         frame=j;stream=sink;
         const len=await browser.evaluate('transferOneFrame('+j+','+time+','+width+')');
         if(len!==size||received!==j+1)throw Error('truncated transfer');
         return len
      }
    }
 }catch(e){close();throw e}
}

