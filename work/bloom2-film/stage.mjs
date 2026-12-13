import {project,read,compose,hash,target} from '../../bloom2/build.mjs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import {fps,preFrames,startFrame,releaseFrame,handwriting} from './gesture.mjs';
export const home=path.dirname(fileURLToPath(import.meta.url));
export const scratch=path.join(project,'_temp','bloom2-film');
export const sourceHash='96afcd6fd530745a66a5c5110d6a1a10dfc5c0286fad2a29701bfd6d2c39923e';
export const audio=path.join(project,'inputs','song.mp3');
export const sourceTV=path.join(project,'delivery','在场证明（第二版） - world.execute(me).mp4');
export const smallTV=path.join(project,'delivery','放映备份','在场证明（第二版） - 1080p60.mp4');
export const readHere=n=>fs.readFileSync(path.join(home,n),'utf8').replace(/^\uFEFF/,'').trim();
export function stage(width=3840){
 const src=fs.readFileSync(target,'utf8');
 if(hash(src)!==sourceHash||hash(compose().html)!==sourceHash)throw Error('Use the verified second edition and its matching sources');
 fs.mkdirSync(scratch,{recursive:true});
 const config={width,fps,preFrames,startFrame,releaseFrame,marks:handwriting()};
 const controls=read('control.js');
 const setup=controls.indexOf(' prepare().catch(');
 if(setup<0||!src.includes(controls))throw Error('Unknown player source');
 const adapter=controls.slice(0,setup)+'\nconst takeSettings='+JSON.stringify(config)+';\n'+readHere('clock.js')+'\n}\noperate();';
 // The movie uses the original opening layout, replacing only the invitation,
 // its animated dot and the nonfunctional end buttons in this temporary copy.
 const open=read('lib/09-opening.js');
 const part=open.indexOf(' coverInvite(124,956);');
 if(part<0||!src.includes(open))throw Error('Opening mismatch');
 const opening=open.slice(0,part)+' movieDot(u,v,n);\n}';
 const page=src.replace(open,()=>opening).replace(controls,()=>readHere('prelude.js')+'\n'+adapter);
 const name=path.join(scratch,'reel.html');
 fs.writeFileSync(name,page);
 return {name,config,renderHash:hash(page)}
}
