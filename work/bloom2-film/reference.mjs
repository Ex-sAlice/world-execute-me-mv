// Independent random access to the same score. These pictures exist only for comparison.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {hash} from '../../bloom2/build.mjs';
import {stage,scratch} from './stage.mjs';
import {preFrames,fps} from './gesture.mjs';
import {browser} from '../browser.mjs';
const w=3840;
const name=path.join(scratch,'reel.html');
const dir=path.join(scratch,'references');
const samples=process.argv.includes('sample');
const master=samples?'sample':'master';
const record=JSON.parse(fs.readFileSync(path.join(scratch,master,'00000.ok.json')));
if(!fs.existsSync(name))stage(w);
assert.equal(hash(fs.readFileSync(name)),record.source);
fs.mkdirSync(dir,{recursive:true});
const starts=[0,26,46,69,103,120,128,137,138,142,158,178,202,239];
const scenes=[87.62,126.35,147.48,182.95,187.19,222.18,230.13,271.25,395.013].map(b=>preFrames+Math.round((b+.5)*6/13*fps));
const joins=Array.from({length:13},(_,i)=>960*(i+1)).flatMap(n=>[n-1,n]);
const masterInfo=path.join(scratch,master,'manifest.json');
const restarts=fs.existsSync(masterInfo)?JSON.parse(fs.readFileSync(masterInfo)).reconnects||[]:[];
const extra=[1368,...restarts.map(r=>r.frame),...process.argv.slice(2).map(Number)]
   .filter(Number.isInteger).flatMap(n=>[n-1,n,n+1]).filter(n=>n>=0&&n<12879);
const idx=[...new Set((samples?starts:[...starts,...joins,...scenes,1800,2259,4157,6450,6779,7162,8220,8980,9477,9707,9840,10795,11690,12150,12516,12681,12761,12858,12878,...extra]))].sort((a,b)=>a-b);
const b=await browser('chrome',{suffix:'-inprint-reference',timeout:60000});
try{
 await b.load(name);
 const meta=await b.evaluate('magazine.ready()');
 assert.equal(meta.tag,'C97FA256');
 assert.equal(meta.width,w);
 assert.equal(meta.frames,12879);
 assert.equal(await b.evaluate('magazine.print()'),fs.readFileSync(path.join(scratch,master,'flower.svg'),'utf8'));
 assert.deepEqual(await b.evaluate('magazine.records()'),JSON.parse(fs.readFileSync(path.join(scratch,master,'trajectory.json'))));
 for(const n of idx){
    const dest=path.join(dir,n+'.jpg');
    const frame=await b.evaluate('magazine.frame('+n+'/'+fps+','+w+',960)');
    fs.writeFileSync(dest,Buffer.from(frame,'base64'));
 }
 assert.equal(b.errors.length,0);
 console.log(idx.length+' reference frames, '+meta.strokes+' stroke samples, print and visitor mark verified');
 fs.writeFileSync(path.join(dir,master+'.json'),JSON.stringify({idx,source:record.source,engine:b.version,tag:meta.tag}));
}finally{await b.close()}
