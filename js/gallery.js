document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('#gallery-grid');
  if (!grid) return;
  const mainFilters = document.querySelector('#main-filters');
  const subFilters = document.querySelector('#sub-filters');
  const lightbox = document.querySelector('#lightbox');
  const lightboxImage = document.querySelector('#lightbox-image');
  const lightboxCaption = document.querySelector('#lightbox-caption');
  let visible = [];
  let current = 0;

  const mains = [...new Set(galleryData.map(item => item.main))];
  const makeFilter = (label, group) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-button';
    button.textContent = label;
    button.dataset.value = label;
    if (group) button.dataset.group = group;
    return button;
  };

  mainFilters.append(makeFilter('Všetko', 'main'));
  mains.forEach(main => mainFilters.append(makeFilter(main, 'main')));

  let activeMain = 'Všetko';
  let activeSub = 'Všetko';

  function updateSubfilters() {
    subFilters.innerHTML = '';
    subFilters.append(makeFilter('Všetko', 'sub'));
    if (activeMain !== 'Všetko') {
      [...new Set(galleryData.filter(item => item.main === activeMain).map(item => item.subcategory))]
        .forEach(sub => subFilters.append(makeFilter(sub, 'sub')));
    }
  }

  function render() {
    visible = galleryData.filter(item =>
      (activeMain === 'Všetko' || item.main === activeMain) &&
      (activeSub === 'Všetko' || item.subcategory === activeSub)
    );
    grid.innerHTML = visible.map((item, index) => `
      <button class="gallery-item" type="button" data-index="${index}" aria-label="Zväčšiť: ${item.title}">
        <img src="images/other/${item.src}" alt="${item.title}" loading="lazy" width="800" height="600">
        <figcaption>${item.title}</figcaption>
      </button>`).join('');
  }

  function setActive(container, value) {
    container.querySelectorAll('.filter-button').forEach(button =>
      button.classList.toggle('active', button.dataset.value === value));
  }

  mainFilters.addEventListener('click', event => {
    const button = event.target.closest('.filter-button');
    if (!button) return;
    activeMain = button.dataset.value;
    activeSub = 'Všetko';
    setActive(mainFilters, activeMain);
    updateSubfilters();
    setActive(subFilters, 'Všetko');
    render();
  });

  subFilters.addEventListener('click', event => {
    const button = event.target.closest('.filter-button');
    if (!button) return;
    activeSub = button.dataset.value;
    setActive(subFilters, activeSub);
    render();
  });

  function openLightbox(index) {
    current = index;
    const item = visible[current];
    if (!item) return;
    lightboxImage.src = `images/other/${item.src}`;
    lightboxImage.alt = item.title;
    lightboxCaption.textContent = item.title;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function move(direction) {
    if (!visible.length) return;
    current = (current + direction + visible.length) % visible.length;
    openLightbox(current);
  }

  grid.addEventListener('click', event => {
    const item = event.target.closest('.gallery-item');
    if (item) openLightbox(Number(item.dataset.index));
  });

  lightbox.addEventListener('click', event => {
    if (event.target.closest('.lightbox-close') || event.target === lightbox) {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  });
  lightbox.querySelector('.lightbox-prev').addEventListener('click', () => move(-1));
  lightbox.querySelector('.lightbox-next').addEventListener('click', () => move(1));
  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') lightbox.querySelector('.lightbox-close').click();
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  });

  setActive(mainFilters, 'Všetko');
  updateSubfilters();
  setActive(subFilters, 'Všetko');
  render();
});
