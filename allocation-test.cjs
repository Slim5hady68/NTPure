const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),{performance}=require('perf_hooks');
const now=1700000000000,day=86400000;
function load(dir){let parses=0;class CountingURL extends URL{constructor(...args){super(...args);parses++}}const c=vm.createContext({URL:CountingURL,Date});vm.runInContext(fs.readFileSync(dir+'/resume.js','utf8'),c);return {r:c.SenseResume,count:()=>parses,reset:()=>parses=0}}
const a=load(process.argv[2]),b=load(process.argv[3]);
function collect(v,pages,nav,tab,t=now){const r=v.r;let out=r.prune(pages,t);const add=r.rememberPruned||r.remember;const prior=nav&&out[r.identity(nav.tab.url)];if(nav&&(!prior||prior.at<=nav.at))out=add(out,nav.tab,nav.at);if(tab)out=add(out,tab,t);return out}
const base=Object.fromEntries(Array.from({length:200},(_,i)=>{const url='https://example.com/article/'+i;return [url,{url,at:now-i*1000,title:'Page '+i}]}));
const tab={url:'https://example.com/new',title:'New',status:'complete',incognito:false},nav={tab:{...tab,url:'https://example.com/queued'},at:now-5};
a.reset();const before=collect(a,base,nav,tab),oldParses=a.count();b.reset();const after=collect(b,base,nav,tab),newParses=b.count();assert.equal(JSON.stringify(before),JSON.stringify(after));assert(newParses<=oldParses);console.log('Full 200-page collection, URL constructions:',oldParses,'->',newParses);
let seed=42;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const links=['https://example.com/','https://example.com/login','https://example.com/article/','https://www.amazon.co.uk/gp/product/B012345678?tag=abc&size=M','https://www.amazon.co.uk/dp/B012345678?tag=def&size=M','https://site.test/story?utm_source=ad&variant=blue','https://site.test/story?variant=blue','https://evil.test/%ZZ'];
for(let k=0;k<300;k++){
 const pages={};for(let i=0;i<215;i++){const url=i%5===0?links[rand(links.length)]:'https://example.com/article/'+rand(220);const key=[url,a.r.identity(url),'example.com','invalid'][rand(4)];pages[key]={url,at:now-[rand(200),rand(14*day+2000),-rand(65000)][rand(3)],title:i%4?'title':'',...(i%3?{position:{y:i},product:{size:'M'}}:{})}}
 const t=now-rand(100000),one={tab:{url:links[rand(links.length)],title:'Queued',status:rand(2)?'loading':'complete',incognito:false},at:t-rand(80000)},two={url:links[rand(links.length)],title:'Live',status:rand(2)?'loading':'complete',incognito:rand(5)===0};
 const old=collect(a,pages,one,two,t),fresh=collect(b,pages,one,two,t);
 assert.equal(JSON.stringify(old),JSON.stringify(fresh),'collection '+k);
 assert.equal(JSON.stringify(a.r.remember(pages,two,t)),JSON.stringify(b.r.remember(pages,two,t)),'remember '+k);
}
function bench(v){let t=performance.now();for(let i=0;i<200;i++)collect(v,base,nav,tab);return performance.now()-t}
bench(a);bench(b);let as=[],bs=[];for(let i=0;i<5;i++){as.push(bench(a));bs.push(bench(b))}
const med=x=>x.sort((a,b)=>a-b)[2];console.log('300 randomized differential cases passed. Median 200 collections ms:',med(as).toFixed(1),'->',med(bs).toFixed(1));
// Compare the full history JSON allocation in the previous worker with the
// one-entry fallback in the replacement. The actual storage write is unchanged.
function measured(dir){
 let bytes=0,calls=0;const c=vm.createContext({URL,Date,JSON:{...JSON,stringify(v){const s=JSON.stringify(v);calls++;bytes+=s?.length||0;return s;}}});
 vm.runInContext(fs.readFileSync(dir+'/resume.js','utf8'),c);
 return {r:c.SenseResume,counts:()=>({bytes,calls}),reset(){bytes=calls=0}};
}
const old=measured(process.argv[2]),fresh=measured(process.argv[3]);
const realistic=Object.fromEntries(Array.from({length:200},(_,i)=>{const url='https://example.com/articles/'+i+'?category=technology&variant=blue';return [url,{url,at:now-i*1000,title:'A realistic page title for article '+i,position:{x:0,y:1234,path:[1,2,3],sx:0,sy:0},product:{colour:'Blue',size:'Medium'}}]}));
for(const scenario of [v=>v.r.prune(realistic,now),v=>v.r.remember(realistic,{url:Object.keys(realistic)[0],title:'Updated title',status:'complete'},now+1000),v=>v.r.remember(realistic,tab,now+1000)]){
 const x=scenario(old),y=scenario(fresh);
 assert.equal(JSON.stringify(x),JSON.stringify(y));
 assert.equal(fresh.r.samePages(y,realistic),JSON.stringify(x)===JSON.stringify(realistic));
}
const values=[{},realistic,{...realistic,[Object.keys(realistic)[0]]:{...Object.values(realistic)[0],title:'different'}},Object.fromEntries(Object.entries(realistic).reverse()),structuredClone(realistic)];
for(const x of values)for(const y of values)assert.equal(fresh.r.samePages(x,y),JSON.stringify(x)===JSON.stringify(y));
const original=old.r.prune(realistic,now),replacement=fresh.r.prune(realistic,now);
old.reset();fresh.reset();
// Unchanged collection, for example on a non-eligible home page.
const baseline={stringifiedCharacters:JSON.stringify(original).length+JSON.stringify(realistic).length,calls:2};
assert(fresh.r.samePages(replacement,realistic));assert.equal(fresh.counts().bytes,0);
console.log('Unchanged 200-page snapshot: temporary JSON characters',baseline.stringifiedCharacters,'->',fresh.counts().bytes,'(local comparison only; excludes browser storage IPC).');
