(() => {
  const gallery = document.querySelector('[data-gallery]');
  const viewer = gallery?.querySelector('dialog');
  if (!viewer || typeof viewer.showModal !== 'function') return;

  const items = [...gallery.querySelectorAll('.gallery-item')];
  const grid = gallery.querySelector('.gallery-grid');
  const sort = gallery.querySelector('.gallery-sort select');
  const more = gallery.querySelector('.gallery-more');
  const media = viewer.querySelector('.viewer-media');
  const title = viewer.querySelector('h2');
  const position = viewer.querySelector('[data-gallery-position]');
  const previous = viewer.querySelector('[data-gallery-prev]');
  const next = viewer.querySelector('[data-gallery-next]');
  const videoGallery = gallery.dataset.kind === 'videos';
  const pageSize = 24;
  let visible = 0;
  let current = 0;

  function revealMore() {
    const start = visible;
    visible = Math.min(visible + pageSize, items.length);
    items.slice(start, visible).forEach(item => { item.hidden = false; });
    more.hidden = visible === items.length;
    if (start > 0) items[start].querySelector('a').focus();
  }

  function show(index) {
    if (index < 0 || index >= items.length) return;
    current = index;
    const link = items[index].querySelector('a');
    title.textContent = link.querySelector('.print-caption').textContent;
    position.textContent = (index + 1) + ' / ' + items.length;
    previous.disabled = index === 0;
    next.disabled = index === items.length - 1;

    const element = document.createElement(videoGallery ? 'video' : 'img');
    if (videoGallery) {
      element.controls = true;
      element.playsInline = true;
      element.preload = 'metadata';
      element.poster = link.querySelector('img').src;
    } else {
      element.alt = title.textContent;
    }
    element.src = link.href;
    media.replaceChildren(element);
  }

  grid.addEventListener('click', event => {
    const link = event.target.closest('.instant-print');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(items.indexOf(link.closest('.gallery-item')));
    viewer.showModal();
  });
  sort.addEventListener('change', () => {
    const direction = sort.value === 'oldest' ? 1 : -1;
    items.sort((a, b) => direction * a.dataset.date.localeCompare(b.dataset.date));
    grid.append(...items);
    visible = 0;
    items.forEach(item => { item.hidden = true; });
    revealMore();
  });
  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => media.replaceChildren());
  viewer.addEventListener('keydown', event => {
    if (event.target instanceof HTMLVideoElement) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });

  items.forEach(item => { item.hidden = true; });
  sort.value = 'newest';
  sort.closest('label').hidden = false;
  more.addEventListener('click', revealMore);
  revealMore();
})();
