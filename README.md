# Thread & Wear — Static clothing store

A simple storefront built with plain HTML, CSS and Vanilla JavaScript. It uses no database or backend server.

## Store files
- `index.html` — customer storefront
- `styles.css`, `app.js` — storefront styling and behaviour
- `products.json` — published product catalogue

## Before using the store
1. Replace the demo products and Unsplash photos in `products.json` with the shop's actual products and product photos.
2. In `app.js`, replace the demo WhatsApp number `919876543210` with the shop owner's number in international format (country code + number, digits only).
3. Enable GitHub Pages in repository Settings → Pages → Deploy from a branch → `main` → `/(root)` → Save.

## Product updates
The companion local admin tool is kept separately from this public website. The owner can use it on a computer to manage products and export an updated `products.json`, then upload that file to this repository and commit the change. Do not publish a public admin page.

## Notes
- This is a demo catalogue. Confirm product names, prices, sizes, colours and availability with the shop owner.
- Customers build a bag and send the order details to WhatsApp. They must press Send in WhatsApp.
- No online payments, delivery integration, stock synchronization or customer accounts are included.
- GitHub Pages may take a few minutes to publish after being enabled or after a commit.
