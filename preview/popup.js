"use strict";
const STORAGE_KEY = "preview-rc4-amoled-ntp-shortcuts-v2";
const SETTINGS_KEY = "preview-rc4-ntp-am-settings-v1";
const WALLPAPER_KEY = "preview-rc4-ntp-am-wallpaper-v1";
const TOTAL_SLOTS = 90;
const DEFAULT_PREFS = {showClock:true, gridColumns:4, gridRows:2, gridBottomPosition:80, iconSize:"medium", showLabels:true, iconStyle:"floating"};
const showClock = document.getElementById("show-clock");
const backupInput = document.getElementById("backup-file");
const status = document.getElementById("status");

function readPreferences() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {}; } catch {}
  return {
    layoutStyle:saved.layoutStyle==="grouped"?"grouped":"standard",
    groups:NTPureGroups.clean(saved.groups),
    showClock: typeof saved.showClock === "boolean" ? saved.showClock : true,
    gridColumns: [4,5,6].includes(Number(saved.gridColumns)) ? Number(saved.gridColumns) : 4,
    gridRows: [1,2,3].includes(Number(saved.gridRows)) ? Number(saved.gridRows) : 2,
    gridBottomPosition: Number.isFinite(Number(saved.gridBottomPosition)) && Number(saved.gridBottomPosition)>=25 && Number(saved.gridBottomPosition)<=80 ? Number(saved.gridBottomPosition) : 80,
    iconSize: ({small:38,medium:46,large:56}[saved.iconSize] || (Number(saved.iconSize)>=30 && Number(saved.iconSize)<=90 ? Number(saved.iconSize) : 46)),
    showLabels: typeof saved.showLabels === "boolean" ? saved.showLabels : true,
    glassSmoke: Math.max(0,Math.min(70,Number(saved.glassSmoke??25)||0)),
    glassShine: /^#[0-9a-f]{6}$/i.test(saved.glassShine||"") ? saved.glassShine : "#dce3eb",
    iconStyle: saved.iconStyle === "tiles" ? "adaptive" : ["floating","glass","adaptive"].includes(saved.iconStyle) ? saved.iconStyle : "floating",
pageCount: Number.isFinite(Number(saved.pageCount)) ? Math.max(1,Math.min(5,Math.round(Number(saved.pageCount)))) : 1,
gapX: Number.isFinite(Number(saved.gapX)) ? Math.max(0,Math.min(20,Math.round(Number(saved.gapX)))) : 4,
gapY: Number.isFinite(Number(saved.gapY)) ? Math.max(0,Math.min(40,Math.round(Number(saved.gapY)))) : 18,
clockSize: Number.isFinite(Number(saved.clockSize)) ? Math.max(24,Math.min(80,Math.round(Number(saved.clockSize)))) : 48,
wallZoom: Number.isFinite(Number(saved.wallZoom)) ? Math.max(0.000001,Math.min(300,Number(saved.wallZoom))) : 100,
wallX: Number.isFinite(Number(saved.wallX)) ? Math.max(0,Math.min(100,Number(saved.wallX))) : 50,
wallY: Number.isFinite(Number(saved.wallY)) ? Math.max(0,Math.min(100,Number(saved.wallY))) : 50,
backgroundColor: /^#[0-9a-f]{6}$/i.test(saved.backgroundColor || "") ? saved.backgroundColor : "#000000",
clockColor: /^#[0-9a-f]{6}$/i.test(saved.clockColor || "") ? saved.clockColor : "#ffffff",
cogSize: Number.isFinite(Number(saved.cogSize)) ? Math.max(12,Math.min(32,Math.round(Number(saved.cogSize)))) : 12,
cogColor: /^#[0-9a-f]{6}$/i.test(saved.cogColor || "") ? saved.cogColor : "#a0a0a0"
  };
}
function savePreference(key, value) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify({...readPreferences(), [key]:value}));
  setStatus("Display preference saved.");
}
function setStatus(message, isError = false) {
  status.textContent = message;
  status.classList.toggle("error", isError);
}
showClock.checked = readPreferences().showClock;
function syncClockOptions(){document.getElementById('clock-options').hidden=!showClock.checked;}
showClock.addEventListener("change", () => {savePreference("showClock", showClock.checked);syncClockOptions();});
syncClockOptions();
const columnButtons = [...document.querySelectorAll("[data-columns]")];
function updateColumnButtons(value) {
  columnButtons.forEach(button => {
    const selected = Number(button.dataset.columns) === Number(value);
    button.setAttribute("aria-pressed", String(selected));
  });
}
const rowButtons = [...document.querySelectorAll('[data-rows]')];
function updateRowButtons(value) { rowButtons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.rows)===Number(value)))); }
updateRowButtons(readPreferences().gridRows);
rowButtons.forEach(b=>b.addEventListener('click',()=>{const value=Number(b.dataset.rows);savePreference('gridRows',value);updateRowButtons(value);}));
const positionSlider=document.getElementById('grid-position');
const positionOutput=document.getElementById('grid-position-value');
function syncPosition(value){positionSlider.value=value;positionOutput.textContent=value===80?'Bottom':value<45?'Higher':'Raised';}
syncPosition(readPreferences().gridBottomPosition);
positionSlider.addEventListener('input',()=>{syncPosition(Number(positionSlider.value));savePreference('gridBottomPosition',Number(positionSlider.value));});
const iconSizeSelect = document.getElementById("icon-size");
const labelsToggle = document.getElementById("show-labels");
const iconStyleSelect = document.getElementById("icon-style");
iconStyleSelect.value = readPreferences().iconStyle;
iconStyleSelect.addEventListener("change", () => savePreference("iconStyle", iconStyleSelect.value));
updateColumnButtons(readPreferences().gridColumns);
function syncIconSize(value){iconSizeSelect.value=value;document.getElementById("icon-size-out").textContent=value+" px";}
syncIconSize(readPreferences().iconSize);
labelsToggle.checked = readPreferences().showLabels;
columnButtons.forEach(button => button.addEventListener("click", () => {
  const columns = Number(button.dataset.columns);
  savePreference("gridColumns", columns);
  updateColumnButtons(columns);
}));
iconSizeSelect.addEventListener("input", () => {const n=Number(iconSizeSelect.value);syncIconSize(n);savePreference("iconSize",n);});
labelsToggle.addEventListener("change", () => savePreference("showLabels", labelsToggle.checked));
function readSites() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(data) && data.length >= 8 && data.length <= TOTAL_SLOTS) return data.concat(Array(TOTAL_SLOTS - data.length).fill(null));
  } catch {}
  return Array(TOTAL_SLOTS).fill(null);
}
function exportBackup() {
  const backup = { app: "NTPure", backupVersion: 2, exportedAt: new Date().toISOString(), shortcuts: readSites(), preferences: readPreferences(), menuTheme: localStorage.getItem("preview-rc4-ntpure-menu-theme")==="light"?"light":"dark", wallpaper: JSON.parse(localStorage.getItem(WALLPAPER_KEY) || "null") };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "NTPure-backup-" + new Date().toISOString().slice(0, 10) + ".json";
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  setStatus("Backup exported. Keep it somewhere safe.");
}
document.getElementById("export-backup").addEventListener("click", exportBackup);
document.getElementById("choose-backup").addEventListener("click", () => { backupInput.value = ""; backupInput.click(); });
function validateBackup(data) {
  if (!data || !["NTPure", "NTP-Am"].includes(data.app) || ![1,2].includes(data.backupVersion) || !Array.isArray(data.shortcuts) || ![8, 10, 12, 18, 90].includes(data.shortcuts.length)) throw new Error("This is not a valid NTPure or NTP-Am backup.");
  const validateSite = (site, allowFolder=true) => {
    if (site === null) return null;
    if(allowFolder && site?.type === "folder" && typeof site.name === "string" && Array.isArray(site.items) && site.items.length<=24 && site.items.every(x=>x && x.type!=="folder")) return {type:"folder",name:site.name.slice(0,30),...NTPureGroups.id(site),items:site.items.map(x=>validateSite(x,false))};
    if (!site || typeof site.name !== "string" || typeof site.url !== "string") throw new Error("The backup contains an invalid shortcut.");
    const url = new URL(site.url);
    if (!["http:", "https:"].includes(url.protocol) || !url.hostname.includes(".")) throw new Error("The backup contains an invalid website address.");
    const custom = {};
    if (site.iconData !== undefined) {
      if (typeof site.iconData !== "string" || site.iconData.length > 150000 || !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(site.iconData)) throw new Error("Invalid uploaded icon in backup.");
      custom.iconData = site.iconData;
    } else if (site.iconUrl !== undefined) {
      if (typeof site.iconUrl !== "string") throw new Error("Invalid icon URL in backup.");
      const imageUrl = new URL(site.iconUrl);
      if (imageUrl.protocol !== "https:") throw new Error("Icon URLs must use HTTPS.");
      custom.iconUrl = imageUrl.href;
    }
    return { name: site.name.slice(0, 30), url: url.href, ...custom, ...NTPureGroups.id(site), ...(["kiwi","google","website"].includes(site.iconSource)?{iconSource:site.iconSource}:{}), ...(/^#[0-9a-f]{6}$/i.test(site.tileColor||"")?{tileColor:site.tileColor}:{}) };
  };
  const shortcuts=data.shortcuts.map(x=>validateSite(x));
  while (shortcuts.length < TOTAL_SLOTS) shortcuts.push(null);
  const raw = data.preferences || {};
  const preferences = {
    layoutStyle:raw.layoutStyle==="grouped"?"grouped":"standard",
    groups:NTPureGroups.clean(raw.groups),
    showClock: typeof raw.showClock === "boolean" ? raw.showClock : true,
    gridColumns: [4,5,6].includes(Number(raw.gridColumns)) ? Number(raw.gridColumns) : 4,
    gridRows: [1,2,3].includes(Number(raw.gridRows)) ? Number(raw.gridRows) : 2,
    gridBottomPosition: Number.isFinite(Number(raw.gridBottomPosition)) && Number(raw.gridBottomPosition)>=25 && Number(raw.gridBottomPosition)<=80 ? Number(raw.gridBottomPosition) : 80,
    iconSize: ({small:38,medium:46,large:56}[raw.iconSize] || (Number(raw.iconSize)>=30 && Number(raw.iconSize)<=90 ? Number(raw.iconSize) : 46)),
    showLabels: typeof raw.showLabels === "boolean" ? raw.showLabels : true,
    glassSmoke: Math.max(0,Math.min(70,Number(raw.glassSmoke??25)||0)),
    glassShine: /^#[0-9a-f]{6}$/i.test(raw.glassShine||"") ? raw.glassShine : "#dce3eb",
    iconStyle: raw.iconStyle === "tiles" ? "adaptive" : ["floating","glass","adaptive"].includes(raw.iconStyle) ? raw.iconStyle : "floating",
pageCount: Number.isFinite(Number(raw.pageCount)) ? Math.max(1,Math.min(5,Math.round(Number(raw.pageCount)))) : 1,
gapX: Number.isFinite(Number(raw.gapX)) ? Math.max(0,Math.min(20,Math.round(Number(raw.gapX)))) : 4,
gapY: Number.isFinite(Number(raw.gapY)) ? Math.max(0,Math.min(40,Math.round(Number(raw.gapY)))) : 18,
clockSize: Number.isFinite(Number(raw.clockSize)) ? Math.max(24,Math.min(80,Math.round(Number(raw.clockSize)))) : 48,
wallZoom: Number.isFinite(Number(raw.wallZoom)) ? Math.max(0.000001,Math.min(300,Number(raw.wallZoom))) : 100,
wallX: Number.isFinite(Number(raw.wallX)) ? Math.max(0,Math.min(100,Number(raw.wallX))) : 50,
wallY: Number.isFinite(Number(raw.wallY)) ? Math.max(0,Math.min(100,Number(raw.wallY))) : 50,
backgroundColor: /^#[0-9a-f]{6}$/i.test(raw.backgroundColor || "") ? raw.backgroundColor : "#000000",
clockColor: /^#[0-9a-f]{6}$/i.test(raw.clockColor || "") ? raw.clockColor : "#ffffff",
cogSize: Number.isFinite(Number(raw.cogSize)) ? Math.max(12,Math.min(32,Math.round(Number(raw.cogSize)))) : 12,
cogColor: /^#[0-9a-f]{6}$/i.test(raw.cogColor || "") ? raw.cogColor : "#a0a0a0"
  };
  let wallpaper=null;
  if (data.wallpaper != null) {
    const w=data.wallpaper;
    if (typeof w !== 'object' || typeof w.image !== 'string' || w.image.length>4300000 || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(w.image) || !Number.isFinite(Number(w.darkness)) || Number(w.darkness)<0 || Number(w.darkness)>90) throw new Error('Invalid wallpaper in backup.');
    wallpaper={image:w.image,darkness:Number(w.darkness)};
  }
  return { shortcuts, preferences, wallpaper };
}
backupInput.addEventListener("change", async () => {
  const file = backupInput.files && backupInput.files[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    const restored = validateBackup(data);
    if (!window.confirm("Restore this NTPure backup? Your current shortcuts, preferences and wallpaper will be replaced.")) { setStatus("Restore cancelled."); return; }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(restored.shortcuts));
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(restored.preferences));
    if(["light","dark"].includes(data.menuTheme)){localStorage.setItem("preview-rc4-ntpure-menu-theme",data.menuTheme);window.dispatchEvent(new Event("ntpure-menu-theme-restored"));}
    if(restored.wallpaper)localStorage.setItem(WALLPAPER_KEY,JSON.stringify(restored.wallpaper));else localStorage.removeItem(WALLPAPER_KEY);
    showClock.checked = restored.preferences.showClock;
    updateColumnButtons(restored.preferences.gridColumns);
    updateRowButtons(restored.preferences.gridRows);
    syncPosition(restored.preferences.gridBottomPosition);
    syncIconSize(restored.preferences.iconSize);
    labelsToggle.checked = restored.preferences.showLabels;
    iconStyleSelect.value = restored.preferences.iconStyle;
    syncGlass(); syncAdvanced(); syncGroups(); window.dispatchEvent(new Event("ntpure-wallpaper-restored")); setStatus("Backup restored successfully.");
  } catch (err) { setStatus(err.message || "Could not read that backup file.", true); }
});

// Switch the parent New Tab Page into shortcut editing mode.
document.getElementById('edit-shortcuts').addEventListener('click', () => {
  if (window.parent !== window) {
    window.parent.postMessage({type:'ntpam-edit-shortcuts'}, location.origin);
    setStatus('Tap a shortcut to edit it, then select Done.');
  } else {
    setStatus('Open Settings from the New Tab Page to edit shortcuts.', true);
  }
});

function syncAdvanced(){const prefs=readPreferences(); for(const key of ["pageCount", "gapX", "gapY", "clockSize", "backgroundColor", "clockColor"]){const el=document.getElementById(key);el.value=prefs[key];const out=document.getElementById(key+"-out");if(out)out.textContent=el.value;}syncClockOptions();syncCog();}
syncAdvanced();
for(const key of ["pageCount", "gapX", "gapY", "clockSize", "backgroundColor", "clockColor"]){const el=document.getElementById(key);el.addEventListener("input",()=>{const out=document.getElementById(key+"-out");if(out)out.textContent=el.value;savePreference(key,el.type==="range"?Number(el.value):el.value);});}

document.getElementById("adjust-wallpaper").onclick=()=>{if(parent!==window)parent.postMessage({type:"ntpure-adjust-wallpaper"},location.origin);else setStatus("Open settings from your New Tab page to adjust wallpaper.");};

function syncGlass(){const p=readPreferences();document.getElementById('glass-controls').hidden=p.iconStyle!=='glass';document.getElementById('glassSmoke').value=p.glassSmoke;document.getElementById('glassSmoke-out').textContent=p.glassSmoke+'%';document.getElementById('glassShine').value=p.glassShine;const hex=document.getElementById('glassShineHex');hex.value=p.glassShine.toUpperCase();hex.removeAttribute('aria-invalid');}
iconStyleSelect.addEventListener('change',syncGlass);syncGlass();
for(const key of ['glassSmoke','glassShine'])document.getElementById(key).addEventListener('input',e=>{savePreference(key,key==='glassSmoke'?Number(e.target.value):e.target.value);syncGlass();});

const glassHex = document.getElementById('glassShineHex');
function applyGlassHex(){
  const value=glassHex.value.trim();
  if(!/^#?[0-9a-f]{6}$/i.test(value)){glassHex.setAttribute('aria-invalid','true');return false;}
  const colour=('#'+value.replace(/^#/,'')).toLowerCase();
  glassHex.removeAttribute('aria-invalid');
  document.getElementById('glassShine').value=colour;
  if(readPreferences().glassShine.toLowerCase()!==colour)savePreference('glassShine',colour);
  return true;
}
glassHex.addEventListener('input',applyGlassHex);
glassHex.addEventListener('blur',()=>{applyGlassHex();syncGlass();});
glassHex.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();glassHex.blur();}});

function syncCog(){const prefs=readPreferences();document.getElementById('cogSize').value=prefs.cogSize;document.getElementById('cogSize-out').textContent=prefs.cogSize+' px';const colour=prefs.cogColor;document.getElementById('cogColor').value=colour;const hex=document.getElementById('cogColorHex');hex.value=colour.toUpperCase();hex.removeAttribute('aria-invalid');}
document.getElementById('cogColor').addEventListener('input',e=>{savePreference('cogColor',e.target.value);syncCog();});
const cogHex=document.getElementById('cogColorHex');
function applyCogHex(){const value=cogHex.value.trim();if(!/^#?[0-9a-f]{6}$/i.test(value)){cogHex.setAttribute('aria-invalid','true');return false;}const colour=('#'+value.replace(/^#/,'')).toLowerCase();if(readPreferences().cogColor.toLowerCase()!==colour)savePreference('cogColor',colour);syncCog();return true;}
cogHex.addEventListener('input',()=>{if(/^#?[0-9a-f]{6}$/i.test(cogHex.value.trim()))applyCogHex();else cogHex.removeAttribute('aria-invalid');});
cogHex.addEventListener('change',applyCogHex);cogHex.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(applyCogHex())cogHex.blur();}});

document.getElementById('cogSize').addEventListener('input',e=>{const n=Number(e.target.value);document.getElementById('cogSize-out').textContent=n+' px';savePreference('cogSize',n);});

const layoutButtons=[...document.querySelectorAll("[data-layout]")];
const groupList=document.getElementById("group-list");
const newGroup=document.getElementById("new-group-name");
const addGroup=document.getElementById("add-group");
function syncGroups(){
  const prefs=readPreferences(), grouped=prefs.layoutStyle==="grouped";
  layoutButtons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.layout===prefs.layoutStyle)));
  document.getElementById("group-options").hidden=!grouped;
  document.getElementById("standard-layout-controls").hidden=grouped;
  document.getElementById("standard-layout-hint").hidden=grouped;
  groupList.replaceChildren();
  const groups=prefs.groups;
  const general=document.createElement("p");general.textContent="General (default group)";groupList.append(general);
  groups.forEach((g,i)=>{
    const row=document.createElement("div");row.className="group-setting-row";
    const name=document.createElement("input");name.value=g.name;name.maxLength=30;name.setAttribute("aria-label","Name of "+g.name);
    name.onchange=()=>{const next=readPreferences().groups;const item=next.find(x=>x.id===g.id);if(item&&name.value.trim()){item.name=name.value.trim();savePreference("groups",next);}syncGroups();};
    row.append(name);
    function button(label,aria,disabled,fn){const b=document.createElement("button");b.type="button";b.className="grid-choice-button";b.textContent=label;b.setAttribute("aria-label",aria);b.disabled=disabled;b.onclick=fn;row.append(b);}
    function move(delta){const next=readPreferences().groups,k=next.findIndex(x=>x.id===g.id);if(k<0||!next[k+delta])return;[next[k],next[k+delta]]=[next[k+delta],next[k]];savePreference("groups",next);syncGroups();}
    button("↑","Move "+g.name+" up",i===0,()=>move(-1));
    button("↓","Move "+g.name+" down",i===groups.length-1,()=>move(1));
    button("×","Remove group "+g.name,false,()=>{if(!confirm("Remove "+g.name+"? Its shortcuts will remain in General."))return;savePreference("groups",readPreferences().groups.filter(x=>x.id!==g.id));syncGroups();});
    groupList.append(row);
  });
  addGroup.disabled=groups.length>=NTPureGroups.max-1;
}
layoutButtons.forEach(b=>b.onclick=()=>{savePreference("layoutStyle",b.dataset.layout);syncGroups();});
addGroup.onclick=()=>{const name=newGroup.value.trim(),groups=readPreferences().groups;if(!name||groups.length>=NTPureGroups.max-1)return;groups.push({id:"g-"+Date.now().toString(36)+Math.random().toString(36).slice(2,10),name});savePreference("groups",groups);newGroup.value="";syncGroups();};
newGroup.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();addGroup.click();}});
syncGroups();
window.addEventListener("storage",e=>{if(e.key===SETTINGS_KEY)syncGroups();});
