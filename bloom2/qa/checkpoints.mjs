// Pixel checks for a fresh pose, after fast forward, after rewind and with a second gesture.
import {cache,fs,path,browser,assert,hash,testPen} from './common.mjs';
import {build} from '../build.mjs';
const out=build(true);
const b=await browser('chrome',{suffix:'-inbloom2-seek',timeout:60000});
const stops=[.2,2.74,5.61,9.52,14.36,18.08,21.5,26.92,29.13,34.18,36.8,40.7,46.3,50.33,54.2,60.12,65.4,70.85,74.38,79.11,81.7,86.73,90.2,94.7,97.8,100.73,105.14,109.35,113.71,117.03,122.36,126.13,129.03,134.24,142.37,146.87,150.4,154.31,158.3,162.46,165.71,170.57,174.15,178.23,182.36,186.6,190.64,193,197,201.3,205.17,210.3,214.51,218.8,221.76,227.3,230.2,234.5,238.61,242.43,246.3,250.37,254.7,258.45,262.43,266.81,270.36,273.7,277.7,280.9,286.4,293,298.04,303.5,307.21,314.68,318.63,321.42,327.87,330.1,336.87,339.14,342.61,345.8,349.6,351.11,354,357.89,361.28,366.6,369.97,374.55,379.83,382.56,385.74,390.7,393.27,398.51,401.67,405.51,409.4,414.37,418,422.72,426.49,430.97,435.06,439,441.54,444.08,446.37,448.1,452.67,456.44,459.24,...[87.62,126.35,147.48,182.95,187.19,222.18,230.13,271.25,395.013,54.97,83.49,123.60,124.28,145.67,179.59,181.19,185.41,219.49,220.13,269.23,275.93,276.41,381.78,392.22,393.04]].sort((a,b)=>a-b);
try{
 await b.load(out);await b.evaluate('prepared');
 const io=async q=>await b.evaluate('inside.run('+JSON.stringify(q)+')');
 const f=await io('visitor=family('+JSON.stringify(testPen)+');visitor.tag');
 await io(String.raw`window.checkInk=new Map();window.testLevel=0;window.checkPose=(v,w)=>{
    resizePress(w);
    frame(timeAt(v));
    const gl=canvas.getContext('webgl2');
    const pixels=new Uint8Array(canvas.width*canvas.height*4);
    gl.readPixels(0,0,canvas.width,canvas.height,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
    let h=13,v0=0,s0=0,N=0;
    for(let i=0;i<pixels.length;i+=4){
       const c=pixels[i]+(pixels[i+1]<<8)+(pixels[i+2]<<16);
       h=Math.imul(h^c,16777619);
       const p=(pixels[i]+pixels[i+1]*2+pixels[i+2])*.25;
       v0+=p;s0+=p*p;N++
    }
    const diff=[0,0,0,0,0];
    if(window.testLevel===0)checkInk.set(v,pixels);
    if(window.testLevel===2){
       const before=checkInk.get(v);
       for(let i=0;i<pixels.length;i+=4){
          const d=Math.max(Math.abs(before[i]-pixels[i]),Math.abs(before[i+1]-pixels[i+1]),Math.abs(before[i+2]-pixels[i+2]));
          if(d>0){diff[0]++;diff[1]=Math.max(diff[1],d);diff[2]+=d;if(d>8)diff[3]++;if(d>50)diff[4]++}
       }
       checkInk.delete(v)
    }
    return [h>>>0, Math.round(100*v0/N)*.01, Math.round(Math.sqrt(s0/N-(v0/N)**2)*100)*.01,gl.getError(),loom.g.getError(),diff]
 };true`);
 const visit=async list=>{
   const result={};
   for(let i=0;i<list.length;i+=8){
      const slice=list.slice(i,i+8);
      const frames=await io('('+JSON.stringify(slice)+').map(t=>window.checkPose(t,656))');
      frames.forEach((p,k)=>result[slice[k]]=p)
   }
   return result
 };
 const a=await visit(stops);
 await io('window.testLevel=1;resizePress(1232);visitor=family([[244,213]]);true');
 const diff=await visit([2.74,18.08,34.18,124.28,126.35,187.19,190.64,230.2,238.61,293,298.04,395.013,430.97,459.24].filter(k=>a[k]));
 await io('window.testLevel=2;resizePress(1144);visitor=family('+JSON.stringify(testPen)+');true');
 const c=await visit(stops.slice().reverse());
 const changed=Object.keys(diff).filter(k=>a[k][0]!==diff[k][0]);
 const samples=stops.length;
 const deltaAt=stops.filter(k=>a[k][0]!==c[k][0]);
 const issue=stops.filter(k=>a[k][2]<3||a[k][3]||a[k][4]);
 console.log({f,samples,changed,issue});
 const report={samples,changed,issue,delta:deltaAt.map(k=>[k,...c[k][5]]),gl:b.errors};
 fs.writeFileSync(path.join(cache,'repeat.json'),JSON.stringify(report,null,2));
 assert(!b.errors.length&&!issue.length);
 // Edges are antialiased by the system GPU. Count rather than assume bit-exact repeatability.
 const hi=Math.max(0,...report.delta.map(p=>p[3]/(656*369)));
 console.log('Maximum mean pixel difference',hi.toFixed(5),'/ 255');
 assert(hi<.09);
 assert(changed.length>=6)
}finally{await b.close()}

