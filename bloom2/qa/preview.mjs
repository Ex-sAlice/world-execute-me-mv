// The two illustrations in the local documentation come from the visible
// unmodified file, opened via its file URL.
import {browser,delay,loadPage,still,waitFor,stamp,assert,pen,testPen,cache,path,fs} from './common.mjs';
import {home} from '../build.mjs';
const b=await browser('chrome',{suffix:'-inbloom2-preview',timeout:60000});
const capture=async (name,w=1)=>{
  await still(b,'preview',w);
  fs.copyFileSync(path.join(cache,'still','preview.jpg'),path.join(home,name+'.jpg'))
};
try{
 await b.viewport(1280,720);
 await loadPage(b);
 await delay(789);
 await capture('放映封面');
 await pen(b,testPen,1);
 await waitFor(b,'!audio.paused&&audio.currentTime>.07');
 await b.evaluate('audio.pause();audio.currentTime='+stamp(230.13));
 await waitFor(b,'!audio.seeking');
 await delay(3512);
 assert(await b.evaluate('getComputedStyle(transport).opacity==="0"'));
 await capture('指尖');
 assert(!b.errors.length)
}finally{await b.close()}

