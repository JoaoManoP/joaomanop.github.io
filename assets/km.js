(() => {
  // Menu móvel
  const btn = document.querySelector('[data-menu]'), nav = document.querySelector('[data-nav]');
  const setMenu = open => {
    if (!btn) return;
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    nav?.classList.toggle('is-open', open);
  };
  btn?.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && btn?.getAttribute('aria-expanded') === 'true') { setMenu(false); btn.focus(); }
  });

  // Página atual na navegação
  const norm = p => p.replace(/index\.html$/, '').replace(/\/$/, '');
  const here = norm(location.pathname);
  nav?.querySelectorAll('a[href^="/"]:not(.nav-cta)').forEach(a => {
    const t = norm(new URL(a.href).pathname);
    if (t && (here === t || here.startsWith(t + '/'))) a.setAttribute('aria-current', 'page');
  });

  // Seletor de produtos: teclas 1, 2, 3 ou clique
  const sw = document.querySelector('[data-switcher]');
  if (sw) {
    const keys = [...sw.querySelectorAll('[data-key]')];
    const slides = [...sw.querySelectorAll('[data-slide]')];
    const captions = [...sw.querySelectorAll('[data-caption]')];
    const show = i => {
      keys.forEach((k, j) => k.setAttribute('aria-pressed', String(i === j)));
      slides.forEach((s, j) => s.classList.toggle('is-active', i === j));
      captions.forEach((c, j) => { c.hidden = i !== j; });
    };
    keys.forEach((k, i) => k.addEventListener('click', () => show(i)));
    document.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) return;
      const n = Number(e.key);
      if (n >= 1 && n <= keys.length) show(n - 1);
    });
  }

  // Filtro do catálogo
  document.querySelectorAll('[data-filter-group]').forEach(group => {
    const buttons = [...group.querySelectorAll('[data-filter]')];
    const items = [...document.querySelectorAll('[data-filter-item]')];
    buttons.forEach(b => b.addEventListener('click', () => {
      const f = b.dataset.filter;
      buttons.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      items.forEach(it => { it.hidden = f !== 'all' && !it.dataset.filterItem.split(' ').includes(f); });
    }));
  });
})();
