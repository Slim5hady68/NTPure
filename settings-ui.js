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

// Two settings pages, with keyboard/tap navigation and horizontal touch gestures.
document.addEventListener('DOMContentLoaded', () => {
  const tabs = [...document.querySelectorAll('.settings-tabs [role=tab]')];
  const pages = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const area = document.querySelector('.settings-pages');
  let active = 0, start = null;
  function show(index, animate=true) {
    if(index===active && animate)return;
    const previous=active; active=index;
    tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;pages[i].hidden=i!==index;});
    document.querySelector('.settings-tabs').classList.toggle('general',index===1);
    document.querySelector('.page-dots').classList.toggle('general',index===1);
    if(animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) pages[index].animate?.([{opacity:.35,transform:`translateX(${index>previous?22:-22}px)`},{opacity:1,transform:'translateX(0)'}],{duration:180,easing:'ease-out'});
    if(animate)window.scrollTo(0,0);
  }
  tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>show(i));tab.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?1:1-active;show(n);tabs[n].focus();}});});
  area.addEventListener('touchstart',e=>{start=null;if(e.touches.length!==1||e.target.closest('input,select,button,label,summary'))return;start={x:e.touches[0].clientX,y:e.touches[0].clientY};},{passive:true});
  area.addEventListener('touchcancel',()=>start=null,{passive:true});
  area.addEventListener('touchend',e=>{if(!start)return;const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;start=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)show(dx<0?1:0);},{passive:true});
  show(0,false);
});
