/**
 * HOME FEXA - Storefront JavaScript
 * ---------------------------------
 * Handles: WhatsApp links, mobile nav, search, category filter,
 * sorting, product rendering, cart, wishlist, quick view modal,
 * newsletter validation, smooth scroll, and UI helpers.
 *
 * NOTE: To change the WhatsApp number, edit ONLY the whatsappNumber variable below.
 */

/* ==========================================================
   WHATSAPP CONFIG (صرف یہی نمبر تبدیل کریں / Edit this only)
   ========================================================== */
const whatsappNumber = "92XXXXXXXXXX"; // Placeholder: Pakistan number without +, spaces, or dashes (e.g. 923001234567)
const whatsappMessage = "Hi HOME FEXA, I’d like to know more about your home accessories.";

function getWhatsAppLink() {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
}

/* ==========================================================
   PRODUCT DATA
   ========================================================== */
const PRODUCTS = [
  {
    id: "p1",
    name: "Ceramic Ribbed Vase",
    category: "decorative",
    categoryLabel: "Decorative Items",
    price: 3200,
    oldPrice: 3800,
    onSale: true,
    isNew: false,
    createdAt: "2025-12-10",
    image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80",
    alt: "Beige ribbed ceramic vase styled on a wooden surface",
    description: "A beautifully textured ceramic vase that adds a calm, earthy touch to shelves, consoles, and coffee tables. Perfect for dried florals or as a standalone statement piece."
  },
  {
    id: "p2",
    name: "Linen Cushion Cover Set (2pc)",
    category: "living-room",
    categoryLabel: "Living Room Accessories",
    price: 2450,
    oldPrice: null,
    onSale: false,
    isNew: true,
    createdAt: "2026-03-15",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80",
    alt: "Soft neutral linen cushion covers arranged on a sofa",
    description: "Soft, breathable linen cushion covers in a warm neutral tone. This 2-piece set brings effortless comfort and a relaxed, premium look to your living space."
  },
  {
    id: "p3",
    name: "Woven Storage Basket",
    category: "organization",
    categoryLabel: "Home Organization",
    price: 2900,
    oldPrice: 3400,
    onSale: true,
    isNew: false,
    createdAt: "2026-01-05",
    image: "https://images.unsplash.com/photo-1631125915902-d8abe9225ff2?auto=format&fit=crop&w=800&q=80",
    alt: "Woven baskets neatly placed on a shelf for home organization",
    description: "A handwoven-style storage basket that keeps everyday essentials tidy while adding natural texture to your home. Ideal for blankets, toys, or bathroom storage."
  },
  {
    id: "p4",
    name: "Matte Black Table Lamp",
    category: "lighting",
    categoryLabel: "Lighting",
    price: 6500,
    oldPrice: null,
    onSale: false,
    isNew: true,
    createdAt: "2026-03-20",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    alt: "Modern matte black table lamp casting a warm glow",
    description: "A sleek matte black table lamp that creates a warm, inviting ambiance. Its minimalist silhouette complements modern, classic, and contemporary interiors."
  },
  {
    id: "p5",
    name: "Wooden Wall Art Panel",
    category: "wall-decor",
    categoryLabel: "Wall Décor",
    price: 5200,
    oldPrice: null,
    onSale: false,
    isNew: false,
    createdAt: "2025-11-22",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80",
    alt: "Framed wall art arranged in a bright modern interior",
    description: "A tasteful wall art piece that brings character and warmth to any room. Designed to elevate blank walls with a refined, gallery-inspired feel."
  },
  {
    id: "p6",
    name: "Marble Kitchen Canister Set",
    category: "kitchen",
    categoryLabel: "Kitchen Accessories",
    price: 4800,
    oldPrice: 5500,
    onSale: true,
    isNew: true,
    createdAt: "2026-03-10",
    image: "https://images.pexels.com/photos/4239013/pexels-photo-4239013.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop",
    alt: "Stylish kitchen canisters arranged on a clean countertop",
    description: "Elegant countertop canisters for storing tea, sugar, coffee, or pantry essentials. A practical and beautiful addition to a well-styled kitchen."
  },
  {
    id: "p7",
    name: "Cotton Bath Towel Set",
    category: "bathroom",
    categoryLabel: "Bathroom Accessories",
    price: 3600,
    oldPrice: null,
    onSale: false,
    isNew: false,
    createdAt: "2026-02-01",
    image: "https://images.unsplash.com/photo-1600369672770-985fd30004eb?auto=format&fit=crop&w=800&q=80",
    alt: "Soft folded cotton bath towels in a clean bathroom setting",
    description: "Plush, absorbent cotton towels that bring spa-like comfort to your daily routine. Soft on skin and beautifully finished for a fresh bathroom look."
  },
  {
    id: "p8",
    name: "Scented Candle & Tray Set",
    category: "decorative",
    categoryLabel: "Decorative Items",
    price: 2750,
    oldPrice: 3200,
    onSale: true,
    isNew: true,
    createdAt: "2026-03-25",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80",
    alt: "Scented candles styled on a decorative tray",
    description: "A soothing scented candle set paired with a decorative tray. Creates a cozy atmosphere and makes a lovely accent for bedrooms, lounges, or bathrooms."
  },
  {
    id: "p9",
    name: "Amber Glass Decorative Vase",
    category: "living-room",
    categoryLabel: "Living Room Accessories",
    price: 3400,
    oldPrice: null,
    onSale: false,
    isNew: true,
    createdAt: "2026-03-28",
    image: "https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=800&q=80",
    alt: "Amber and ceramic decorative vases on a shelf",
    description: "A warm-toned decorative vase that adds depth and elegance to your living room. Style it with dried stems or let its shape speak for itself."
  },
  {
    id: "p10",
    name: "Quilted Bed Throw Blanket",
    category: "bedroom",
    categoryLabel: "Bedroom Décor",
    price: 4200,
    oldPrice: 4900,
    onSale: true,
    isNew: false,
    createdAt: "2026-01-18",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
    alt: "Soft quilted throw blanket layered on a bed",
    description: "A cozy quilted throw that layers beautifully on your bed or sofa. Adds warmth, texture, and an inviting finishing touch to your bedroom."
  }
];

/* ==========================================================
   STATE & STORAGE
   ========================================================== */
const STORAGE_KEYS = {
  cart: "homefexa_cart",
  wishlist: "homefexa_wishlist"
};

let cart = loadFromStorage(STORAGE_KEYS.cart, []);
let wishlist = loadFromStorage(STORAGE_KEYS.wishlist, []);
let activeCategory = "all";
let activeSearch = "";
let activeSort = "featured";
let activeQuickViewProductId = null;

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // Storage may be unavailable; app still works in-memory.
  }
}

/* ==========================================================
   UTILITIES
   ========================================================== */
function formatPKR(amount) {
  const num = Number(amount) || 0;
  return "Rs. " + num.toLocaleString("en-PK");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function getCartSubtotal() {
  return cart.reduce((sum, item) => {
    const product = getProductById(item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function isInWishlist(id) {
  return wishlist.includes(id);
}

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/* ==========================================================
   WHATSAPP LINK WIRING
   ========================================================== */
function initWhatsAppLinks() {
  const link = getWhatsAppLink();
  const whatsappAnchors = document.querySelectorAll(".whatsapp-link");
  whatsappAnchors.forEach((a) => {
    a.setAttribute("href", link);
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener noreferrer");
  });
}/* ==========================================================
   HEADER / NAV
   ========================================================== */
function initHeader() {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  function setHeaderState() {
    if (!header) return;
    if (window.scrollY > 10) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  function closeMobileNav() {
    if (!menuToggle || !mainNav) return;
    menuToggle.classList.remove("active");
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }

  function openMobileNav() {
    if (!menuToggle || !mainNav) return;
    menuToggle.classList.add("active");
    mainNav.classList.add("open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.contains("open");
      if (isOpen) closeMobileNav();
      else openMobileNav();
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileNav();
    });
  });

  // Close menu when clicking outside header
  document.addEventListener("click", (e) => {
    if (!mainNav || !menuToggle) return;
    const headerEl = document.getElementById("site-header");
    if (!mainNav.classList.contains("open")) return;
    if (headerEl && !headerEl.contains(e.target)) {
      closeMobileNav();
    }
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMobileNav();
      closeSearchBar();
      closeAllDrawers();
      closeModal();
    }
  });

  // Reset nav on resize to desktop
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth > 860) {
        closeMobileNav();
      }
    }, 100);
  });

  window.addEventListener("scroll", setHeaderState, { passive: true });
  setHeaderState();
}

/* ==========================================================
   SEARCH (header + shop)
   ========================================================== */
function initSearch() {
  const searchToggle = document.getElementById("search-toggle");
  const searchBar = document.getElementById("search-bar");
  const searchClose = document.getElementById("search-close");
  const globalSearch = document.getElementById("global-search");
  const shopSearch = document.getElementById("shop-search");

  if (searchToggle && searchBar) {
    searchToggle.addEventListener("click", () => {
      const isOpen = searchBar.classList.contains("open");
      if (isOpen) {
        closeSearchBar();
      } else {
        openSearchBar();
      }
    });
  }

  if (searchClose) {
    searchClose.addEventListener("click", closeSearchBar);
  }

  if (globalSearch) {
    globalSearch.addEventListener("input", (e) => {
      const value = e.target.value;
      setSearchValue(value, "global");
    });

    globalSearch.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        scrollToShop();
      }
    });
  }

  if (shopSearch) {
    shopSearch.addEventListener("input", (e) => {
      const value = e.target.value;
      setSearchValue(value, "shop");
    });
  }
}

function openSearchBar() {
  const searchBar = document.getElementById("search-bar");
  const searchToggle = document.getElementById("search-toggle");
  const globalSearch = document.getElementById("global-search");
  if (!searchBar) return;
  searchBar.classList.add("open");
  searchBar.setAttribute("aria-hidden", "false");
  if (searchToggle) searchToggle.setAttribute("aria-expanded", "true");
  if (globalSearch) {
    // sync value from shop search
    const shopSearch = document.getElementById("shop-search");
    if (shopSearch && shopSearch.value) globalSearch.value = shopSearch.value;
    setTimeout(() => globalSearch.focus(), 50);
  }
}

function closeSearchBar() {
  const searchBar = document.getElementById("search-bar");
  const searchToggle = document.getElementById("search-toggle");
  if (!searchBar) return;
  searchBar.classList.remove("open");
  searchBar.setAttribute("aria-hidden", "true");
  if (searchToggle) searchToggle.setAttribute("aria-expanded", "false");
}

function setSearchValue(value, source) {
  activeSearch = value.trim().toLowerCase();

  const globalSearch = document.getElementById("global-search");
  const shopSearch = document.getElementById("shop-search");

  if (source !== "global" && globalSearch && globalSearch.value !== value) {
    globalSearch.value = value;
  }
  if (source !== "shop" && shopSearch && shopSearch.value !== value) {
    shopSearch.value = value;
  }

  renderProducts();
}

/* ==========================================================
   CATEGORY FILTER & SORT
   ========================================================== */
function initFilters() {
  const pills = document.querySelectorAll(".filter-pill");
  const sortSelect = document.getElementById("sort-select");
  const clearBtn = document.getElementById("clear-filters");
  const categoryCards = document.querySelectorAll(".category-card[data-filter-category]");
  const promoShopBtn = document.getElementById("promo-shop-btn");
  const viewAllNew = document.getElementById("view-all-new");

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const category = pill.getAttribute("data-category") || "all";
      setActiveCategory(category);
      scrollToShop();
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      activeSort = e.target.value;
      renderProducts();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      resetFilters();
    });
  }

  // Category cards filter products
  categoryCards.forEach((card) => {
    card.addEventListener("click", () => {
      const cat = card.getAttribute("data-filter-category");
      if (cat) {
        setActiveCategory(cat);
        scrollToShop();
      }
    });
  });

  // Promo button: show all and scroll to shop
  if (promoShopBtn) {
    promoShopBtn.addEventListener("click", () => {
      // Let the anchor work, but also reset to all for a nice browse
      setActiveCategory("all");
    });
  }

  if (viewAllNew) {
    viewAllNew.addEventListener("click", () => {
      setActiveCategory("all");
      setSearchValue("", "all");
    });
  }
}

function setActiveCategory(category) {
  activeCategory = category;

  // Update pills
  const pills = document.querySelectorAll(".filter-pill");
  pills.forEach((pill) => {
    const pillCat = pill.getAttribute("data-category");
    pill.classList.toggle("active", pillCat === category);
  });

  renderProducts();
}

function resetFilters() {
  activeCategory = "all";
  activeSort = "featured";
  setSearchValue("", "all");

  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) sortSelect.value = "featured";

  setActiveCategory("all");
}

function getFilteredProducts() {
  let list = [...PRODUCTS];

  // Category filter
  if (activeCategory !== "all") {
    list = list.filter((p) => p.category === activeCategory);
  }

  // Search filter
  if (activeSearch) {
    const q = activeSearch;
    list = list.filter((p) => {
      const haystack = `${p.name} ${p.categoryLabel} ${p.category} ${p.description}`.toLowerCase();
      return haystack.includes(q);
    });
  }

  // Sort
  switch (activeSort) {
    case "price-low":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      list.sort((a, b) => b.price - a.price);
      break;
    case "newest":
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      break;
    case "name":
      list.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "featured":
    default:
      // Featured: sale/new first, then by newest
      list.sort((a, b) => {
        const scoreA = (a.onSale ? 2 : 0) + (a.isNew ? 1 : 0);
        const scoreB = (b.onSale ? 2 : 0) + (b.isNew ? 1 : 0);
        if (scoreB !== scoreA) return scoreB - scoreA;
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
      break;
  }

  return list;
}
/* ==========================================================
   PRODUCT RENDERING
   ========================================================== */
function renderProducts() {
  const grid = document.getElementById("products-grid");
  const noResults = document.getElementById("no-results");
  const resultsCount = document.getElementById("results-count");
  if (!grid) return;

  const products = getFilteredProducts();

  if (resultsCount) {
    const label = products.length === 1 ? "product" : "products";
    let context = "";
    if (activeCategory !== "all") {
      const catLabel = getCategoryLabel(activeCategory);
      context += ` in "${catLabel}"`;
    }
    if (activeSearch) {
      context += ` for "${activeSearch}"`;
    }
    resultsCount.textContent = `Showing ${products.length} ${label}${context}`;
  }

  if (products.length === 0) {
    grid.innerHTML = "";
    if (noResults) noResults.hidden = false;
    return;
  }

  if (noResults) noResults.hidden = true;

  grid.innerHTML = products.map((product) => buildProductCard(product)).join("");
}

function renderNewArrivals() {
  const grid = document.getElementById("new-arrivals-grid");
  if (!grid) return;

  const newItems = PRODUCTS
    .filter((p) => p.isNew)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  // Fallback: if fewer than 4 marked new, fill with newest
  let list = newItems;
  if (list.length < 4) {
    const ids = new Set(list.map((p) => p.id));
    const extras = [...PRODUCTS]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .filter((p) => !ids.has(p.id));
    list = list.concat(extras).slice(0, 4);
  }

  grid.innerHTML = list.map((product) => buildProductCard(product)).join("");
}

function buildProductCard(product) {
  const wished = isInWishlist(product.id);
  const badgeHtml = getBadgeHtml(product);
  const oldPriceHtml = product.oldPrice
    ? `<span class="product-old-price">${formatPKR(product.oldPrice)}</span>`
    : "";

  const safeName = escapeHtml(product.name);
  const safeAlt = escapeHtml(product.alt);
  const safeCategory = escapeHtml(product.categoryLabel);

  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-media">
        <a href="#product-${product.id}" class="product-img-link" data-quick-view="${product.id}" aria-label="Quick view ${safeName}">
          <img src="${product.image}" alt="${safeAlt}" class="product-img" loading="lazy">
        </a>
        ${badgeHtml}
        <button
          class="wishlist-btn ${wished ? "active" : ""}"
          data-wishlist-toggle="${product.id}"
          aria-label="${wished ? "Remove from wishlist" : "Add to wishlist"}"
          aria-pressed="${wished ? "true" : "false"}"
          title="${wished ? "Remove from wishlist" : "Add to wishlist"}"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        <div class="product-actions">
          <button class="btn-add-cart" data-add-to-cart="${product.id}">
            Add to Cart
          </button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-category">${safeCategory}</span>
        <h3 class="product-name">
          <button type="button" class="product-name-btn" data-quick-view="${product.id}">${safeName}</button>
        </h3>
        <div class="product-price-row">
          <span class="product-price">${formatPKR(product.price)}</span>
          ${oldPriceHtml}
        </div>
      </div>
    </article>
  `;
}

function getBadgeHtml(product) {
  if (product.onSale) {
    return `<span class="product-badge badge-sale">Sale</span>`;
  }
  if (product.isNew) {
    return `<span class="product-badge badge-new">New</span>`;
  }
  return "";
}

function getCategoryLabel(category) {
  const map = {
    "all": "All Products",
    "living-room": "Living Room Accessories",
    "bedroom": "Bedroom Décor",
    "kitchen": "Kitchen Accessories",
    "wall-decor": "Wall Décor",
    "lighting": "Lighting",
    "organization": "Home Organization",
    "bathroom": "Bathroom Accessories",
    "decorative": "Decorative Items"
  };
  return map[category] || category;
}

/* ==========================================================
   CART
   ========================================================== */
function initCart() {
  const cartToggle = document.getElementById("cart-toggle");
  const cartClose = document.getElementById("cart-close");
  const continueShopping = document.getElementById("continue-shopping");
  const checkoutBtn = document.getElementById("checkout-btn");

  if (cartToggle) {
    cartToggle.addEventListener("click", () => openDrawer("cart-drawer"));
  }
  if (cartClose) {
    cartClose.addEventListener("click", () => closeDrawer("cart-drawer"));
  }
  if (continueShopping) {
    continueShopping.addEventListener("click", () => closeDrawer("cart-drawer"));
  }
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", handleCheckout);
  }

  renderCart();
  updateCartBadge();
}

function addToCart(productId, qty = 1) {
  const product = getProductById(productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty: qty });
  }

  saveToStorage(STORAGE_KEYS.cart, cart);
  renderCart();
  updateCartBadge();
  showToast(`${product.name} added to your cart.`, "success");
}

function updateCartQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
    const product = getProductById(productId);
    if (product) showToast(`${product.name} removed from cart.`, "info");
  }

  saveToStorage(STORAGE_KEYS.cart, cart);
  renderCart();
  updateCartBadge();
}

function removeFromCart(productId) {
  const product = getProductById(productId);
  cart = cart.filter((i) => i.id !== productId);
  saveToStorage(STORAGE_KEYS.cart, cart);
  renderCart();
  updateCartBadge();
  if (product) showToast(`${product.name} removed from cart.`, "info");
}

function renderCart() {
  const container = document.getElementById("cart-items");
  const subtotalEl = document.getElementById("cart-subtotal");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon" aria-hidden="true">
          <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M6 8V6a6 6 0 1 1 12 0v2"></path><path d="M3 8h18l-1 13H4L3 8z"></path></svg>
        </div>
        <h3>Your cart is empty</h3>
        <p>Discover beautiful pieces to make your home feel special.</p>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = formatPKR(0);
    return;
  }

  container.innerHTML = cart.map((item) => {
    const product = getProductById(item.id);
    if (!product) return "";
    const safeName = escapeHtml(product.name);
    const safeAlt = escapeHtml(product.alt);
    const lineTotal = product.price * item.qty;

    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${safeAlt}" class="cart-item-img" loading="lazy">
        <div class="cart-item-info">
          <h4 class="cart-item-name">${safeName}</h4>
          <p class="cart-item-meta">${escapeHtml(product.categoryLabel)}</p>
          <p class="cart-item-price">${formatPKR(lineTotal)}</p>
          <div class="cart-item-controls">
            <div class="qty-control" aria-label="Quantity controls for ${safeName}">
              <button class="qty-btn" data-cart-decrease="${product.id}" aria-label="Decrease quantity of ${safeName}">−</button>
              <span class="qty-value" aria-label="Quantity">${item.qty}</span>
              <button class="qty-btn" data-cart-increase="${product.id}" aria-label="Increase quantity of ${safeName}">+</button>
            </div>
            <button class="cart-remove" data-cart-remove="${product.id}" aria-label="Remove ${safeName} from cart">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  if (subtotalEl) subtotalEl.textContent = formatPKR(getCartSubtotal());
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  const count = getCartCount();
  badge.textContent = String(count);
  badge.classList.toggle("has-items", count > 0);
  badge.setAttribute("data-empty", count === 0 ? "true" : "false");
}

function handleCheckout() {
  if (cart.length === 0) {
    showToast("Your cart is empty. Add a product to continue.", "info");
    return;
  }
  showToast("Checkout is coming soon. This is a demo storefront.", "info");
}
/* ==========================================================
   WISHLIST
   ========================================================== */
function initWishlist() {
  const wishlistToggle = document.getElementById("wishlist-toggle");
  const wishlistClose = document.getElementById("wishlist-close");
  const wishlistContinue = document.getElementById("wishlist-continue");

  if (wishlistToggle) {
    wishlistToggle.addEventListener("click", () => openDrawer("wishlist-drawer"));
  }
  if (wishlistClose) {
    wishlistClose.addEventListener("click", () => closeDrawer("wishlist-drawer"));
  }
  if (wishlistContinue) {
    wishlistContinue.addEventListener("click", () => closeDrawer("wishlist-drawer"));
  }

  renderWishlist();
  updateWishlistBadge();
}

function toggleWishlist(productId) {
  const product = getProductById(productId);
  if (!product) return;

  if (isInWishlist(productId)) {
    wishlist = wishlist.filter((id) => id !== productId);
    showToast(`${product.name} removed from wishlist.`, "info");
  } else {
    wishlist.push(productId);
    showToast(`${product.name} saved to wishlist.`, "success");
  }

  saveToStorage(STORAGE_KEYS.wishlist, wishlist);
  updateWishlistBadge();
  renderWishlist();
  syncWishlistButtons(productId);
  syncModalWishlistButton(productId);
}

function removeFromWishlist(productId) {
  if (!isInWishlist(productId)) return;
  const product = getProductById(productId);
  wishlist = wishlist.filter((id) => id !== productId);
  saveToStorage(STORAGE_KEYS.wishlist, wishlist);
  updateWishlistBadge();
  renderWishlist();
  syncWishlistButtons(productId);
  syncModalWishlistButton(productId);
  if (product) showToast(`${product.name} removed from wishlist.`, "info");
}

function renderWishlist() {
  const container = document.getElementById("wishlist-items");
  if (!container) return;

  const items = wishlist.map((id) => getProductById(id)).filter(Boolean);

  if (items.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon" aria-hidden="true">
          <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        </div>
        <h3>Your wishlist is empty</h3>
        <p>Save your favorite home pieces and find them here anytime.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = items.map((product) => {
    const safeName = escapeHtml(product.name);
    const safeAlt = escapeHtml(product.alt);
    return `
      <div class="wishlist-item">
        <img src="${product.image}" alt="${safeAlt}" class="wishlist-item-img" loading="lazy">
        <div class="wishlist-item-info">
          <h4 class="wishlist-item-name">${safeName}</h4>
          <p class="wishlist-item-price">${formatPKR(product.price)}</p>
          <div class="wishlist-item-actions">
            <button class="btn-small-text" data-move-to-cart="${product.id}">Add to Cart</button>
            <button class="btn-small-text btn-small-muted" data-wishlist-remove="${product.id}">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function updateWishlistBadge() {
  const badge = document.getElementById("wishlist-count");
  if (!badge) return;
  const count = wishlist.length;
  badge.textContent = String(count);
  badge.classList.toggle("has-items", count > 0);
  badge.setAttribute("data-empty", count === 0 ? "true" : "false");
}

function syncWishlistButtons(productId) {
  const wished = isInWishlist(productId);
  const buttons = document.querySelectorAll(`[data-wishlist-toggle="${productId}"]`);
  buttons.forEach((btn) => {
    btn.classList.toggle("active", wished);
    btn.setAttribute("aria-pressed", wished ? "true" : "false");
    btn.setAttribute("aria-label", wished ? "Remove from wishlist" : "Add to wishlist");
    btn.setAttribute("title", wished ? "Remove from wishlist" : "Add to wishlist");
  });
}

function syncModalWishlistButton(productId) {
  const btn = document.getElementById("modal-add-wish");
  if (!btn) return;
  const current = btn.getAttribute("data-product-id");
  if (current !== productId) return;
  const wished = isInWishlist(productId);
  btn.classList.toggle("active", wished);
  btn.setAttribute("aria-pressed", wished ? "true" : "false");
  const label = btn.querySelector("span");
  if (label) label.textContent = wished ? "Wishlisted" : "Wishlist";
}
/* ==========================================================
   DRAWERS (shared)
   ========================================================== */
function openDrawer(drawerId) {
  const drawer = document.getElementById(drawerId);
  const overlay = document.getElementById("drawer-overlay");
  if (!drawer) return;

  // Close other drawer first
  document.querySelectorAll(".drawer.open").forEach((d) => {
    if (d.id !== drawerId) {
      d.classList.remove("open");
      d.setAttribute("aria-hidden", "true");
    }
  });

  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  if (overlay) {
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
  }
  document.body.classList.add("drawer-open");

  // Update toggle aria
  if (drawerId === "cart-drawer") {
    const t = document.getElementById("cart-toggle");
    if (t) t.setAttribute("aria-expanded", "true");
  }
  if (drawerId === "wishlist-drawer") {
    const t = document.getElementById("wishlist-toggle");
    if (t) t.setAttribute("aria-expanded", "true");
  }
}

function closeDrawer(drawerId) {
  const drawer = document.getElementById(drawerId);
  if (!drawer) return;
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");

  if (drawerId === "cart-drawer") {
    const t = document.getElementById("cart-toggle");
    if (t) t.setAttribute("aria-expanded", "false");
  }
  if (drawerId === "wishlist-drawer") {
    const t = document.getElementById("wishlist-toggle");
    if (t) t.setAttribute("aria-expanded", "false");
  }

  syncOverlayState();
}

function closeAllDrawers() {
  document.querySelectorAll(".drawer.open").forEach((d) => {
    d.classList.remove("open");
    d.setAttribute("aria-hidden", "true");
  });
  const cartToggle = document.getElementById("cart-toggle");
  const wishToggle = document.getElementById("wishlist-toggle");
  if (cartToggle) cartToggle.setAttribute("aria-expanded", "false");
  if (wishToggle) wishToggle.setAttribute("aria-expanded", "false");
  syncOverlayState();
}

function syncOverlayState() {
  const overlay = document.getElementById("drawer-overlay");
  const anyOpen = document.querySelector(".drawer.open");
  if (overlay) {
    overlay.classList.toggle("open", !!anyOpen);
    overlay.setAttribute("aria-hidden", anyOpen ? "false" : "true");
  }
  document.body.classList.toggle("drawer-open", !!anyOpen);
}

function initDrawerOverlay() {
  const overlay = document.getElementById("drawer-overlay");
  if (overlay) {
    overlay.addEventListener("click", closeAllDrawers);
  }
}

/* ==========================================================
   QUICK VIEW MODAL
   ========================================================== */
function initModal() {
  const overlay = document.getElementById("modal-overlay");
  const closeBtn = document.getElementById("modal-close");
  const addCartBtn = document.getElementById("modal-add-cart");
  const addWishBtn = document.getElementById("modal-add-wish");

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  if (overlay) {
    overlay.addEventListener("click", (e) => {
      // Close when clicking the backdrop (outside the modal box)
      if (e.target === overlay) closeModal();
    });
  }

  if (addCartBtn) {
    addCartBtn.addEventListener("click", () => {
      const id = addCartBtn.getAttribute("data-product-id");
      if (id) {
        addToCart(id, 1);
      }
    });
  }

  if (addWishBtn) {
    addWishBtn.addEventListener("click", () => {
      const id = addWishBtn.getAttribute("data-product-id");
      if (id) toggleWishlist(id);
    });
  }
}

function openQuickView(productId) {
  const product = getProductById(productId);
  if (!product) return;

  activeQuickViewProductId = productId;

  const overlay = document.getElementById("modal-overlay");
  const img = document.getElementById("modal-image");
  const category = document.getElementById("modal-category");
  const title = document.getElementById("modal-title");
  const price = document.getElementById("modal-price");
  const oldPrice = document.getElementById("modal-old-price");
  const desc = document.getElementById("modal-description");
  const metaCat = document.getElementById("modal-meta-category");
  const addCartBtn = document.getElementById("modal-add-cart");
  const addWishBtn = document.getElementById("modal-add-wish");

  if (img) {
    img.src = product.image;
    img.alt = product.alt;
  }
  if (category) category.textContent = product.categoryLabel;
  if (title) title.textContent = product.name;
  if (price) price.textContent = formatPKR(product.price);
  if (oldPrice) {
    oldPrice.textContent = product.oldPrice ? formatPKR(product.oldPrice) : "";
    oldPrice.style.display = product.oldPrice ? "inline" : "none";
  }
  if (desc) desc.textContent = product.description;
  if (metaCat) metaCat.textContent = product.categoryLabel;
  if (addCartBtn) addCartBtn.setAttribute("data-product-id", product.id);
  if (addWishBtn) {
    addWishBtn.setAttribute("data-product-id", product.id);
    const wished = isInWishlist(product.id);
    addWishBtn.classList.toggle("active", wished);
    addWishBtn.setAttribute("aria-pressed", wished ? "true" : "false");
    const label = addWishBtn.querySelector("span");
    if (label) label.textContent = wished ? "Wishlisted" : "Wishlist";
  }

  if (overlay) {
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
  }
  document.body.classList.add("modal-open");
}

function closeModal() {
  const overlay = document.getElementById("modal-overlay");
  if (overlay) {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
  }
  document.body.classList.remove("modal-open");
  activeQuickViewProductId = null;
}
/* ==========================================================
   EVENT DELEGATION (products, cart, wishlist)
   ========================================================== */
function initEventDelegation() {
  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    // Add to cart
    const addBtn = target.closest("[data-add-to-cart]");
    if (addBtn) {
      e.preventDefault();
      const id = addBtn.getAttribute("data-add-to-cart");
      if (id) {
        addToCart(id, 1);
        animateAddToCartButton(addBtn);
      }
      return;
    }

    // Wishlist toggle (product card)
    const wishBtn = target.closest("[data-wishlist-toggle]");
    if (wishBtn) {
      e.preventDefault();
      const id = wishBtn.getAttribute("data-wishlist-toggle");
      if (id) toggleWishlist(id);
      return;
    }

    // Quick view
    const quickView = target.closest("[data-quick-view]");
    if (quickView) {
      e.preventDefault();
      const id = quickView.getAttribute("data-quick-view");
      if (id) openQuickView(id);
      return;
    }

    // Cart quantity increase
    const inc = target.closest("[data-cart-increase]");
    if (inc) {
      e.preventDefault();
      const id = inc.getAttribute("data-cart-increase");
      if (id) updateCartQty(id, 1);
      return;
    }

    // Cart quantity decrease
    const dec = target.closest("[data-cart-decrease]");
    if (dec) {
      e.preventDefault();
      const id = dec.getAttribute("data-cart-decrease");
      if (id) updateCartQty(id, -1);
      return;
    }

    // Cart remove
    const remove = target.closest("[data-cart-remove]");
    if (remove) {
      e.preventDefault();
      const id = remove.getAttribute("data-cart-remove");
      if (id) removeFromCart(id);
      return;
    }

    // Wishlist remove (from drawer)
    const wishRemove = target.closest("[data-wishlist-remove]");
    if (wishRemove) {
      e.preventDefault();
      const id = wishRemove.getAttribute("data-wishlist-remove");
      if (id) removeFromWishlist(id);
      return;
    }

    // Move wishlist item to cart
    const moveToCart = target.closest("[data-move-to-cart]");
    if (moveToCart) {
      e.preventDefault();
      const id = moveToCart.getAttribute("data-move-to-cart");
      if (id) {
        addToCart(id, 1);
        removeFromWishlist(id);
        openDrawer("cart-drawer");
      }
      return;
    }
  });
}

function animateAddToCartButton(btn) {
  if (!(btn instanceof HTMLElement)) return;
  const original = btn.textContent;
  btn.textContent = "Added!";
  btn.classList.add("added");
  setTimeout(() => {
    btn.textContent = original || "Add to Cart";
    btn.classList.remove("added");
  }, 900);
}

/* ==========================================================
   NEWSLETTER FORM
   ========================================================== */
function initNewsletter() {
  const form = document.getElementById("newsletter-form");
  const emailInput = document.getElementById("newsletter-email");
  const message = document.getElementById("newsletter-message");

  if (!form || !emailInput || !message) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    emailInput.classList.remove("error");
    message.className = "form-message";
    message.textContent = "";

    if (!email) {
      emailInput.classList.add("error");
      message.classList.add("error");
      message.textContent = "Please enter your email address.";
      emailInput.focus();
      return;
    }

    if (!emailPattern.test(email)) {
      emailInput.classList.add("error");
      message.classList.add("error");
      message.textContent = "Please enter a valid email address (e.g. you@example.com).";
      emailInput.focus();
      return;
    }

    // Frontend-only demo: show success and reset
    message.classList.add("success");
    message.textContent = "Thank you for subscribing! You’ll hear from HOME FEXA soon.";
    form.reset();
    showToast("You have been subscribed successfully.", "success");
  });

  // Clear error on input
  emailInput.addEventListener("input", () => {
    emailInput.classList.remove("error");
    const message = document.getElementById("newsletter-message");
    if (message && message.classList.contains("error")) {
      message.textContent = "";
      message.className = "form-message";
    }
  });
}
/* ==========================================================
   SMOOTH SCROLL / ANCHOR OFFSET
   ========================================================== */
function initSmoothScroll() {
  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const anchor = target.closest('a[href^="#"]');
    if (!anchor) return;

    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;

    const targetEl = document.querySelector(href);
    if (!targetEl) return;

    e.preventDefault();

    const header = document.getElementById("site-header");
    const headerHeight = header ? header.offsetHeight : 0;
    const top = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: Math.max(top, 0),
      behavior: prefersReduced ? "auto" : "smooth"
    });

    // Update hash without jump
    history.pushState(null, "", href);
  });
}

function scrollToShop() {
  const shop = document.getElementById("shop");
  if (!shop) return;
  const header = document.getElementById("site-header");
  const headerHeight = header ? header.offsetHeight : 0;
  const top = shop.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: Math.max(top, 0),
    behavior: prefersReduced ? "auto" : "smooth"
  });
}

/* ==========================================================
   BACK TO TOP
   ========================================================== */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  function toggle() {
    if (window.scrollY > 600) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  }

  window.addEventListener("scroll", toggle, { passive: true });
  toggle();

  btn.addEventListener("click", () => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  });
}

/* ==========================================================
   ACTIVE NAV LINK ON SCROLL
   ========================================================== */
function initActiveNav() {
  const links = Array.from(document.querySelectorAll(".nav-link"));
  const path = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const sections = ["home", "shop", "categories", "about", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const isHomePage = (path === '' || path === 'index.html');

  function setActiveByPage() {
    links.forEach((link) => {
      const href = (link.getAttribute('href') || '');
      const hrefLower = href.toLowerCase();
      const linkPage = hrefLower.split('#')[0];
      const hash = hrefLower.includes('#') ? hrefLower.split('#')[1] : '';
      let active = false;
      if (isHomePage) {
        // On home page, highlight Home
        active = (linkPage === 'index.html' && !hash);
      } else {
        active = (linkPage === path);
      }
      // Special case: categories link points to shop page section
      if (!isHomePage && path === 'shop.html' && hash === 'categories') {
        // keep Shop active, not categories (categories is a sub-link)
        active = false;
      }
      link.classList.toggle('active', active);
    });

    // On home page, also support scroll-based highlighting for in-page sections
    if (isHomePage && sections.length > 0) {
      updateByScroll();
      window.addEventListener('scroll', updateByScroll, { passive: true });
    }
  }

  function updateByScroll() {
    const header = document.getElementById("site-header");
    const offset = (header ? header.offsetHeight : 0) + 140;
    let currentId = "home";
    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > offset) {
        currentId = section.id;
      }
    });
    links.forEach((link) => {
      const href = (link.getAttribute('href') || '').toLowerCase();
      const linkPage = href.split('#')[0];
      const hash = href.includes('#') ? href.split('#')[1] : '';
      let active = false;
      if (linkPage === 'index.html' && !hash) {
        active = (currentId === 'home');
      } else if (linkPage === 'shop.html' && hash === 'categories') {
        active = (currentId === 'categories');
      } else if (linkPage === 'shop.html' && !hash) {
        active = (currentId === 'shop');
      } else if (linkPage === 'about.html') {
        active = (currentId === 'about');
      } else if (linkPage === 'contact.html') {
        active = (currentId === 'contact');
      } else if (href.startsWith('#')) {
        active = (href === '#' + currentId);
      }
      link.classList.toggle('active', active);
    });
  }

  // For non-home pages, just set based on page
  if (!isHomePage) {
    links.forEach((link) => {
      const href = (link.getAttribute('href') || '').toLowerCase();
      const linkPage = href.split('#')[0];
      link.classList.toggle('active', linkPage === path);
    });
    return;
  }

  // Home page: scroll-based
  if (sections.length > 0) {
    updateByScroll();
    window.addEventListener('scroll', updateByScroll, { passive: true });
  } else {
    setActiveByPage();
  }
}

/* ==========================================================
   INIT
   ========================================================== */
/* ==========================================================
   CONTACT FORM (frontend demo)
   ========================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const msg = document.getElementById('contact-form-message');
  if (!form || !msg) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name');
    const email = document.getElementById('contact-email');
    const phone = document.getElementById('contact-phone');
    const message = document.getElementById('contact-message');

    [name, email, phone, message].forEach((el) => { if (el) el.classList.remove('error'); });
    msg.className = 'form-message';
    msg.textContent = '';

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9+\s()-]{7,20}$/;

    if (!name || !name.value.trim()) { if (name) name.classList.add('error'); msg.classList.add('error'); msg.textContent = 'Please enter your full name.'; if (name) name.focus(); return; }
    if (!email || !email.value.trim()) { if (email) email.classList.add('error'); msg.classList.add('error'); msg.textContent = 'Please enter your email address.'; if (email) email.focus(); return; }
    if (!emailPattern.test(email.value.trim())) { email.classList.add('error'); msg.classList.add('error'); msg.textContent = 'Please enter a valid email address (e.g. you@example.com).'; email.focus(); return; }
    if (!phone || !phone.value.trim()) { if (phone) phone.classList.add('error'); msg.classList.add('error'); msg.textContent = 'Please enter your phone number.'; if (phone) phone.focus(); return; }
    if (!phonePattern.test(phone.value.trim())) { phone.classList.add('error'); msg.classList.add('error'); msg.textContent = 'Please enter a valid phone number.'; phone.focus(); return; }
    if (!message || !message.value.trim()) { if (message) message.classList.add('error'); msg.classList.add('error'); msg.textContent = 'Please enter your message.'; if (message) message.focus(); return; }

    const nameVal = name.value.trim();
    const emailVal = email.value.trim();
    const phoneVal = phone.value.trim();
    const messageVal = message.value.trim();

    // Build a WhatsApp message from the form details (keeps WhatsApp integration)
    const composed =
      `Hi HOME FEXA, I have a new inquiry.\n\n` +
      `Name: ${nameVal}\n` +
      `Email: ${emailVal}\n` +
      `Phone: ${phoneVal}\n` +
      `Message: ${messageVal}`;

    const isPlaceholderNumber = !whatsappNumber || /X/i.test(whatsappNumber);
    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(composed)}`;
    const mailtoUrl = `mailto:hello@homefexa.com?subject=${encodeURIComponent('HOME FEXA Inquiry from ' + nameVal)}&body=${encodeURIComponent(`Name: ${nameVal}\nEmail: ${emailVal}\nPhone: ${phoneVal}\n\n${messageVal}`)}`;

    msg.classList.add('success');
    msg.textContent = 'Thank you! Your message has been received. We will get back to you soon.';

    // Optional handoff (kept from previous plan): open WhatsApp when configured, otherwise email draft.
    if (isPlaceholderNumber) {
      window.open(mailtoUrl, '_blank');
      showToast('Message ready. Email draft opened (WhatsApp number not configured).', 'success');
    } else {
      window.open(waUrl, '_blank', 'noopener');
      showToast('WhatsApp opened with your message.', 'success');
    }

    form.reset();
  });

  form.querySelectorAll('input, textarea').forEach((el) => {
    el.addEventListener('input', () => {
      el.classList.remove('error');
      if (msg.classList.contains('error')) { msg.textContent = ''; msg.className = 'form-message'; }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initWhatsAppLinks();
  initHeader();
  initSearch();
  initFilters();
  renderProducts();
  renderNewArrivals();
  initCart();
  initWishlist();
  initDrawerOverlay();
  initModal();
  initEventDelegation();
  initNewsletter();
  initContactForm();
  initSmoothScroll();
  initBackToTop();
  initActiveNav();
});
