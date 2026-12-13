import {compose,target,audio,hash,home} from '../build.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const {html}=compose(false);
const file=fs.readFileSync(target);
const sha=hash(file);
assert.equal(html,file.toString('utf8'));
const song=html.match(/data:audio\/mpeg;base64,([0-9A-Za-z+/=]+)/);
const mp3=Buffer.from(song[1],'base64');
assert.equal(hash(mp3),hash(fs.readFileSync(audio)));
const dict=JSON.parse(html.match(/const pigments=(\{[^\n]+\});/)[1]);
assert.deepEqual(Object.keys(dict),['11','13','14','15','16','17','31','32','33','34','35','36','37']);
const dir=path.join(home,'plates');
const pics=fs.readdirSync(dir);
const plates=Object.entries(dict).map(([n,v])=>{
 const name=pics.find(p=>p.startsWith(n+'-'));
 assert.equal(hash(Buffer.from(v,'base64')),hash(fs.readFileSync(path.join(dir,name))));
 return name
});
assert(!/<(?:video|iframe|img)\b|<script[^>]+src=|unsafe-eval|inside\.snap|new WebSocket|XMLHttpRequest|fetch\(|localStorage|sessionStorage|indexedDB|navigator\.sendBeacon/i.test(html));
assert(html.includes("default-src 'none'"));
assert(html.includes('SIL OPEN FONT LICENSE'));
console.log({file:path.basename(target),sha,size:file.length,mp3:mp3.length,mp3sha:hash(mp3),plates})

