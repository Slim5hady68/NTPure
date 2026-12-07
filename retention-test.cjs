const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');const dir=process.argv[2];const c=vm.createContext({URL,Date});vm.runInContext(fs.readFileSync(dir+'/resume.js','utf8'),c);const r=c.SenseResume,now=Date.now(),day=86400000;
const entry=(i,age=0)=>({url:`https://example.com/article/${i}`,title:`Article ${i}`,at:now-age});
const map=arr=>Object.fromEntries(arr.map(p=>[p.url,p]));
const boundary=[entry(1,7*day),entry(2,13*day),entry(3,14*day-1),entry(4,14*day),entry(5,15*day)];
assert.deepEqual(Object.keys(r.prune(map(boundary),now)),boundary.slice(0,3).map(p=>p.url));assert(r.valid(boundary[2],now));assert(!r.valid(boundary[3],now));
const all=Array.from({length:205},(_,i)=>entry(i,i*1000));const p=r.prune(map(all.reverse()),now);assert.equal(Object.keys(p).length,200);assert(p[entry(0).url]);assert(p[entry(199).url]);assert(!p[entry(200).url]);
const old={...entry(10,8*day),position:{y:123},product:{colour:'Blue'}};const oldMap=map([old]);const refreshed=r.remember(oldMap,{url:old.url,title:'Updated',status:'complete',incognito:false},now);assert.equal(refreshed[old.url].position.y,123);assert.equal(refreshed[old.url].product.colour,'Blue');assert.equal(refreshed[old.url].at,now);
const added=r.remember(p,{url:'https://example.com/new',title:'New',status:'complete',incognito:false},now+1);assert.equal(Object.keys(added).length,200);assert(added['https://example.com/new']);assert(!added[entry(199).url]);assert.equal(r.groups(added,now+1)[0].pages.length,200);
console.log('14-day expiry boundary, 200-page newest-first cap, oldest eviction, existing reading position/product retention and grouped history passed.');
