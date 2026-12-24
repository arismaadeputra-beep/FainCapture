(() => {
  const config = window.FC_GALLERY_CONFIG;
  const grid = document.getElementById('fc-gallery-grid');
  if (!config || !grid) return;

  const total = config.count || 20;
  const items = Array.from({ length: total }, (_, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const customTitle = config.customTitles?.[idx];
    const customSrc = config.customSrc?.[idx];
    return {
      title: customTitle || `${config.titlePrefix} ${num}`,
      tag: `${config.badge} · #${num}`,
      src: customSrc || `${config.folder}/${config.filePrefix}-${num}.jpg`
    };
  });

  grid.innerHTML = items.map((item) => `
    <button
      type="button"
      data-lb-src="${item.src}"
      data-lb-title="${item.title}"
      class="group text-left rounded-2xl overflow-hidden bg-white/[0.04] border border-white/10 hover:border-amber-400/60 transition"
    >
      <div class="aspect-[4/3] overflow-hidden bg-zinc-900">
        <img src="${item.src}" alt="${item.title}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
      </div>
      <div class="p-3 space-y-1">
        <span class="text-[10px] font-bold tracking-wider text-amber-300">${item.tag}</span>
        <p class="text-xs sm:text-sm font-bold text-white leading-snug">${item.title}</p>
      </div>
    </button>
  `).join('');

  const lightbox = document.getElementById('fc-lightbox');
  const lbImg = document.getElementById('fc-lightbox-img');
  const lbCaption = document.getElementById('fc-lightbox-caption');
  const lbClose = document.getElementById('fc-lightbox-close');

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-lb-src]');
    if (!card || !lightbox) return;
    lbImg.src = card.dataset.lbSrc;
    lbImg.alt = card.dataset.lbTitle;
    lbCaption.textContent = card.dataset.lbTitle;
    lightbox.classList.remove('hidden');
  });

  lbClose?.addEventListener('click', () => lightbox.classList.add('hidden'));
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.add('hidden');
  });
})();
