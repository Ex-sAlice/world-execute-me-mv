import fs from 'node:fs';
import path from 'node:path';
import {stage,scratch} from './stage.mjs';
import {browser} from '../browser.mjs';
const w=Number(process.argv[2]||3840);
const timeline=(process.argv[3]||'0,0.5,1.2,1.65,2.18,2.33,2.6,214.8').split(',').map(Number);
const previewWidth=Number(process.argv[4]||768);
const b=await browser('chrome',{suffix:'-inprint-preview',timeout:60000});
try{
  const {name}=stage(w);
  await b.load(name);
  const meta=await b.evaluate('magazine.ready()');
  console.log(meta);
  for(const t of timeline){
     const pic=await b.evaluate('magazine.frame('+t+','+w+','+previewWidth+')');
     fs.writeFileSync(path.join(scratch,'s-'+t+(previewWidth?'.jpg':'.png')),Buffer.from(pic,'base64'));
  }
  if(b.errors.length)throw Error(b.errors.join(' '));
}finally{await b.close()}
