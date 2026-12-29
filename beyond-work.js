(() => {
  const tabs = [...document.querySelectorAll('.beyond-tab')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  if (!tabs.length || !panels.length) return;
  function activate(tab, moveFocus=false) {
    const key = tab.dataset.tab;
    tabs.forEach(item => { const active=item===tab; item.classList.toggle('is-active',active); item.setAttribute('aria-selected',String(active)); item.tabIndex=active?0:-1; });
    panels.forEach(panel => { const active=panel.dataset.panel===key; panel.hidden=!active; panel.classList.toggle('is-active',active); });
    if (moveFocus) tab.focus();
  }
  const lightbox = document.querySelector('#beyond-lightbox');
  const lightboxImage = document.querySelector('#beyond-lightbox-image');
  const lightboxCaption = document.querySelector('#beyond-lightbox-caption');
  const closeLightbox = () => { if (lightbox?.open) lightbox.close(); };
  document.querySelectorAll('[data-lightbox]').forEach(button => {
    button.addEventListener('click', () => {
      if (!lightbox || !lightboxImage) return;
      lightboxImage.src = button.dataset.lightbox;
      lightboxImage.alt = button.querySelector('img')?.alt || '';
      if (lightboxCaption) lightboxCaption.textContent = button.dataset.caption || '';
      lightbox.showModal();
    });
  });
  lightbox?.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });

  tabs.forEach((tab,index) => {
    tab.addEventListener('click',()=>activate(tab));
    tab.addEventListener('keydown',event=>{
      let next=index;
      if(event.key==='ArrowRight') next=(index+1)%tabs.length;
      else if(event.key==='ArrowLeft') next=(index-1+tabs.length)%tabs.length;
      else if(event.key==='Home') next=0;
      else if(event.key==='End') next=tabs.length-1;
      else return;
      event.preventDefault(); activate(tabs[next],true);
    });
  });
})();
