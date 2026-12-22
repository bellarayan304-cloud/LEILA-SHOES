const money = value => "$" + Number(value).toFixed(2);
let products = [];
let cart = JSON.parse(localStorage.getItem("solestyle-cart") || "[]");
const $ = selector => document.querySelector(selector);

function saveCart() {
  localStorage.setItem("solestyle-cart", JSON.stringify(cart));
  renderCart();
}
function renderCart() {
  const count = $("#cartCount");
  if (count) count.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = $("#subtotal");
  if (subtotal) subtotal.textContent = money(cart.reduce((sum, item) => sum + item.price * item.qty, 0));
  const items = $("#cartItems");
  if (!items) return;
  items.innerHTML = cart.length ? cart.map(item => `
    <div class="cart-line"><img src="${item.image}" alt="${item.name}">
      <div><h4>${item.name}</h4><p>${money(item.price)} each</p>
      <div class="qty"><button data-qty="-1" data-id="${item.id}">−</button><span>${item.qty}</span><button data-qty="1" data-id="${item.id}">+</button></div></div>
      <button class="remove" data-remove="${item.id}" aria-label="Remove ${item.name}">✕</button>
    </div>`).join("") : '<p class="empty">Your bag is waiting for its first pair.</p>';
}
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const found = cart.find(item => item.id === id);
  if (found) found.qty++;
  else cart.push({...product, qty: 1});
  saveCart();
}
function renderProducts() {
  const grid = $("#productGrid");
  if (!grid) return;
  const params = new URLSearchParams(location.search);
  const requested = params.get("category");
  let active = requested || "All";
  const search = ($("#searchInput")?.value || "").toLowerCase().trim();
  const visible = products.filter(p =>
    (active === "All" || p.category === active) &&
    (p.name.toLowerCase().includes(search) || p.category.toLowerCase().includes(search) || p.description.toLowerCase().includes(search))
  );
  grid.innerHTML = visible.length ? visible.map(p => `
    <article class="product-card">
      <div class="product-image">${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.opacity='.2'"></div>
      <div class="product-info"><div class="product-meta"><h3>${p.name}</h3><span class="price">${money(p.price)}</span></div>
        <p class="product-category">${p.category} · ${p.description}</p>
        <button class="add-btn" data-add="${p.id}">ADD TO BAG +</button></div>
    </article>`).join("") : '<p class="loading">No shoes found. Try another search.</p>';
  const resultCount = $("#resultCount");
  if (resultCount) resultCount.textContent = `Showing ${visible.length} of ${products.length} shoes`;
  document.querySelectorAll("[data-category]").forEach(btn => btn.classList.toggle("active", btn.dataset.category === active));
}
async function loadProducts() {
  const grid = $("#productGrid");
  try {
    const response = await fetch("/api/products");
    if (!response.ok) throw new Error("Product API error");
    products = await response.json();
    renderProducts();
  } catch (error) {
    if (grid) grid.innerHTML = '<p class="loading">Could not load products. Make sure the server is running, then refresh.</p>';
  }
}

const drawer = $("#cartDrawer"), overlay = $("#overlay"), modal = $("#checkoutModal");
function openCart() { drawer?.classList.add("open"); overlay?.classList.add("show"); }
function closeCart() { drawer?.classList.remove("open"); if (!modal?.classList.contains("open")) overlay?.classList.remove("show"); }
function openCheckout() {
  if (!cart.length) return alert("Add a pair to your bag first.");
  modal?.classList.add("open"); overlay?.classList.add("show");
}
function closeCheckout() { modal?.classList.remove("open"); if (!drawer?.classList.contains("open")) overlay?.classList.remove("show"); }

$("#cartToggle")?.addEventListener("click", openCart);
$("#closeCart")?.addEventListener("click", closeCart);
$("#checkoutBtn")?.addEventListener("click", openCheckout);
$("#closeModal")?.addEventListener("click", closeCheckout);
overlay?.addEventListener("click", () => { closeCart(); closeCheckout(); });
$("#cartItems")?.addEventListener("click", event => {
  const qty = event.target.closest("[data-qty]");
  const remove = event.target.closest("[data-remove]");
  if (qty) {
    const item = cart.find(p => p.id === Number(qty.dataset.id));
    if (item) item.qty += Number(qty.dataset.qty);
    cart = cart.filter(p => p.qty > 0);
    saveCart();
  }
  if (remove) { cart = cart.filter(p => p.id !== Number(remove.dataset.remove)); saveCart(); }
});
$("#productGrid")?.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  addToCart(Number(button.dataset.add));
  button.textContent = "ADDED ✓";
  setTimeout(() => { if (button.isConnected) button.textContent = "ADD TO BAG +"; }, 900);
});
$("#filters")?.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  const params = new URLSearchParams(location.search);
  if (button.dataset.category === "All") params.delete("category");
  else params.set("category", button.dataset.category);
  history.replaceState({}, "", location.pathname + (params.toString() ? "?" + params.toString() : ""));
  renderProducts();
});
$("#searchInput")?.addEventListener("input", renderProducts);
$("#menuToggle")?.addEventListener("click", () => $("#mainNav")?.classList.toggle("show"));
$("#placeOrder")?.addEventListener("click", () => {
  const name = $("#customerName").value.trim(), phone = $("#customerPhone").value.trim(), address = $("#customerAddress").value.trim();
  const message = $("#checkoutMessage");
  if (!name || !phone || !address) { message.textContent = "Please fill in all fields."; return; }
  message.textContent = `Thank you, ${name}. This is a demo only; no real order was submitted.`;
});
$("#contactForm")?.addEventListener("submit", event => {
  event.preventDefault();
  $("#contactMessage").textContent = "Thank you! This demo form does not send messages yet.";
  event.target.reset();
});
renderCart();
loadProducts();
