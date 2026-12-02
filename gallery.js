(() => {
  const dialog = document.querySelector('.gallery-lightbox');
  const image = dialog.querySelector('.lightbox-image');
  const caption = dialog.querySelector('#gallery-caption');
  let items = [], index = 0, title = '', trigger, touchX = null, oldOverflow = '';
  function show(next) {
    index = (next + items.length) % items.length;
    image.src = items[index].href;
    image.alt = items[index].querySelector('img').alt;
    caption.textContent = `${title} · ${index + 1} / ${items.length}`;
  }
  document.querySelectorAll('.project-gallery').forEach(gallery => {
    gallery.addEventListener('click', event => {
      const link = event.target.closest('.gallery-thumb');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      items = [...gallery.querySelectorAll('.gallery-thumb')];
      title = gallery.dataset.gallery;
      trigger = link;
      show(items.indexOf(link));
      oldOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      dialog.showModal();
    });
  });
  dialog.querySelector('.lightbox-close').onclick = () => dialog.close();
  dialog.querySelector('.lightbox-prev').onclick = () => show(index - 1);
  dialog.querySelector('.lightbox-next').onclick = () => show(index + 1);
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault(); show(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { document.body.style.overflow = oldOverflow; trigger?.focus({preventScroll:true}); });
  const stage = dialog.querySelector('.lightbox-stage');
  stage.addEventListener('touchstart', event => { touchX = event.touches.length === 1 ? event.touches[0].clientX : null; }, {passive:true});
  stage.addEventListener('touchend', event => {
    if (touchX !== null && event.changedTouches.length) {
      const delta = event.changedTouches[0].clientX - touchX;
      if (Math.abs(delta) > 55) show(index + (delta < 0 ? 1 : -1));
    }
    touchX = null;
  }, {passive:true});
})();
