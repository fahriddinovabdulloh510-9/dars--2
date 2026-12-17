const API_URL = "https://dummyjson.com/products";
let allProducts = [];

const homeGrid = document.getElementById("homeProductsGrid");
const allGrid = document.getElementById("allProductsGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");
const productsMeta = document.getElementById("productsMeta");

const productModal = document.getElementById("productModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");

function createProductCard(product, index = 0) {
  const discount = product.discountPercentage
    ? `<span class="product-discount">-${Math.round(product.discountPercentage)}%</span>`
    : "";

  return `
    <article class="product-card" data-aos="fade-up" data-aos-delay="${(index % 4) * 60}">
      <div class="product-img-wrap" onclick="openProductModal(${product.id})">
        ${discount}
        <img src="${product.thumbnail}" alt="${product.title}" loading="lazy" />
      </div>
      <div class="product-body">
        <span class="product-category">${product.category}</span>
        <h3 class="product-title" onclick="openProductModal(${product.id})">${product.title}</h3>
        <div class="product-rating">★ ${product.rating} / 5</div>
        <div class="product-footer">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          <button class="add-btn" onclick='addProductById(${product.id})'>Savatga</button>
        </div>
      </div>
    </article>
  `;
}

window.addProductById = function (id) {
  const product = allProducts.find((p) => p.id === id);
  if (product && typeof window.addToCart === "function") {
    window.addToCart(product);
  }
};

window.openProductModal = function (id) {
  const product = allProducts.find((p) => p.id === id);
  if (!product || !productModal || !modalBody) return;

  modalBody.innerHTML = `
    <div class="modal-grid">
      <div class="modal-img">
        <img src="${product.thumbnail}" alt="${product.title}" />
      </div>
      <div>
        <span class="product-category">${product.category}</span>
        <h2 style="margin:6px 0 10px;">${product.title}</h2>
        <div class="product-rating" style="margin-bottom:10px;">★ ${product.rating} / 5 &nbsp;|&nbsp; Mavjud: ${product.stock} dona</div>
        <p style="color:#4b5563;font-size:0.95rem;margin-bottom:18px;">${product.description}</p>
        <div style="font-size:1.6rem;font-weight:800;margin-bottom:18px;">$${product.price.toFixed(2)}</div>
        <button class="btn btn-primary btn-block" onclick="addProductById(${product.id})">Savatga qo'shish</button>
      </div>
    </div>
  `;
  productModal.classList.add("open");
};

if (closeModalBtn && productModal) {
  closeModalBtn.addEventListener("click", () => productModal.classList.remove("open"));
  productModal.addEventListener("click", (e) => {
    if (e.target === productModal) productModal.classList.remove("open");
  });
}

function populateCategories(products) {
  if (!categoryFilter) return;
  const categories = [...new Set(products.map((p) => p.category))];
  categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
    categoryFilter.appendChild(option);
  });
}

function renderFilteredProducts() {
  if (!allGrid) return;
  const query = (searchInput?.value || "").trim().toLowerCase();
  const category = categoryFilter?.value || "all";
  const sort = sortFilter?.value || "default";

  let filtered = allProducts.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query);
    const matchesCategory = category === "all" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  if (sort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === "rating-desc") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  if (productsMeta) {
    productsMeta.textContent = `${filtered.length} ta mahsulot topildi`;
  }

  if (filtered.length === 0) {
    allGrid.innerHTML = `<div class="state-box"><h3>Mahsulot topilmadi</h3><p>Qidiruv so'zini yoki kategoriyani o'zgartirib ko'ring.</p></div>`;
    return;
  }

  allGrid.innerHTML = filtered.map((p, i) => createProductCard(p, i)).join("");
  if (typeof AOS !== "undefined") AOS.refresh();
}

async function fetchProducts() {
  const targetGrid = homeGrid || allGrid;
  if (!targetGrid) return;

  targetGrid.innerHTML = `<div class="state-box">Mahsulotlar yuklanmoqda...</div>`;

  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("API javob bermadi");
    const data = await res.json();
    allProducts = data.products || [];

    if (homeGrid) {
      const featured = allProducts.slice(0, 8);
      homeGrid.innerHTML = featured.map((p, i) => createProductCard(p, i)).join("");
    }

    if (allGrid) {
      populateCategories(allProducts);
      renderFilteredProducts();
    }

    if (typeof AOS !== "undefined") AOS.refresh();
  } catch (err) {
    targetGrid.innerHTML = `<div class="state-box"><h3>Xatolik yuz berdi</h3><p>Mahsulotlarni yuklab bo'lmadi. Internet aloqasini tekshiring.</p></div>`;
    console.error(err);
  }
}

if (searchInput) searchInput.addEventListener("input", renderFilteredProducts);
if (categoryFilter) categoryFilter.addEventListener("change", renderFilteredProducts);
if (sortFilter) sortFilter.addEventListener("change", renderFilteredProducts);

fetchProducts();
