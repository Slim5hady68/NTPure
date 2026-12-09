/* Local menu preference only — never changes the wallpaper or shortcut appearance. */
(()=>{
 'use strict';
 const root=document.documentElement,key='ntpure-menu-theme';
 if(root.dataset.ntpureMenuReady)return;
 root.dataset.ntpureMenuReady='true';
 function read(){try{return localStorage.getItem(key)==='light'?'light':'dark';}catch{return 'dark';}}
 function apply(){
  const theme=read();root.dataset.ntpureMenuTheme=theme;
  for(const b of document.querySelectorAll('[data-menu-theme-choice]'))b.setAttribute('aria-pressed',String(b.dataset.menuThemeChoice===theme));
  // Only send the display preference to the known Recall settings frame.
  const frame=document.querySelector('#ntpure-optional-features iframe');
  if(frame?.contentWindow)frame.contentWindow.postMessage({type:'ntpure-menu-theme',theme},'chrome-extension://alneclhfofpbbhjjkahmemkojoichibj');
 }
 function mount(){
  const controls=document.getElementById('control-colours');
  if(controls){
   root.dataset.ntpureSettings='true';
   if(!document.getElementById('menu-theme-choice')){
    const row=document.createElement('div');row.id='menu-theme-choice';row.className='menu-theme-choice';
    row.innerHTML='<div id="menu-theme-label" class="wallpaper-dim-label">Menu appearance</div><div class="grid-choice" role="group" aria-labelledby="menu-theme-label"><button type="button" class="grid-choice-button" data-menu-theme-choice="dark">Dark</button><button type="button" class="grid-choice-button" data-menu-theme-choice="light">Light</button></div>';
    controls.append(row);
    row.addEventListener('click',event=>{
     const b=event.target.closest('[data-menu-theme-choice]');if(!b)return;
     try{localStorage.setItem(key,b.dataset.menuThemeChoice);apply();}catch{}
    });
   }
  }
  apply();
 }
 apply();
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)apply();});
 window.addEventListener('ntpure-menu-theme-restored',apply);
})();
