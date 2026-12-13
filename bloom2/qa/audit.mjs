import {cache,fs,path,browser,assert,hash} from './common.mjs';
import {read,build} from '../build.mjs';
const file=build(true),soft=process.argv.includes('soft');
const b=await browser('chrome',{suffix:'-inbloom2-audit'+(soft?'-soft':''),timeout:120000,flags:soft?['--disable-webgl']:[]});
try{
 await b.load(file);
 await b.evaluate('prepared');
 assert.equal(await b.evaluate('inside.run("!!glass")'),!soft);
 const script=read('qa/scan.js');
 const n=await b.evaluate('inside.run('+JSON.stringify(script)+')');
 const step=47;
 for(let j=0;j<n;j+=step)await b.evaluate('scanner.main('+j+','+step+')');
 const result=await b.evaluate('scanner.finish()');
 // Three object words and twelve executions are drawn as individual glyphs
 // and particle fields, independently of the line wrapper.
 const knownHands=[[8,[3],true],[64,[5],true],[168,[3],true],...Array.from({length:12},(_,i)=>[320+2*i,[0],true])];
 assert.deepEqual(result.manual,knownHands);
 result.err=b.errors;
 console.log(JSON.stringify(result));
 assert(!b.errors.length&&!result.invalid.length&&!result.unmatched.length&&!result.missing.length);
 fs.writeFileSync(path.resolve(cache,soft?'audit-soft.json':'audit.json'),JSON.stringify(result,null,2))
}finally{await b.close()}
