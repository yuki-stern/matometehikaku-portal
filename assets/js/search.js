(() => {
  const list = document.getElementById('cards'); if (!list) return;
  const cards = [...list.querySelectorAll('.cmp-card')];
  const filter = document.getElementById('filter'), band = document.getElementById('price-band-filter'), q = document.getElementById('q'),
        sort = document.getElementById('sort'), count = document.getElementById('count'),
        empty = document.getElementById('empty');
  function render() {
    const g = filter.value, word = q.value.trim().toLowerCase();
    let rows = cards.filter(c => (!g || c.dataset.group === g) && (!band.value || c.dataset.priceBand === band.value) &&
      (!word || (c.dataset.name + ' ' + c.dataset.keys + ' ' + c.textContent).toLowerCase().includes(word)));
    if (sort.value === 'name') rows.sort((a,b)=>a.dataset.name.localeCompare(b.dataset.name,'ja'));
    else if (sort.value === 'group') rows.sort((a,b)=>a.dataset.group.localeCompare(b.dataset.group,'ja') || (+a.dataset.order)-(+b.dataset.order));
    else if (sort.value === 'price-asc') rows.sort((a,b)=>(+a.dataset.priceSort)-(+b.dataset.priceSort));
    else if (sort.value === 'price-desc') rows.sort((a,b)=>(+b.dataset.priceSort)-(+a.dataset.priceSort));
    else rows.sort((a,b)=>(+a.dataset.order)-(+b.dataset.order));
    cards.forEach(c=>c.hidden=true);
    rows.forEach((c,i)=>{ c.hidden=false; c.querySelector('.rank').textContent=i+1; list.appendChild(c); });
    count.textContent = rows.length + '件を表示中（全' + cards.length + '件）';
    empty.hidden = rows.length !== 0;
  }
  [filter,band,sort].forEach(el=>el.addEventListener('change',render));
  document.querySelectorAll('[data-band-link]').forEach(b=>b.addEventListener('click',()=>{band.value=b.dataset.bandLink;render();document.getElementById('cards').scrollIntoView({behavior:'smooth'});}));
  q.addEventListener('input',render);
  document.getElementById('reset').addEventListener('click',()=>{filter.value='';band.value='';q.value='';sort.value='order';render();});
  render();
})();

// 2026-12-12 safe motion + tag chips (fail-safe: content visible without JS)
(() => {
  const q = document.getElementById('q');
  document.querySelectorAll('[data-tag]').forEach(b => b.addEventListener('click', () => {
    if (!q) return;
    q.value = b.dataset.tag;
    q.dispatchEvent(new Event('input', { bubbles: true }));
    document.getElementById('cards')?.scrollIntoView({ behavior: 'smooth' });
  }));
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('motion-ready');
  const els = [...document.querySelectorAll('main section, .cmp-card')];
  const below = els.filter(el => el.getBoundingClientRect().top > window.innerHeight * 0.9);
  below.forEach(el => { el.style.opacity = '0'; el.style.transform = 'translateY(14px)'; el.style.transition = 'opacity .5s ease, transform .5s ease'; });
  const reveal = el => { el.style.opacity = ''; el.style.transform = ''; };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } }), { threshold: 0.08 });
  below.forEach(el => io.observe(el));
  setTimeout(() => below.forEach(reveal), 2500); // fallback: never stay hidden
})();
