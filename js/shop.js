(() => {
  const g = document.querySelector('#shopgrid'); if (!g) return;
  const url = new URLSearchParams(location.search), s = document.querySelector('#q'), o = document.querySelector('#sort');
  const chips = [...document.querySelectorAll('[name=cat]')];
  s.value = url.get('q') || '';
  (chips.find(c => c.value === url.get('cat')) || chips[0]).checked = true;
  const draw = () => {
    const cat = chips.find(c => c.checked).value;
    const l = PRODUCTS.filter(p => (!cat || p.cat === cat) && (p.name + p.desc).toLowerCase().includes(s.value.trim().toLowerCase()));
    if (o.value) l.sort((a, b) => o.value === 'name' ? a.name.localeCompare(b.name) : (a.price - b.price) * (o.value === 'low' ? 1 : -1));
    g.innerHTML = l.map(card).join('') || '<p class="none">No fruit matches. Try another search or category.</p>';
    document.querySelector('#found').textContent = l.length + (l.length === 1 ? ' item' : ' items');
    renderWish();
  };
  [s, o, ...chips].forEach(e => e.addEventListener('input', draw));
  draw();
  chips.find(c => c.checked).closest('.chips').scrollLeft = chips.find(c => c.checked).parentElement.offsetLeft - 40;
})();
