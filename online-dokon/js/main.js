// AOS animatsiyani ishga tushirish
if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 700,
    once: true,
    offset: 60,
  });
}

// Mobil menyu
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
    });
  });
}

// Back to top tugmasi
const backToTop = document.getElementById("backToTop");
if (backToTop) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Toast xabarnoma
window.showToast = function (message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
};

// Savat (localStorage)
const CART_KEY = "greenshop_cart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
}

window.addToCart = function (product) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      qty: 1,
    });
  }
  saveCart(cart);
  window.showToast(`"${product.title}" savatga qo'shildi`);
};

window.updateCartQty = function (id, delta) {
  let cart = getCart();
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== id);
  }
  saveCart(cart);
};

function renderCart() {
  const cart = getCart();
  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cartCount) cartCount.textContent = totalQty;
  if (cartTotal) cartTotal.textContent = `$${totalPrice.toFixed(2)}`;

  if (!cartItems) return;
  if (cart.length === 0) {
    cartItems.innerHTML = `<p style="text-align:center;color:#6b7280;padding:30px 0;">Savat hozircha bo'sh</p>`;
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.thumbnail}" alt="${item.title}" />
        <div class="cart-item-info">
          <h4>${item.title}</h4>
          <span>$${item.price.toFixed(2)}</span>
        </div>
        <div class="cart-qty">
          <button onclick="updateCartQty(${item.id}, -1)">-</button>
          <strong>${item.qty}</strong>
          <button onclick="updateCartQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

// Cart drawer ochish/yopish
const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const closeCartBtn = document.getElementById("closeCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");

function toggleCart(open) {
  if (!cartDrawer || !cartOverlay) return;
  cartDrawer.classList.toggle("open", open);
  cartOverlay.classList.toggle("open", open);
}

if (cartBtn) cartBtn.addEventListener("click", () => toggleCart(true));
if (closeCartBtn) closeCartBtn.addEventListener("click", () => toggleCart(false));
if (cartOverlay) cartOverlay.addEventListener("click", () => toggleCart(false));

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    const cart = getCart();
    if (cart.length === 0) {
      window.showToast("Avval savatga mahsulot qo'shing!");
      return;
    }
    localStorage.removeItem(CART_KEY);
    renderCart();
    toggleCart(false);
    window.showToast("Buyurtmangiz qabul qilindi! Rahmat.");
  });
}

renderCart();
