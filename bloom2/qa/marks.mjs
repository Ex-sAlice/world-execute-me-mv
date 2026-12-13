// Exercise edge taps, long lines, reverse strokes, pen pressure and tight spirals.
// No actual visitor data is recorded in this test.
import {cache,fs,path,browser,assert,testPen} from './common.mjs';
import {build} from '../build.mjs';
const file=build(true);
const b=await browser('chrome',{suffix:'-inbloom2-marks',timeout:30000});
const strokes=[
 [[0,0]],[[1920,1080]],[[960,540]],[[73.1,133],[73.1,133]],
 [[22,400],[23,400],[22,400]], [[0,0],[1920,1080]], [[0,1080],[1920,0]],
 [[24,56],[1820,56],[1820,991],[24,991],[24,56]],
 [[973,544],[3,544],[973,544],[3,544],[973,544]],
 [[1543,0],[1543,1080]],testPen,
 Array.from({length:3584},(_,i)=>[960+(.237*i)*Math.sin(i*.113),540+(.142*i)*Math.cos(i*.113),3*i,Math.pow(Math.sin(i*.019),2)]),
 Array.from({length:3102},(_,i)=>[960+921*Math.sin(i*1.433),540+508*Math.cos(i*.3832),i,.12+(i%32)*.025])
];
try{
 await b.load(file);await b.evaluate('prepared');
 const io=async q=>b.evaluate('inside.run('+JSON.stringify(q)+')');
 await io('resizePress(688);true');
 const report=[];
 for(let points of strokes){
   const info=await io('visitor=family('+JSON.stringify(points)+');'+String.raw`
    (()=>{
       const bands=[-0.038,5.01,17.14,34.27,49.17,75.05,85.37,87.62,118.32,124.28,126.35,145.61,147.48,155.27,181.19,182.95,186.24,187.19,219.55,222.18,231.2,259,269.27,271.25,275.13,281,293.29,311.18,336.1,358.71,382.1,392.34,395.013,407.34,418.86,431.06,443.8,449.28,459.61];
       for(const t of bands)frame(timeAt(t),0);
       const v=vectorEdition();
       const xml=new DOMParser().parseFromString(v,'image/svg+xml');
       if(xml.querySelector('parsererror,script,image,foreignObject,text')||/undefined|NaN|Infinity/.test(v))throw Error('Invalid XML');
       const gradients=Array.from(xml.querySelectorAll('linearGradient'),g=>g.id);
       if(new Set(gradients).size!==gradients.length)throw Error('Gradient id reused');
       for(const [_,u] of v.matchAll(/url\(#(.*?)\)/g))if(!gradients.includes(u))throw Error('Orphan gradient '+u);
       if(loom.g.getError()||canvas.getContext('webgl2').getError())throw Error('Geometry');
       return [visitor.tag,visitor.tap,visitor.lobes,v.length,xml.querySelectorAll('path').length,bands.length]
    })()`);
   assert(info[4]>600&&info[3]>150000);
   report.push(info)
 }
 assert.deepEqual(report.map(x=>x[1]),strokes.map((_,i)=>i<5));
 assert.equal(new Set(report.map(x=>x[0])).size,report.length);
 assert(!b.errors.length);
 console.log('Marks / scenes / lobes / SVG path range',report.length,report.reduce((a,b)=>a+b[5],0),
   [...new Set(report.map(p=>p[2]))],Math.min(...report.map(p=>p[4])),Math.max(...report.map(p=>p[4])));
 fs.writeFileSync(path.join(cache,'marks.json'),JSON.stringify(report))
}finally{await b.close()}
