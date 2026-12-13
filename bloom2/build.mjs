// No npm install needed. From this directory: node build.mjs
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
export const home=path.dirname(fileURLToPath(import.meta.url)),project=path.dirname(home);
export const cache=path.join(project,'_temp','bloom2');
export const target=path.join(project,'delivery','在场证明（第二版） - world.execute(me).html');
export const audio=path.join(project,'inputs','song.mp3');
export const hash=b=>createHash('sha256').update(b).digest('hex');
export const read=n=>fs.readFileSync(path.join(home,n),'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').trim();
export const previewTarget=path.join(project,'delivery','preview.html');
export function compose(test=false,preview=false){
 const audioData=preview?null:fs.readFileSync(audio);
 if(!preview&&hash(audioData)!=='028ea8b1cf10c5faeca6ff4b2f6acbe3bd0926a5c2c045e7893857d505dbad61')throw Error('The recording differs from the original. Use node bloom2/build.mjs --preview to choose another file locally.');
 const lib=fs.readdirSync(path.join(home,'lib')).filter(f=>/^[0-9].*\.js$/.test(f)).sort().map(f=>'lib/'+f);
 const all=['glyphs.js','envelopes.js',...lib];
 const paper=all.map(f=>'\n//  === '+f+' ===\n'+read(f)).join('\n');
 const names=new Set();
 for(const m of paper.matchAll(/^(?:async )?function (\w+)\(/gm)){
    if(names.has(m[1]))throw Error('Duplicate drawing function '+m[1]);
    names.add(m[1])
 }
 const licenses=fs.readdirSync(path.join(home,'type')).filter(f=>f.endsWith('-OFL.txt')).sort();
 if(licenses.length!==4)throw Error('Missing font license');
 const notices=['A PROOF OF PRESENCE   /   A living lyric sheet for one listener.','Music and lyrics © Mili. For local playback with the supplied recording.',
   'This work uses letter outlines from Anton, Bodoni Moda, Space Grotesk and Noto Serif SC.',
   ...licenses.map(f=>read('type/'+f))].join('\n\n').replaceAll('--','—');
 const png=fs.readdirSync(path.join(home,'plates')).filter(n=>/^(11|13|14|15|16|17|3[1-7])-.+\.png$/.test(n)).sort();
 if(!['11','13','14','15','16','17','31','32','33','34','35','36','37'].every(id=>png.some(p=>p.startsWith(id+'-')))||new Set(png.map(p=>p.slice(0,2))).size!==png.length)throw Error('A plate is missing or has a duplicate number.');
 const idx=Object.fromEntries(png.map(n=>[Number(n.slice(0,2)),fs.readFileSync(path.join(home,'plates',n)).toString('base64')]));
 // The original branch is unchanged byte for byte. The preview creates its
 // own clock locally and never reads a source recording, even if one exists.
 const layout=read('stage.html');
 const template=preview?layout.replace(' src="data:audio/mpeg;base64,{{music}}"',''):layout;
 const door=test?read('qa/lab.js'):(preview?read('preview-audio.js')+'\n':'')+read('control.js');
 const html=template.replace('/* pigments */',()=>('const pigments='+JSON.stringify(idx)+';')).replace('{{music}}',()=>audioData.toString('base64')).replace('/* ink */',()=>paper)
    .replace('/* door */',()=>door).replace('{{notices}}',()=>notices);
 return {html:test?html.replace("script-src 'unsafe-inline'","script-src 'unsafe-inline' 'unsafe-eval'"):html,all,notices}
}
export function build(test=false,preview=!fs.existsSync(audio)){
 const {html,all}=compose(test,preview);
 const out=test?path.join(cache,'lab.html'):preview?previewTarget:target;
 fs.mkdirSync(path.dirname(out),{recursive:true});
 fs.writeFileSync(out,html);
 if(!test)console.log(path.relative(project,out),Buffer.byteLength(html),'bytes',all.length,'modules',hash(html));
 return out
}
if(path.resolve(process.argv[1]||'')===fileURLToPath(import.meta.url))build(process.argv.includes('--lab'),process.argv.includes('--preview')||!fs.existsSync(audio))
