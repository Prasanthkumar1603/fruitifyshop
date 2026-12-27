// tint = the background colour behind each fruit photo
const PRODUCTS = [
  { id: 'strawberry', name: 'Strawberries 250 g', price: 149, cat: 'berries', tags: 'best seasonal', tint: '#ffd3d0', desc: 'Bright, fragrant berries for breakfast bowls.' },
  { id: 'orange', name: 'Juicy Oranges 1 kg', price: 129, cat: 'citrus', tags: 'best organic', tint: '#ffe0b0', desc: 'Thin-skinned and full of juice.' },
  { id: 'apple', name: 'Red Apples 1 kg', price: 220, cat: 'classic', tags: 'best', tint: '#d9eeb9', desc: 'Crisp bite with a honeyed finish.' },
  { id: 'mango', name: 'Alphonso Mangoes 6 pc', price: 699, cat: 'seasonal', tags: 'seasonal best', tint: '#c9ebc4', desc: 'Rich, fibre-free pulp. Summer harvest.' },
  { id: 'grapes', name: 'Black Grapes 500 g', price: 110, cat: 'berries', tags: 'organic', tint: '#dfd3f3', desc: 'Sweet, firm bunches.' },
  { id: 'pineapple', name: 'Pineapple 1 pc', price: 90, cat: 'exotic', tags: 'exotic', tint: '#ffe991', desc: 'Golden, tangy and aromatic.' },
  { id: 'watermelon', name: 'Watermelon 1 pc', price: 85, cat: 'seasonal', tags: 'seasonal', tint: '#ffd9d2', desc: 'Cool, crunchy and very juicy.' },
  { id: 'banana', name: 'Bananas 1 dozen', price: 70, cat: 'classic', tags: 'organic best', tint: '#c8e6ea', desc: 'Ripened naturally for everyday energy.' },
  { id: 'kiwi', name: 'Kiwi 3 pc', price: 135, cat: 'exotic', tags: 'exotic', tint: '#e2f2b4', desc: 'Tart green flesh, rich in vitamin C.' },
  { id: 'dragonfruit', name: 'Dragon Fruit 1 pc', price: 120, cat: 'exotic', tags: 'exotic', tint: '#ffd0e6', desc: 'Mildly sweet and striking.' },
  { id: 'pomegranate', name: 'Pomegranate 1 kg', price: 260, cat: 'classic', tags: 'organic', tint: '#ffdcc4', desc: 'Deep red, sweet-tart arils.' },
  { id: 'basket', name: 'Weekly Family Basket', price: 999, cat: 'gifts', tags: 'gift', tint: '#d3ecd0', desc: 'Five seasonal fruits, chosen each week.' },
  { id: 'giftbox', name: 'Celebration Gift Box', price: 1499, cat: 'gifts', tags: 'gift', tint: '#ffe3a6', desc: 'Premium fruit in a ready-to-gift box.' }
];

const money = n => '₹' + n.toLocaleString('en-IN');
const img = p => `assets/images/${p.id}.webp`;
const find = id => PRODUCTS.find(p => p.id === id);
const HEART = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/></svg>';

// Shows "Add to cart", or − 2 + once the fruit is in the cart
const stepper = (id, q) => `<div class="step"><button data-q="${id}" data-v="${q - 1}" aria-label="One less ${find(id).name}">−</button><b>${q}</b><button data-q="${id}" data-v="${q + 1}" aria-label="One more ${find(id).name}"${q >= 20 ? ' disabled' : ''}>+</button></div>`;
const buyHtml = id => cart[id] ? stepper(id, cart[id]) : `<button class="btn" data-add="${id}" aria-label="Add ${find(id).name} to cart">Add to cart</button>`;

const card = p => `<article class="card">
  <a href="product-details.html?id=${p.id}" class="photo" style="--tint:${p.tint}" tabindex="-1" aria-hidden="true"><img src="${img(p)}" alt="" loading="lazy" width="800" height="800"></a>
  <button class="heart" data-wish="${p.id}" aria-label="Save ${p.name}">${HEART}</button>
  <b class="price">${money(p.price)}</b>
  <h3><a href="product-details.html?id=${p.id}">${p.name}</a></h3>
  <p>${p.desc}</p>
  <div class="buy" data-buy="${p.id}">${buyHtml(p.id)}</div>
</article>`;
