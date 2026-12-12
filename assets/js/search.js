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

// Cross search suggest + reveal + countup
(() => {
  const routes=[["玩具 在庫 最安値 特撮","https://toy.matometehikaku.com/"],["PCパーツ GPU SSD メモリ 自作PC","https://pc.matometehikaku.com/"],["サブスク 節約 動画 音楽","https://subsc.matometehikaku.com/"],["クレジットカード クレカ ポイント","https://card.matometehikaku.com/"],["光回線 wifi インターネット","https://hikari.matometehikaku.com/"],["AIツール 生成AI","https://ai.matometehikaku.com/"],["水回り 鍵 緊急 トラブル","https://life.matometehikaku.com/"],["リフォーム 外壁塗装","https://reform.matometehikaku.com/"],["スクール 副業 講座","https://school.matometehikaku.com/"]];
  const input=document.getElementById('cross-q'), box=document.getElementById('cross-suggest'), go=document.getElementById('cross-go');
  function matches(){const q=(input?.value||'').trim().toLowerCase();return q?routes.filter(r=>r[0].toLowerCase().includes(q)):routes;}
  function draw(){if(!box)return;const m=matches();box.innerHTML=m.map(r=>`<li tabindex="0" data-href="${r[1]}">${r[0].split(' ')[0]}比較へ</li>`).join('');box.hidden=!m.length;
    box.querySelectorAll('li').forEach(li=>{const open=()=>location.href=li.dataset.href;li.addEventListener('click',open);li.addEventListener('keydown',e=>{if(e.key==='Enter')open();});});}
  input?.addEventListener('input',draw); input?.addEventListener('focus',draw);
  go?.addEventListener('click',()=>{const m=matches(); if(m[0]) location.href=m[0][1];});
  input?.addEventListener('keydown',e=>{if(e.key==='Enter'){const m=matches(); if(m[0]) location.href=m[0][1];}});
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io=('IntersectionObserver' in window && !reduced)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target);}}),{threshold:.12}):null;
  document.querySelectorAll('.reveal').forEach(el=>io?io.observe(el):el.classList.add('is-visible'));
  document.querySelectorAll('[data-count]').forEach(el=>{const target=+el.dataset.count; if(reduced){el.textContent=target;return;} let n=0; const t=setInterval(()=>{n++;el.textContent=n;if(n>=target)clearInterval(t);},90);});
})();
