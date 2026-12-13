import fs from 'node:fs';
import path from 'node:path';
import {build,cache} from '../build.mjs';
import {browser,delay} from '../../work/browser.mjs';
const file=build(true);
// Batch helpers are private to this local drawing lab. Load samples from a
// trusted recipe or render a few examples from the current score.
const recipe=path.join(cache,'draw.json');
const list=fs.existsSync(recipe)?JSON.parse(fs.readFileSync(recipe,'utf8').replace(/^\uFEFF/,'')):
 [18.73,35.19,74.95,187.25,230.13,298.21,337.9,413.77,438.57].map(b=>({b}));
const folder=path.join(cache,'still');
fs.mkdirSync(folder,{recursive:true});
const b=await browser('chrome',{suffix:'-inbloom2-sketch',timeout:60000});
try{
  await b.load(file);
  await b.evaluate('prepared');
  if(b.errors.length)throw Error(b.errors.join('\n'));
  let timing=[];
  for(const [k,item] of list.entries()){
    if(item.query){console.log(await b.evaluate('inside.run('+JSON.stringify(item.query)+')'));continue}
    const {code='perform()',b:beat=0,w=800,q=.963,id=k,pen}=item;
    let args=[code,beat,w,q];if(pen!==undefined)args.push(pen);
    if(!/^[A-Za-z0-9_.-]+$/.test(id)||String(id).includes('..'))throw Error('Use a simple sample name');
    const res=await b.evaluate('inside.snap(...'+JSON.stringify(args)+')');
    if(!res.gl&&k===0)console.warn('No WebGL');
    if(res.bytes)fs.writeFileSync(path.join(folder,id+(q?'.jpg':'.png')),Buffer.from(res.bytes,'base64'));
    timing.push(id+' '+res.ms);
  }
  console.log('Draw ms',timing.join(' | '));
  if(b.errors.length)console.log(b.errors)
}finally{await b.close()}
