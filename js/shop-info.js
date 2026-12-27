// ------------------------------------------------------------
//  YOUR SHOP DETAILS. Change them here and every page updates.
// ------------------------------------------------------------
const SHOP = {
  whatsapp: '',                      // country code + number, digits only, e.g. 9198XXXXXXXX
  phone: '+91 00000 00000',          // sample number, replace it
  address: 'Sample address: Koyambedu Market, Chennai 600107',
  map: 'Koyambedu Market, Chennai',  // what the map shows: full address, or "latitude,longitude"
  hours: 'Every day, 8 am to 9 pm'
};

const waLink = text => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;

document.querySelectorAll('[data-shop]').forEach(el => { el.textContent = SHOP[el.dataset.shop]; });
document.querySelectorAll('[data-tel]').forEach(el => { el.href = 'tel:' + SHOP.phone.replace(/[^+\d]/g, ''); });
document.querySelectorAll('[data-wa]').forEach(el => { el.href = waLink(el.dataset.wa); });
document.querySelectorAll('[data-directions]').forEach(el => {
  el.href = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(SHOP.map);
});
document.querySelectorAll('[data-map]').forEach(el => {
  el.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(SHOP.map) + '&z=16&output=embed';
});
