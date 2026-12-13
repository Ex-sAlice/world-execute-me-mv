// Contact sheet for the source notes. Play the actual delivery file with a heart.
// Each tile is the visible drawing canvas, positioned by the recording's clock.
import {browser,loadPage,waitFor,stamp,assert,pen,testPen,path,fs} from './common.mjs';
import {home,cache} from '../build.mjs';
const soft=process.argv.includes('soft');
const stops=[87.62,126.35,147.48,182.95,187.19,222.18,230.13,271.25,395.013];
const b=await browser('chrome',{suffix:'-inbloom2-folio'+(soft?'-soft':''),timeout:45000,flags:soft?['--disable-webgl']:[]});
try{
 await b.viewport(1280,720);
 const info=await loadPage(b);
 assert.equal(info.gl,!soft);
 await pen(b,testPen,1);
 await waitFor(b,'audio.currentTime>.08&&!audio.paused');
 await b.evaluate('audio.pause()');
 await b.evaluate('window.contact=document.createElement("canvas");contact.width=1928;contact.height=1088;window.art=contact.getContext("2d",{alpha:false});art.fillStyle="#090c29";art.fillRect(0,0,1928,1088);art.imageSmoothingQuality="high";true');
 for(const [i,t] of stops.entries()){
    const s=stamp(t);
    await b.evaluate('audio.currentTime='+s);
    await waitFor(b,'!audio.seeking&&Math.abs(audio.currentTime-'+s+')<.012');
    await b.evaluate('new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(true))))');
    const x=(i%3)*644,y=Math.floor(i/3)*364;
    await b.evaluate('art.drawImage(painting,'+x+','+y+',640,360);true');
 }
 const data=await b.evaluate('contact.toDataURL("image/jpeg",.974).split(",")[1]');
 assert(!b.errors.length&&data.length>50000);
 fs.writeFileSync(soft?path.join(cache,'folio-soft.jpg'):path.join(home,'分镜.jpg'),Buffer.from(data,'base64'));
 console.log(stops.map(t=>stamp(t).toFixed(2)).join(' / '));
}finally{await b.close()}
