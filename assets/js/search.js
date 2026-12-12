(() => {
  const list = document.getElementById('cards'); if (!list) return;
  const cards = [...list.querySelectorAll('.cmp-card')];
  const filter = document.getElementById('filter'), q = document.getElementById('q'),
        sort = document.getElementById('sort'), count = document.getElementById('count'),
        empty = document.getElementById('empty');
  function render() {
    const g = filter.value, word = q.value.trim().toLowerCase();
    let rows = cards.filter(c => (!g || c.dataset.group === g) &&
      (!word || (c.dataset.name + ' ' + c.dataset.keys + ' ' + c.textContent).toLowerCase().includes(word)));
    if (sort.value === 'name') rows.sort((a,b)=>a.dataset.name.localeCompare(b.dataset.name,'ja'));
    else if (sort.value === 'group') rows.sort((a,b)=>a.dataset.group.localeCompare(b.dataset.group,'ja') || (+a.dataset.order)-(+b.dataset.order));
    else rows.sort((a,b)=>(+a.dataset.order)-(+b.dataset.order));
    cards.forEach(c=>c.hidden=true);
    rows.forEach((c,i)=>{ c.hidden=false; c.querySelector('.rank').textContent=i+1; list.appendChild(c); });
    count.textContent = rows.length + '件を表示中（全' + cards.length + '件）';
    empty.hidden = rows.length !== 0;
  }
  [filter,sort].forEach(el=>el.addEventListener('change',render));
  q.addEventListener('input',render);
  document.getElementById('reset').addEventListener('click',()=>{filter.value='';q.value='';sort.value='order';render();});
  render();
})();
