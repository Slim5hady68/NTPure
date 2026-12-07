const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const now=Date.now();
class El{
 constructor(tag='div'){this.tag=tag;this.children=[];this.attrs={};this.hidden=false;this.className='';this.textContent=''}
 append(...x){this.children.push(...x)}replaceChildren(...x){this.children=x}setAttribute(k,v){this.attrs[k]=v}
}
function run(dir){
 let calls=0;const ids={},doc={getElementById:k=>ids[k]??(ids[k]=new El()),createElement:t=>new El(t)};
 const c=vm.createContext({document:doc,URL,Date,chrome:{runtime:{sendMessage:async()=>({ok:true})}}});
 for(const name of ['names.js','resume.js','recall-ui.js'])vm.runInContext(fs.readFileSync(dir+'/'+name,'utf8'),c);
 const compact=c.SenseResume.compactLabel;c.SenseResume.compactLabel=p=>{calls++;return compact(p)};
 const pages=Object.fromEntries(Array.from({length:200},(_,i)=>{const url='https://example.com/article/'+Math.floor(i/2)+'?variant='+i%2;return [url,{url,at:now-i*1000,title:'Repeated article '+(i%4),...(i%3?{position:{y:100}}:{})}]}));
 c.drawRecall(true,pages,true);ids['smart-sites'].children[0].children[0].onclick();
 return {snapshot:JSON.stringify(ids['smart-sites']),calls};
}
const a=run(process.argv[2]),b=run(process.argv[3]);
assert.equal(a.snapshot,b.snapshot);assert.equal(a.calls,400);assert.equal(b.calls,200);console.log('Expanded 200-page Recall DOM identical; compact-label computations',a.calls,'->',b.calls);
