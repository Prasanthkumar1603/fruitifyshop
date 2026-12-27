const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

function toast(m) {
  const t = $('#toast'); t.textContent = m; t.classList.add('show');
  clearTimeout(t.h); t.h = setTimeout(() => t.classList.remove('show'), 2200);
}

// Product rows on the home page
$$('[data-list]').forEach(g => { g.innerHTML = PRODUCTS.filter(p => p.tags.split(' ').includes(g.dataset.list)).map(card).join(''); g.classList.add('n' + g.children.length) });

// Product details page
const d = $('#detail');
if (d) {
  const p = find(new URLSearchParams(location.search).get('id')) || PRODUCTS[0];
  document.title = p.name + ' | Fruitify';
  d.innerHTML = `<div class="photo big" style="--tint:${p.tint}"><img src="${img(p)}" alt="${p.name}" width="800" height="800"></div>
    <div><a class="back" href="shop.html">All fruit</a><h1>${p.name}</h1><p class="lead">${p.desc}</p><b class="price">${money(p.price)}</b>
    <div class="buyrow"><div class="buy" data-buy="${p.id}">${buyHtml(p.id)}</div>
    <button class="btn line-btn heart-btn" data-wish="${p.id}" aria-label="Save ${p.name}">${HEART}<span>Save</span></button></div>
    <ul class="ticks"><li>Checked by hand before packing</li><li>₹49 delivery, free from ₹799</li><li>Store cool and dry. Wash before eating.</li></ul></div>`;
  const same = PRODUCTS.filter(x => x.cat === p.cat && x !== p);
  $('#related').innerHTML = [...same, ...PRODUCTS.filter(x => x.cat !== p.cat && x.tags.includes('best'))].slice(0, 4).map(card).join('');
}

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const a = b.dataset;
  if (a.add) { setQty(a.add, (cart[a.add] || 0) + 1); toast(find(a.add).name + ' added to cart') }
  if (a.q) setQty(a.q, +a.v);
  if (a.wish) toggleWish(a.wish);
  if (b.id === 'menu') b.setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
  if (b.id === 'account') toast('Accounts need a server. Not part of this demo.');
  if (b.id === 'top') scrollTo({ top: 0 });
  if (a.copy) { save('coupon', a.copy); coupon = a.copy; renderCart(); toast(a.copy + ' is applied to your cart') }
});
$$('form[data-demo]').forEach(f => f.onsubmit = e => { e.preventDefault(); toast('Checked. This demo does not send or store it.'); f.reset() });

// Home page slider: changes by itself until the visitor picks a slide
const sl = [...$$('.slide')], dots = [...$$('.dots button')];
if (sl.length) {
  let i = 0, timer;
  const go = n => {
    i = (n + sl.length) % sl.length;
    sl.forEach((s, k) => s.classList.toggle('on', k === i));
    dots.forEach((s, k) => s.setAttribute('aria-current', k === i));
  };
  const stop = () => clearInterval(timer), start = () => { stop(); if (!calm) timer = setInterval(() => go(i + 1), 5500) };
  dots.forEach((b, k) => b.onclick = () => { go(k); stop() });
  let x = 0; const hero = $('.hero');
  hero.addEventListener('touchstart', e => { x = e.touches[0].clientX }, { passive: true });
  hero.addEventListener('touchend', e => { const m = e.changedTouches[0].clientX - x; if (Math.abs(m) > 50) { go(i + (m < 0 ? 1 : -1)); stop() } });
  start();
}

// Sections slide in as they come on screen
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const el = e.target; el.classList.add('in'); io.unobserve(el);
}), { rootMargin: '0px 0px -60px' });
$$('.reveal').forEach(e => io.observe(e));

addEventListener('scroll', () => $('#top').classList.toggle('show', scrollY > 600), { passive: true });
renderCart(); renderWish();
$('#loader').classList.add('done');
try { sessionStorage.setItem('seen', '1') } catch {}
