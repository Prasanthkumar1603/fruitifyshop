// The WhatsApp number for orders is set in js/shop-info.js
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} };
const FREE_FROM = 799, DELIVERY = 49;

let cart = load('cart', {}), coupon = load('coupon', '');
const items = () => Object.entries(cart).filter(([id]) => find(id));
const subtotal = () => items().reduce((s, [id, q]) => s + find(id).price * q, 0);
const totals = () => {
  const s = subtotal(), off = coupon === 'FRESH10' ? Math.round(s * .1) : 0, ship = !s || s >= FREE_FROM ? 0 : DELIVERY;
  return { s, off, ship, total: s - off + ship };
};

function setQty(id, q) {
  const focused = document.activeElement?.closest('[data-buy]');
  q > 0 ? cart[id] = Math.min(q, 20) : delete cart[id];
  save('cart', cart); renderCart();
  if (focused && document.contains(focused)) focused.querySelector('button:last-child')?.focus();
}

function renderCart() {
  const n = items().reduce((a, [, q]) => a + q, 0);
  document.querySelectorAll('[data-count]').forEach(e => { e.textContent = n; e.classList.toggle('has', n > 0) });
  document.querySelectorAll('[data-buy]').forEach(e => { e.innerHTML = buyHtml(e.dataset.buy) });
  const box = document.querySelector('#lines'); if (!box) return;
  box.innerHTML = items().map(([id, q]) => {
    const p = find(id);
    return `<div class="line"><a class="photo" style="--tint:${p.tint}" href="product-details.html?id=${id}"><img src="${img(p)}" alt="${p.name}"></a>
      <div class="what"><b>${p.name}</b><span>${money(p.price)} each</span><button class="link" data-q="${id}" data-v="0" aria-label="Remove ${p.name}">Remove</button></div>
      <div class="end"><b>${money(p.price * q)}</b>${stepper(id, q)}</div></div>`;
  }).join('') || `<div class="empty"><img src="assets/images/basket.webp" alt="" width="180" height="180"><h3>Your cart is empty</h3><p>Pick some fruit and it will show up here.</p><a class="btn" href="shop.html">Browse fruit</a></div>`;
  const t = totals(), left = FREE_FROM - t.s;
  document.querySelector('#sum').innerHTML = `
    ${t.s ? `<div class="free"><p>${left > 0 ? `Add ${money(left)} more for free delivery` : 'You have free delivery'}</p><progress max="${FREE_FROM}" value="${Math.min(t.s, FREE_FROM)}" aria-label="Progress to free delivery"></progress></div>` : ''}
    <p><span>Subtotal</span><span>${money(t.s)}</span></p>
    ${t.off ? `<p><span>Discount (${coupon})</span><span>−${money(t.off)}</span></p>` : ''}
    <p><span>Delivery</span><span>${t.s && !t.ship ? 'Free' : money(t.ship)}</span></p>
    <h3><span>Total</span><span>${money(t.total)}</span></h3>`;
}

document.addEventListener('submit', e => {
  const f = e.target;
  if (f.id === 'coupon') {
    e.preventDefault();
    coupon = f.code.value.trim().toUpperCase() === 'FRESH10' ? 'FRESH10' : '';
    save('coupon', coupon); toast(coupon ? 'Coupon applied' : 'That code is not valid'); renderCart();
  }
  if (f.id === 'order') {
    e.preventDefault();
    if (!items().length) return toast('Add fruit to your cart first');
    const d = new FormData(f), t = totals();
    location.href = waLink(['New Fruitify order',
      ...items().map(([id, q]) => `• ${find(id).name} x ${q} = ${money(find(id).price * q)}`),
      `Discount: ${money(t.off)}`, `Delivery: ${money(t.ship)}`, `Total: ${money(t.total)}`, '',
      `Name: ${d.get('name')}`, `Phone: ${d.get('phone')}`,
      `Address: ${d.get('address')}, ${d.get('city')} - ${d.get('pin')}`, `Note: ${d.get('note') || '-'}`].join('\n'));
  }
  if (f.id === 'ask') {
    e.preventDefault();
    const d = new FormData(f);
    location.href = waLink(['Message from the Fruitify website', `Name: ${d.get('name')}`, `Email: ${d.get('email')}`, '', d.get('message')].join('\n'));
  }
});
