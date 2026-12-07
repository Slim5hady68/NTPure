const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const now=Date.now(),oldDir=process.argv[2],newDir=process.argv[3];
function load(dir){
 let entries=0,urls=0;class CountURL extends URL{constructor(...args){super(...args);urls++}}
 const c=vm.createContext({URL:CountURL,Date,track:n=>entries+=n});
 vm.runInContext('const originalEntries=Object.entries;Object.entries=(x)=>{const result=originalEntries(x);track(result.length);return result}',c);
 vm.runInContext(fs.readFileSync(dir+'/resume.js','utf8'),c);
 return {r:c.SenseResume,reset:()=>{entries=urls=0},count:()=>({entries,urls})};
}
const a=load(oldDir),b=load(newDir);
const page=(i,at=now-i)=>{const url='https://example.com/article/'+i+'?variant=blue';return {url,at,title:'Article '+i}};
const history=Object.fromEntries(Array.from({length:200},(_,i)=>{const p=page(i);return [p.url,p]}));
function compare(p){a.reset();b.reset();const x=a.r.prune(p,now),y=b.r.prune(p,now);assert.equal(JSON.stringify(x),JSON.stringify(y));assert.equal(a.count().urls,b.count().urls);return [a.count(),b.count()]}
console.log('Ordered 200-page snapshot: Object.entries pair allocations and URL constructions:',compare(history));assert.equal(b.count().entries,0);
const alphabetized=Object.fromEntries(Object.entries(history).sort(([a],[b])=>a.localeCompare(b)));
console.log('Alphabetized storage snapshot:',compare(alphabetized));
let seed=42;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let i=0;i<300;i++){
 const entries=Array.from({length:260},(_,j)=>{const p=page(j,now-(j<220?Math.floor(j/5):rand(250)));return [p.url,p]});
 for(let j=220;j<260;j++)if(rand(3)===0){const p=page(rand(260),now-rand(250));entries[j]=[p.url+'&utm_source=x',{...p,url:p.url+'&utm_source=x',position:{y:j}}]}
 compare(Object.fromEntries(entries));
}
console.log('300 ordered-prefix/late-disorder/legacy-duplicate/cap cases passed.');
async function scroll(dir){
 const url='https://example.com/article/1',p={x:0,y:50,path:[],sx:0,sy:0};let reads=0,writes=0;
 const data={resumeEnabled:true,resumeScroll:true,resumePages:{...history,[url]:{url,at:now,position:p}}};
 const c=vm.createContext({URL,Date,chrome:{runtime:{id:'test'},permissions:{contains:async()=>true},storage:{local:{get:async()=>{reads++;return structuredClone(data)},set:async x=>{writes++;Object.assign(data,x)}}}}});
 for(const f of ['resume.js','scroll-worker.js'])vm.runInContext(fs.readFileSync(dir+'/'+f,'utf8'),c);
 const sender={id:'test',frameId:0,url,tab:{id:1,active:false,url}};
 for(let i=0;i<20;i++)assert(!(await c.SenseScroll.capture({url,position:p},sender)).ok);
 const rejected={reads,writes};assert((await c.SenseScroll.capture({url,position:{...p,y:100},final:true},sender)).ok);assert.equal(data.resumePages[url].position.y,100);
 return rejected;
}
(async()=>{const old=await scroll(oldDir),fresh=await scroll(newDir);assert.equal(old.reads,20);assert.equal(fresh.reads,0);assert.equal(fresh.writes,0);console.log('20 stale background scroll reports: history reads',old.reads,'->',fresh.reads,'; final hidden-page save preserved.')})().catch(e=>{console.error(e);process.exit(1)});
