(() => {
  const header = document.querySelector('.site-header');
  const btn = document.querySelector('[data-menu]'), nav = document.querySelector('[data-nav]');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Cabeçalho ganha fundo ao rolar
  const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Menu móvel em tela cheia
  const setMenu = open => {
    if (!btn) return;
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Fechar' : 'Menu';
    nav?.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  btn?.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && btn?.getAttribute('aria-expanded') === 'true') { setMenu(false); btn.focus(); }
  });

  // Página atual
  const norm = p => p.replace(/index\.html$/, '').replace(/\/$/, '');
  const here = norm(location.pathname);
  nav?.querySelectorAll('a[href^="/"]').forEach(a => {
    const url = new URL(a.href);
    if (url.hash) return;
    const t = norm(url.pathname);
    if (t && (here === t || here.startsWith(t + '/'))) a.setAttribute('aria-current', 'page');
  });

  // Reel: troca de imagens com pausa
  const reel = document.querySelector('[data-reel]');
  if (reel) {
    const imgs = [...reel.querySelectorAll('.reel-frame img')];
    const bars = [...reel.querySelectorAll('.reel-progress i')];
    const caps = [...reel.querySelectorAll('[data-cap]')];
    const toggle = reel.querySelector('.reel-toggle');
    let i = 0, timer = null, paused = reduce;
    const show = n => {
      i = (n + imgs.length) % imgs.length;
      imgs.forEach((im, j) => im.classList.toggle('is-active', j === i));
      bars.forEach((b, j) => { b.classList.remove('is-active'); if (j === i) { void b.offsetWidth; b.classList.add('is-active'); } });
      caps.forEach((c, j) => { c.hidden = j !== i; });
    };
    const start = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 6000); };
    const setPaused = p => {
      paused = p; reel.classList.toggle('is-paused', p);
      toggle.textContent = p ? 'Reproduzir' : 'Pausar';
      toggle.setAttribute('aria-pressed', String(p));
      p ? clearInterval(timer) : (show(i), start());
    };
    toggle?.addEventListener('click', () => setPaused(!paused));
    show(0);
    setPaused(paused);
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
