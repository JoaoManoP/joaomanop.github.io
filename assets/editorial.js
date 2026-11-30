(() => {
 const menu=document.querySelector('[data-menu-toggle],[data-km-menu]'),nav=document.querySelector('[data-main-nav],[data-km-nav]');
 const usesGlyph=menu?.hasAttribute('data-km-menu');
 const setMenu=open=>{if(!menu)return;menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');nav?.classList.toggle('is-open',open);document.body.classList.toggle('menu-open',open);if(usesGlyph)menu.textContent=open?'×':'☰'};
 menu?.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
 nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus()}});
 const current=location.pathname.replace(/index\.html$/,'').replace(/\/$/,'');
 nav?.querySelectorAll('a').forEach(a=>{const target=new URL(a.href,location.origin).pathname.replace(/index\.html$/,'').replace(/\/$/,'');if(target&&(current===target||current.startsWith(target+'/')))a.setAttribute('aria-current','page')});
 document.querySelectorAll('[data-filter-group]').forEach(group=>{const buttons=[...group.querySelectorAll('[data-filter]')],items=[...document.querySelectorAll('[data-filter-item]')];buttons.forEach(btn=>btn.addEventListener('click',()=>{const f=btn.dataset.filter;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));items.forEach(item=>item.hidden=f!=='all'&&!item.dataset.filterItem.split(' ').includes(f))}))});
 document.querySelectorAll('[data-accordion]').forEach(btn=>btn.addEventListener('click',()=>btn.setAttribute('aria-expanded',String(btn.getAttribute('aria-expanded')!=='true'))));
})();
