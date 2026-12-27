let wish = load('wish', []);

function renderWish() {
  const g = document.querySelector('#wishgrid');
  if (g) g.innerHTML = PRODUCTS.filter(p => wish.includes(p.id)).map(card).join('') ||
    `<div class="empty"><img src="assets/images/strawberry.webp" alt="" width="180" height="180"><h3>Nothing saved yet</h3><p>Tap the heart on any fruit to keep it here.</p><a class="btn" href="shop.html">Browse fruit</a></div>`;
  document.querySelectorAll('[data-wish]').forEach(b => {
    const on = wish.includes(b.dataset.wish);
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
  });
  document.querySelectorAll('[data-wc]').forEach(e => { e.textContent = wish.length; e.classList.toggle('has', wish.length > 0) });
}

function toggleWish(id) {
  wish = wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id];
  save('wish', wish); renderWish();
}
