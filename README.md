# SOLESTYLE — Shoe Store

A multi-page shoe store demo built with Node.js, Express, HTML, CSS and vanilla JavaScript.

## Pages
- `index.html` — Home
- `shop.html` — Shop 60 products in six categories
- `about.html` — About SOLESTYLE
- `services.html` — Delivery, returns and support information
- `contact.html` — Contact form (demo only)

## Run locally
1. Install Node.js.
2. Open this folder in VS Code.
3. In the terminal run `npm install`.
4. Run `npm start`.
5. Open http://localhost:3001

The product list is served by `/api/products`. Cart contents are saved in browser localStorage.
Checkout and contact forms are demos; they do not send real orders or messages. Product images load from Unsplash and need an internet connection.
