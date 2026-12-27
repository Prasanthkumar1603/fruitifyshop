# Fruitify

Open `index.html` in a browser. To run it from a local address: `python -m http.server`, then visit http://localhost:8000

## Change your shop details first
Everything is in one file: `js/shop-info.js`
- `whatsapp`: orders and messages go to this number (digits only, with country code, e.g. 9198XXXXXXXX)
- `phone`, `address`, `hours`: shown on the Contact page, the Home page and at the bottom of every page
- `map`: the place shown on the map. Use your full address, or "latitude,longitude"

## Fruit and prices
Edit `js/products.js`. Each fruit photo is in `assets/images` with the same name as its `id`, for example `mango.webp`.

## Before you go live
- Replace the sample phone number, address and opening hours.
- Replace the sample reviews on the Home page with real ones.
- The staff and shop photos are computer-generated. Use photos of your own team when you have them.
- The newsletter form and the Account button do not store anything. There is no online payment.
- The map and the font need an internet connection.
