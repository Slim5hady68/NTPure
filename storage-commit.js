"use strict";
// Best-effort rollback for synchronous localStorage writes. Shrink first so
// replacing a large wallpaper does not unnecessarily exhaust the quota.
function commitNtpStorage(storage, changes) {
  const entries = changes.map(([key, value]) => ({key, value, old: storage.getItem(key)}))
    .filter(e => e.value !== e.old);
  const size = (key, value) => value === null ? 0 : key.length + value.length;
  entries.sort((a,b) => (size(a.key,a.value)-size(a.key,a.old)) - (size(b.key,b.value)-size(b.key,b.old)));
  const applied = [];
  const write = (key,value) => value === null ? storage.removeItem(key) : storage.setItem(key,value);
  try {
    for (const e of entries) { write(e.key,e.value); applied.push(e); }
  } catch (error) {
    let failed = false;
    for (const e of applied.reverse()) {
      try { write(e.key,e.old); } catch { failed = true; }
    }
    if (failed) throw Error('Storage update failed and rollback was incomplete. Restore your saved backup when storage is available.');
    throw Error('Storage update failed. Previous settings restored. Free browser storage and try again.');
  }
}
