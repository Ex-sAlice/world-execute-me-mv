import {browser,delay,loadPage,still,waitFor,stamp,assert,pen,testPen,cache} from './common.mjs';
let engine=process.argv[2]||'chrome',fallback=process.argv.includes('soft');
const b=await browser(engine,{suffix:'-inbloom2-check'+(fallback?'-soft':''),timeout:60000,flags:fallback?['--disable-webgl']:[]});
try{
 await b.viewport(1280,720);
 const info=await loadPage(b,true);
 console.log(info,b.version);
 await delay(321);
 await still(b,'release',.78);
 await pen(b,testPen,3);
 await waitFor(b,'audio.currentTime>.76');
 console.log(await b.evaluate('({t:audio.currentTime,playing:!audio.paused,frames:filmData.times.length,gl:filmData.hasGL})'));
 await b.click(433,290);await delay(133);
 assert(await b.evaluate('audio.paused'));
 await still(b,'controls',.83);
 await b.key('ArrowRight','ArrowRight',39);await delay(224);
 console.log(await b.evaluate('audio.currentTime'));
 await b.key('Space',' ',32);
 await waitFor(b,'!audio.paused&&audio.currentTime>6.13');
 await b.evaluate('audio.currentTime='+stamp(230.41));
 await delay(303);
 await still(b,'release-230',.73);
 await b.evaluate('audio.currentTime='+stamp(457));
 await waitFor(b,'audio.ended',6800);
 await delay(560);
 console.log(await b.evaluate('({end:audio.currentTime,record:!edition.hidden,frames:filmData.times.length,err:filmData.bad,ext:filmData.network,lost:filmData.lost})'));
 await still(b,'release-end',.86);
 console.log(b.errors)
}finally{await b.close()}

