'use strict';
document.addEventListener('DOMContentLoaded', () => {
  if (!document.body.classList.contains('panel-mode')) return;
  const report = () => {
    const height = Math.ceil(document.body.scrollHeight + 6);
    window.parent.postMessage({type:'ntpam-settings-height',height}, location.origin);
  };
  if ('ResizeObserver' in window) new ResizeObserver(report).observe(document.body);
  window.addEventListener('load', report);
  document.getElementById('grid-layout-details')?.addEventListener('toggle', report);
  report();
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.icon-choice-details').forEach(details => {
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
