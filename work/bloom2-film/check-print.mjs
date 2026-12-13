// Inspect the same downloadable vector artwork the player would have printed.
import {browser} from '../browser.mjs';
import {scratch} from './stage.mjs';
import path from 'node:path';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const title=path.join(scratch,'master','flower.svg');
const b=await browser('chrome',{suffix:'-inprint-art',timeout:30000});
try{
   const svg=fs.readFileSync(title,'utf8');
   assert(svg.includes('C97FA256')&&!/<script|<image|<foreignObject|<text|xlink:href|NaN|undefined|Infinity/.test(svg));
   await b.send('Network.enable',{maxResourceBufferSize:4096,maxTotalBufferSize:4096});
   await b.send('Network.setBlockedURLs',{urls:['http://*','https://*']});
   await b.viewport(1400,1980);
   await b.load(title);
   const stats=await b.evaluate('({name:document.documentElement.localName,title:document.querySelector("title")?.textContent,paths:document.querySelectorAll("path").length,errors:document.querySelectorAll("parsererror").length})');
   assert(stats.name==='svg'&&stats.paths>2000&&!stats.errors);
   const {data}=await b.send('Page.captureScreenshot',{format:'png',clip:{x:0,y:0,width:1400,height:1980,scale:.45714}});
   fs.writeFileSync(path.join(scratch,'印花查看.png'),Buffer.from(data,'base64'));
   assert(!b.errors.length);
   console.log(stats)
}finally{await b.close()}
