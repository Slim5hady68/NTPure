'use strict';
(() => {
 const $=id=>document.getElementById(id), select=$('theme-select'), name=$('theme-name'), status=$('theme-status');
 const keys=['gridColumns','gridRows','gridBottomPosition','iconSize','showLabels','iconStyle','gapX','gapY','glassSmoke','glassShine','backgroundColor','wallZoom','wallX','wallY'];
 // Store large wallpaper snapshots outside the localStorage quota.
 let db, busy=false;
 const open=()=>new Promise((resolve,reject)=>{const r=indexedDB.open('ntpure-themes',1);r.onupgradeneeded=()=>r.result.createObjectStore('themes',{keyPath:'name'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
 const run=(mode,fn)=>new Promise((resolve,reject)=>{const tx=db.transaction('themes',mode),r=fn(tx.objectStore('themes'));tx.oncomplete=()=>resolve(r?.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error('Theme operation cancelled.'));});
 async function list(chosen=''){const items=await run('readonly',s=>s.getAllKeys());select.replaceChildren(new Option('Choose a saved theme',''));for(const key of items)select.add(new Option(key,key));select.value=chosen;}
 function message(t){status.textContent=t;}
 function action(id,fn){$(id).onclick=async()=>{if(busy||!db)return;busy=true;try{await fn();}catch(e){message(e.message||'Unable to save theme.');}finally{busy=false;}};}
 const get=()=>run('readonly',s=>s.get(select.value));
 action('theme-save',async()=>{const n=name.value.trim();if(!n)throw Error('Enter a theme name.');if(await run('readonly',s=>s.get(n))&&!confirm('Replace this theme?'))return;const p=readPreferences(),prefs=Object.fromEntries(keys.map(k=>[k,p[k]]));const wallpaper=localStorage.getItem(WALLPAPER_KEY);await run('readwrite',s=>s.put({name:n,prefs,wallpaper}));await list(n);message('Theme saved.');});
 action('theme-apply',async()=>{const t=await get();if(!t)throw Error('Choose a theme first.');const old=localStorage.getItem(WALLPAPER_KEY),oldPrefs=localStorage.getItem(SETTINGS_KEY);try{if(t.wallpaper)localStorage.setItem(WALLPAPER_KEY,t.wallpaper);else localStorage.removeItem(WALLPAPER_KEY);localStorage.setItem(SETTINGS_KEY,JSON.stringify({...readPreferences(),...t.prefs}));}catch(e){if(old)localStorage.setItem(WALLPAPER_KEY,old);else localStorage.removeItem(WALLPAPER_KEY);if(oldPrefs)localStorage.setItem(SETTINGS_KEY,oldPrefs);throw Error('Not enough browser storage to apply this theme.');}const p=readPreferences();updateColumnButtons(p.gridColumns);updateRowButtons(p.gridRows);syncPosition(p.gridBottomPosition);syncIconSize(p.iconSize);labelsToggle.checked=p.showLabels;iconStyleSelect.value=p.iconStyle;syncGlass();syncAdvanced();window.dispatchEvent(new Event('ntpure-wallpaper-restored'));message('Theme applied.');});
 action('theme-rename',async()=>{const t=await get(),n=name.value.trim();if(!t||!n)throw Error('Choose a theme and enter a new name.');if(n===t.name)return;if(await run('readonly',s=>s.get(n)))throw Error('That name is already in use.');await run('readwrite',s=>{s.delete(t.name);return s.put({...t,name:n});});await list(n);message('Theme renamed.');});
 action('theme-delete',async()=>{const t=await get();if(!t)throw Error('Choose a theme first.');if(!confirm('Delete this saved theme?'))return;await run('readwrite',s=>s.delete(t.name));await list();name.value='';message('Theme deleted.');});
 select.onchange=()=>{name.value=select.value;};
 (async()=>{try{db=await open();await list();}catch{message('Theme storage is unavailable in this browser.');}})();
})();
