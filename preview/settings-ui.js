'use strict';
document.addEventListener('DOMContentLoaded', () => {
  if (!document.body.classList.contains('panel-mode')) return;
  const report = () => {
    const height = Math.ceil(document.body.offsetHeight + 6);
    window.parent.postMessage({type:'ntpam-settings-height',height}, location.origin);
  };
  if ('ResizeObserver' in window) new ResizeObserver(report).observe(document.body);
  window.addEventListener('load', report);
  document.getElementById('grid-layout-details')?.addEventListener('toggle', report);
  report();
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.icon-choice-details[data-select]').forEach(details => {
    const select = document.getElementById(details.dataset.select);
    const buttons = [...details.querySelectorAll('[data-value]')];
    const sync = () => {
      details.querySelector('.selected-label').textContent = select.selectedOptions[0]?.textContent || '';
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.value === select.value)));
    };
    buttons.forEach(button => button.addEventListener('click', () => {
      select.value = button.dataset.value;
      select.dispatchEvent(new Event('change', {bubbles:true}));
      sync();
      details.open = false;
    }));
    select.addEventListener('change', sync);
    details.addEventListener('toggle', sync);
    // Existing backup restore assigns select.value directly; keep the visible control in sync.
    const descriptor = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
    Object.defineProperty(select, 'value', {configurable:true, get(){return descriptor.get.call(this);}, set(value){descriptor.set.call(this,value);sync();}});
    sync();
  });
});

// General first, Shortcuts second, and Sense only when the extension is present.
document.addEventListener('DOMContentLoaded', () => {
  const nav=document.querySelector('.settings-tabs'), area=document.querySelector('.settings-pages');
  const all=[...nav.querySelectorAll('[role=tab]')],dots=[...document.querySelectorAll('.page-dots i')];
  const available=()=>all.filter(tab=>!tab.hidden);
  let active=all[0],start=null;
  function show(tab,animate=true) {
    const tabs=available();if(!tabs.includes(tab))tab=tabs[0];if(!tab)return;
    const previous=all.indexOf(active),index=tabs.indexOf(tab);active=tab;
    all.forEach((t,i)=>{
      const selected=t===tab;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;
      const panel=document.getElementById(t.getAttribute('aria-controls'));panel.hidden=!selected;
      if(dots[i]){dots[i].hidden=t.hidden;dots[i].classList.toggle('active',selected);}
    });
    nav.style.setProperty('--tab-count',String(tabs.length));nav.style.setProperty('--tab-index',String(index));
    const panel=document.getElementById(tab.getAttribute('aria-controls'));
    if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)panel.animate?.([{opacity:.35,transform:`translateX(${all.indexOf(tab)>previous?22:-22}px)`},{opacity:1,transform:'translateX(0)'}],{duration:180,easing:'ease-out'});
    if(animate)window.scrollTo(0,0);
  }
  all.forEach(tab=>{
    tab.addEventListener('click',()=>show(tab));
    tab.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
      e.preventDefault();const tabs=available(),i=tabs.indexOf(active);
      const n=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
      show(tabs[n]);tabs[n].focus();
    });
  });
  if(typeof MutationObserver==='function'){
    const observer=new MutationObserver(()=>show(active,false));
    all.forEach(tab=>observer.observe(tab,{attributes:true,attributeFilter:['hidden']}));
  }
  area.addEventListener('touchstart',e=>{start=null;if(e.touches.length!==1||e.target.closest('input,select,button,label,summary,iframe'))return;start={x:e.touches[0].clientX,y:e.touches[0].clientY};},{passive:true});
  area.addEventListener('touchcancel',()=>start=null,{passive:true});
  area.addEventListener('touchend',e=>{if(!start)return;const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;start=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5){const tabs=available(),i=tabs.indexOf(active);show(tabs[Math.max(0,Math.min(tabs.length-1,i+(dx<0?1:-1)))]);}}, {passive:true});
  show(active,false);
});

