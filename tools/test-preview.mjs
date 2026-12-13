// Smoke test the shareable preview without making any requests to external sites.
// Optionally pass a local copy of the 3:32 song to exercise the file picker.
import {build,previewTarget} from '../bloom2/build.mjs';
import {assert,browser,delay,waitFor,still,pen,testPen,fs,path} from '../bloom2/qa/common.mjs';

const engine=process.argv.includes('--edge')?'edge':'chrome';
const soft=process.argv.includes('--software');
const recording=process.argv.includes('--audio')?path.resolve(process.argv[process.argv.indexOf('--audio')+1]):null;
const out=build(false,true);
assert.equal(out,previewTarget);
const html=fs.readFileSync(out,'utf8');
assert(!html.includes('data:audio/')&&!html.includes('{{music}}')&&!html.includes('unsafe-eval'));
const b=await browser(engine,{suffix:'-preview-smoke'+(soft?'-2d':''),flags:soft?['--disable-webgl']:[],timeout:60000});
const run=b.evaluate;
const open=async()=>{
   await b.load(out);
   await waitFor(b,'tip.hidden && !trackButton.hidden && audio.readyState>=1 && !!document.getElementById("cmd-new")');
   const m=await run('({duration:audio.duration,source:trackButton.dataset.track,paused:audio.paused,gl:!!painting.getContext("webgl2")})');
   assert.equal(m.source,'no');assert(m.paused);assert(Math.abs(m.duration-212.35045)<.01);
   if(soft)assert(!m.gl);
   return m
};
try{
   await b.send('Network.enable',{maxResourceBufferSize:4096,maxTotalBufferSize:4096});
   await b.send('Network.setBlockedURLs',{urls:['http://*','https://*']});
   await b.viewport(1280,720);
   const meta=await open();
   await delay(320);
   await still(b,'silent-cover',.75);
   await run(`(async()=>{
      const data=new DataTransfer();
      data.items.add(new File(['invalid'],'wrong.mp3',{type:'audio/mpeg'}));
      trackFile.files=data.files;trackFile.dispatchEvent(new Event('change'));
   })()`);
   await waitFor(b,'!trackAlert.hidden && !trackButton.disabled');
   assert(await run('trackButton.dataset.track==="no" && !audio.error'));
   await pen(b,testPen,1);
   await waitFor(b,'!audio.paused && audio.currentTime>.38 && trackButton.hidden');
   await b.key('Space',' ',32);
   await waitFor(b,'audio.paused');
   await b.key('ArrowRight','ArrowRight',39);
   await waitFor(b,'audio.currentTime>5 && !audio.seeking');
   await b.key('Space',' ',32);
   await waitFor(b,'!audio.paused');
   await run('audio.currentTime=audio.duration-.45');
   await waitFor(b,'audio.ended && !edition.hidden && trackButton.hidden',6000);
   await b.key('KeyR','r',82);
   await waitFor(b,'!trackButton.hidden && audio.paused && audio.currentTime===0');
   await b.viewport(640,360);await delay(270);await still(b,'silent-mobile',1);
   if(recording){
      assert(fs.existsSync(recording));
      const {root}=await b.send('DOM.getDocument',{depth:1});
      const {nodeId}=await b.send('DOM.querySelector',{nodeId:root.nodeId,selector:'#trackFile'});
      await b.send('DOM.setFileInputFiles',{nodeId,files:[recording]});
      await waitFor(b,'trackButton.dataset.track==="yes" && audio.readyState>=1 && !audio.error');
      assert(await run('!quiet.hidden && audio.currentSrc.startsWith("blob:")'));
      await b.click(261,151);await waitFor(b,'!audio.paused && audio.currentTime>.4');
      await b.key('KeyR','r',82);
      await waitFor(b,'!trackButton.hidden && audio.paused && trackButton.dataset.track==="yes"')
   }
   assert(await run('!performance.getEntriesByType("resource").some(e=>/^https?:/.test(e.name))'));
   assert.deepEqual(b.errors,[]);
   console.log(b.version,{...meta,heart:true,seek:true,end:true,reset:true,localTrack:!!recording})
}finally{await b.close()}
