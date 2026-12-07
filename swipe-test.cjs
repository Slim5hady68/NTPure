const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const c=vm.createContext({});vm.runInContext(fs.readFileSync(process.argv[2]+'/settings-brand.js','utf8'),c);
function run(allowTap){
 let n=0;const h={},target={addEventListener(k,f,options){h[k]={f,options}}};
 c.NTPureSettingsBrand.bindSwipe(target,()=>n++,allowTap);
 for(const k of ['touchstart','touchmove','touchend'])assert.equal(h[k].options.passive,false);
 const ev=(k,x,y,id=1)=>{let prevented=false;const t={identifier:id,clientX:x,clientY:y};h[k].f({isTrusted:true,touches:k==='touchend'?[]:[t],changedTouches:[t],cancelable:true,preventDefault(){prevented=true}});return prevented};
 assert.equal(ev('touchstart',8,5),!allowTap);
 assert(ev('touchmove',10,30));
 assert(ev('touchend',10,85));assert.equal(n,1);
 ev('touchstart',8,5);ev('touchmove',90,16);ev('touchend',90,16);assert.equal(n,1);
 ev('touchstart',8,5);h.touchcancel.f({});ev('touchend',8,90);assert.equal(n,1);
 ev('touchstart',8,5);assert.equal(ev('touchend',8,6),false);assert.equal(n,1);
}
run(false);run(true);console.log('Header and tab touch fallback: downward dismissal, horizontal swipe, cancel, taps and non-passive prevention passed');
