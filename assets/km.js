(() => {
  const header = document.querySelector('.site-header');
  const btn = document.querySelector('[data-menu]'), nav = document.querySelector('[data-nav]');

  // Cabeçalho ganha fundo ao rolar
  const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 8 || header.classList.contains('menu-open'));
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Menu móvel
  const setMenu = open => {
    if (!btn) return;
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    nav?.classList.toggle('is-open', open);
    header?.classList.toggle('menu-open', open);
    onScroll();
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
