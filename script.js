/* =========================================
   Menu Data (20 Food Items)
   ========================================= */
const MENU_ITEMS = [
  { id: 1,  name: "Classic Smash Burger",   price: 249, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80" },
  { id: 2,  name: "Margherita Pizza",       price: 329, image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=600&q=80" },
  { id: 3,  name: "Butter Chicken Bowl",    price: 349, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80" },
  { id: 4,  name: "Paneer Tikka Platter",   price: 289, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80" },
  { id: 5,  name: "Hyderabadi Biryani",     price: 319, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80" },
  { id: 6,  name: "Spicy Ramen Bowl",       price: 359, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80" },
  { id: 7,  name: "Hakka Veg Noodles",      price: 219, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80" },
  { id: 8,  name: "Steamed Chicken Momos",  price: 179, image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80" },
  { id: 9,  name: "Creamy Alfredo Pasta",   price: 279, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=80" },
  { id: 10, name: "Crispy Chicken Tacos",   price: 239, image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=600&q=80" },
  { id: 11, name: "Masala Dosa",            price: 169, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80" },
  { id: 12, name: "Grilled Club Sandwich",  price: 199, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80" },
  { id: 13, name: "Peri-Peri Fries",        price: 139, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80" },
  { id: 14, name: "Garlic Herb Bread",      price: 149, image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?auto=format&fit=crop&w=600&q=80" },
  { id: 15, name: "Caesar Crunch Salad",    price: 229, image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=600&q=80" },
  { id: 16, name: "Salmon Sushi Roll",      price: 399, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80" },
  { id: 17, name: "Iced Caramel Latte",     price: 169, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80" },
  { id: 18, name: "Fresh Mango Smoothie",   price: 159, image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=600&q=80" },
  { id: 19, name: "Warm Chocolate Brownie", price: 189, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80" },
  { id: 20, name: "Classic Tiramisu",       price: 229, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80" }
];

const API_URL = "https://my-food-web-app-backend.onrender.com/api/orders";
const CART_STORAGE_KEY = "cafe_of_koushik_cart_v1";

const FALLBACK_IMG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
      <rect width="600" height="450" fill="#eaf5ee"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
        fill="#15803d" font-family="sans-serif" font-weight="700" font-size="22">Cafe of Koushik</text>
    </svg>`
  );

/* =========================================
   Cart State (Persisted Across Pages)
   ========================================= */
const cart = new Map();

function loadCartFromStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    saved.forEach(({ id, qty }) => {
      const item = MENU_ITEMS.find((food) => food.id === id);
      if (item && qty > 0) {
        cart.set(id, { item, qty });
      }
    });
  } catch (err) {
    console.warn("Could not read saved cart:", err);
  }
}

function saveCartToStorage() {
  const payload = [];
  cart.forEach(({ item, qty }) => payload.push({ id: item.id, qty }));
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(payload));
}

/* =========================================
   Initialize App
   ========================================= */
function init() {
  loadCartFromStorage();
  injectCartDrawerAndModal();
  renderMenuIfPresent();
  renderGalleryIfPresent();
  setupContactFormIfPresent();
  setupHeaderEffects();
  setupMobileNav();
  setupScrollReveal();
  syncCartUI();
}

/* =========================================
   Inject Shared Right-Side Cart Drawer & Modal
   ========================================= */
function injectCartDrawerAndModal() {
  const wrapper = document.createElement("div");
  wrapper.innerHTML = `
    <div class="cart-drawer-backdrop" id="cartDrawerBackdrop" aria-hidden="true">
      <aside class="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping Cart">
        <div class="cart-header">
          <div class="cart-title-group">
            <h2 class="cart-title">Your Cart</h2>
            <span class="cart-badge" id="drawerCartCount">0</span>
          </div>
          <div class="cart-header-actions">
            <button type="button" class="cart-clear-btn" id="clearCartBtn">Clear</button>
            <button type="button" class="cart-close-btn" id="closeCartBtn" aria-label="Close cart">&times;</button>
          </div>
        </div>
        <ul class="cart-items" id="cartItemsList"></ul>
        <div class="cart-footer">
          <div class="cart-total-row">
            <span>Total</span>
            <span id="drawerCartTotal">₹0</span>
          </div>
          <button type="button" class="btn-primary" id="placeOrderBtn">Place Order</button>
        </div>
      </aside>
    </div>

    <div class="modal-backdrop" id="orderModal" aria-hidden="true">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <div class="checkmark-wrap">
          <svg class="checkmark-svg" viewBox="0 0 52 52" aria-hidden="true">
            <circle class="checkmark-circle" cx="26" cy="26" r="24" fill="none" />
            <path class="checkmark-check" fill="none" d="M15 27l7 7 15-15" />
          </svg>
        </div>
        <h3 id="modalTitle">Order Confirmed</h3>
        <p class="modal-order-id" id="modalOrderId"></p>
        <p class="modal-summary" id="modalSummary"></p>
        <button type="button" class="btn-primary" id="modalCloseBtn">Done</button>
      </div>
    </div>
  `;

  document.body.appendChild(wrapper);

  const headerCartBtn = document.getElementById("headerCartBtn");
  const drawerBackdrop = document.getElementById("cartDrawerBackdrop");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const placeOrderBtn = document.getElementById("placeOrderBtn");
  const cartItemsList = document.getElementById("cartItemsList");
  const orderModal = document.getElementById("orderModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  if (headerCartBtn) {
    headerCartBtn.addEventListener("click", () => {
      closeMobileNav();
      toggleCartDrawer(true);
    });
  }

  closeCartBtn.addEventListener("click", () => toggleCartDrawer(false));
  drawerBackdrop.addEventListener("click", (e) => {
    if (e.target === drawerBackdrop) toggleCartDrawer(false);
  });

  clearCartBtn.addEventListener("click", () => {
    cart.clear();
    saveCartToStorage();
    syncCartUI();
  });

  placeOrderBtn.addEventListener("click", placeOrder);

  cartItemsList.addEventListener("click", (e) => {
    const incBtn = e.target.closest("[data-inc]");
    const decBtn = e.target.closest("[data-dec]");
    const remBtn = e.target.closest("[data-remove]");

    if (incBtn) updateItemQty(Number(incBtn.dataset.inc), 1);
    else if (decBtn) updateItemQty(Number(decBtn.dataset.dec), -1);
    else if (remBtn) removeItem(Number(remBtn.dataset.remove));
  });

  const closeModal = () => {
    orderModal.classList.remove("open");
    orderModal.setAttribute("aria-hidden", "true");
  };

  modalCloseBtn.addEventListener("click", closeModal);
  orderModal.addEventListener("click", (e) => {
    if (e.target === orderModal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      toggleCartDrawer(false);
      closeMobileNav();
      closeModal();
    }
  });
}

function toggleCartDrawer(open) {
  const drawerBackdrop = document.getElementById("cartDrawerBackdrop");
  if (!drawerBackdrop) return;
  drawerBackdrop.classList.toggle("open", open);
  drawerBackdrop.setAttribute("aria-hidden", String(!open));
}

/* =========================================
   Render Menu Page with Add -> 1 2 3 Stepper
   ========================================= */
function buildCardActionMarkup(id, qty, animate = false) {
  if (qty > 0) {
    return `
      <div class="card-qty-stepper${animate ? " stepper-enter" : ""}" data-stepper-id="${id}">
        <button type="button" class="card-qty-btn" data-card-dec="${id}" aria-label="Decrease quantity">−</button>
        <span class="card-qty-num">${qty}</span>
        <button type="button" class="card-qty-btn" data-card-inc="${id}" aria-label="Increase quantity">+</button>
      </div>
    `;
  }

  return `<button type="button" class="btn-add${animate ? " btn-add-enter" : ""}" data-add-id="${id}">Add</button>`;
}

function renderMenuIfPresent() {
  const menuGrid = document.getElementById("menuGrid");
  if (!menuGrid) return;

  const fragment = document.createDocumentFragment();

  MENU_ITEMS.forEach((item, index) => {
    const qty = cart.has(item.id) ? cart.get(item.id).qty : 0;
    const card = document.createElement("article");
    card.className = "food-card reveal";
    card.style.setProperty("--delay", `${(index % 3) * 45}ms`);

    card.innerHTML = `
      <img
        src="${item.image}"
        alt="${item.name}"
        class="food-image"
        loading="lazy"
        decoding="async"
      />
      <div class="food-overlay">
        <div class="food-info">
          <h2 class="food-name">${item.name}</h2>
          <span class="food-price">₹${item.price}</span>
        </div>
        <div class="card-action" data-card-action="${item.id}">
          ${buildCardActionMarkup(item.id, qty, false)}
        </div>
      </div>
    `;

    const img = card.querySelector(".food-image");
    img.addEventListener("error", () => {
      img.src = FALLBACK_IMG;
    });

    fragment.appendChild(card);
  });

  menuGrid.appendChild(fragment);

  // Event delegation for Add, + and - controls on menu cards
  menuGrid.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-id]");
    const incBtn = e.target.closest("[data-card-inc]");
    const decBtn = e.target.closest("[data-card-dec]");

    if (addBtn) {
      const id = Number(addBtn.dataset.addId);
      const card = addBtn.closest(".food-card");
      const imgEl = card ? card.querySelector(".food-image") : null;
      addItemToCart(id, imgEl);
    } else if (incBtn) {
      const id = Number(incBtn.dataset.cardInc);
      const card = incBtn.closest(".food-card");
      const imgEl = card ? card.querySelector(".food-image") : null;
      updateItemQty(id, 1, imgEl);
    } else if (decBtn) {
      const id = Number(decBtn.dataset.cardDec);
      updateItemQty(id, -1);
    }
  });
}

function syncMenuCardControls() {
  const actionSlots = document.querySelectorAll("[data-card-action]");
  if (!actionSlots.length) return;

  actionSlots.forEach((slot) => {
    const id = Number(slot.dataset.cardAction);
    const qty = cart.has(id) ? cart.get(id).qty : 0;
    const existingStepper = slot.querySelector(".card-qty-stepper");

    if (qty > 0) {
      if (existingStepper) {
        const numEl = existingStepper.querySelector(".card-qty-num");
        if (numEl && numEl.textContent !== String(qty)) {
          numEl.textContent = String(qty);
          numEl.classList.remove("num-bump");
          void numEl.offsetWidth;
          numEl.classList.add("num-bump");
        }
      } else {
        slot.innerHTML = buildCardActionMarkup(id, qty, true);
      }
    } else if (existingStepper) {
      slot.innerHTML = buildCardActionMarkup(id, 0, true);
    }
  });
}

/* =========================================
   Render Gallery Page
   ========================================= */
function renderGalleryIfPresent() {
  const galleryGrid = document.getElementById("galleryGrid");
  if (!galleryGrid) return;

  const featuredIndices = [0, 1, 2, 3, 4, 5, 8, 10, 15, 16, 18, 19];
  const fragment = document.createDocumentFragment();

  featuredIndices.forEach((idx, i) => {
    const item = MENU_ITEMS[idx];
    const tile = document.createElement("div");
    tile.className = "gallery-tile reveal";
    tile.style.setProperty("--delay", `${(i % 3) * 45}ms`);

    tile.innerHTML = `
      <img src="${item.image}" alt="${item.name}" loading="lazy" decoding="async" />
      <div class="gallery-caption">${item.name}</div>
    `;

    const img = tile.querySelector("img");
    img.addEventListener("error", () => {
      img.src = FALLBACK_IMG;
    });

    fragment.appendChild(tile);
  });

  galleryGrid.appendChild(fragment);
}

/* =========================================
   Contact Form Feedback
   ========================================= */
function setupContactFormIfPresent() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("contactStatus");
  if (!form || !statusEl) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    statusEl.textContent = "Thank you! Your message has been sent. We will get back to you soon.";
    form.reset();
  });
}

/* =========================================
   Cart Operations & Fly-to-Cart Animation
   ========================================= */
function addItemToCart(id, imgEl = null) {
  const item = MENU_ITEMS.find((food) => food.id === id);
  if (!item) return;

  if (cart.has(id)) {
    cart.get(id).qty += 1;
  } else {
    cart.set(id, { item, qty: 1 });
  }

  saveCartToStorage();
  syncCartUI();
  pulseCartBadge();

  if (imgEl) {
    flyImageToHeaderCart(imgEl);
  }
}

function updateItemQty(id, delta, imgEl = null) {
  const entry = cart.get(id);
  if (!entry) return;

  const nextQty = entry.qty + delta;
  if (nextQty <= 0) {
    cart.delete(id);
  } else {
    entry.qty = nextQty;
  }

  saveCartToStorage();
  syncCartUI();
  pulseCartBadge();

  if (delta > 0 && imgEl) {
    flyImageToHeaderCart(imgEl);
  }
}

function removeItem(id) {
  cart.delete(id);
  saveCartToStorage();
  syncCartUI();
}

function pulseCartBadge() {
  const badge = document.getElementById("headerCartCount");
  if (!badge) return;
  badge.classList.remove("pop");
  void badge.offsetWidth;
  badge.classList.add("pop");
}

function syncCartUI() {
  let totalQty = 0;
  let totalPrice = 0;

  cart.forEach(({ item, qty }) => {
    totalQty += qty;
    totalPrice += item.price * qty;
  });

  const headerCount = document.getElementById("headerCartCount");
  const headerTotal = document.getElementById("headerCartTotal");
  const drawerCount = document.getElementById("drawerCartCount");
  const drawerTotal = document.getElementById("drawerCartTotal");
  const listEl = document.getElementById("cartItemsList");
  const placeOrderBtn = document.getElementById("placeOrderBtn");

  if (headerCount) headerCount.textContent = String(totalQty);
  if (headerTotal) headerTotal.textContent = `₹${totalPrice}`;
  if (drawerCount) drawerCount.textContent = String(totalQty);
  if (drawerTotal) drawerTotal.textContent = `₹${totalPrice}`;
  if (placeOrderBtn && !placeOrderBtn.classList.contains("is-loading")) {
    placeOrderBtn.disabled = cart.size === 0;
  }

  syncMenuCardControls();

  if (!listEl) return;
  listEl.innerHTML = "";

  if (cart.size === 0) {
    listEl.innerHTML = `
      <li class="cart-empty">
        <p>Your cart is empty.</p>
        <a href="index.html">Browse Menu &rarr;</a>
      </li>
    `;
    return;
  }

  const fragment = document.createDocumentFragment();
  cart.forEach(({ item, qty }) => {
    const li = document.createElement("li");
    li.className = "cart-item";
    li.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-thumb" decoding="async" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${item.price * qty}</div>
      </div>
      <div class="cart-item-controls">
        <div class="qty-group">
          <button type="button" class="qty-btn" data-dec="${item.id}" aria-label="Decrease quantity">−</button>
          <span class="qty-val">${qty}</span>
          <button type="button" class="qty-btn" data-inc="${item.id}" aria-label="Increase quantity">+</button>
        </div>
        <button type="button" class="remove-btn" data-remove="${item.id}">Remove</button>
      </div>
    `;

    const thumb = li.querySelector(".cart-item-thumb");
    thumb.addEventListener("error", () => {
      thumb.src = FALLBACK_IMG;
    });

    fragment.appendChild(li);
  });

  listEl.appendChild(fragment);
}

function flyImageToHeaderCart(sourceImg) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targetEl = document.getElementById("headerCartBtn");
  if (!sourceImg || !targetEl) return;

  const startRect = sourceImg.getBoundingClientRect();
  const endRect = targetEl.getBoundingClientRect();

  const startX = startRect.left + startRect.width / 2 - 24;
  const startY = startRect.top + startRect.height / 2 - 24;
  const endX = endRect.left + endRect.width / 2 - 24;
  const endY = endRect.top + endRect.height / 2 - 24;

  const midX = (startX + endX) / 2;
  const midY = Math.min(startY, endY) - 70;

  const flyer = document.createElement("img");
  flyer.src = sourceImg.currentSrc || sourceImg.src;
  flyer.className = "flying-thumb";
  flyer.style.left = "0px";
  flyer.style.top = "0px";
  document.body.appendChild(flyer);

  const duration = 440;
  const startTime = performance.now();

  function step(now) {
    const rawT = Math.min((now - startTime) / duration, 1);
    const t = 1 - Math.pow(1 - rawT, 3);
    const inv = 1 - t;

    const x = inv * inv * startX + 2 * inv * t * midX + t * t * endX;
    const y = inv * inv * startY + 2 * inv * t * midY + t * t * endY;
    const scale = 1 - 0.65 * t;
    const opacity = rawT > 0.78 ? 1 - (rawT - 0.78) / 0.22 : 1;

    flyer.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
    flyer.style.opacity = String(opacity);

    if (rawT < 1) {
      requestAnimationFrame(step);
    } else {
      flyer.remove();
    }
  }

  requestAnimationFrame(step);
}

/* =========================================
   Place Order via Backend API (Spinner + 3s Slow Notice)
   ========================================= */
async function placeOrder() {
  if (cart.size === 0) return;

  const orderBtn = document.getElementById("placeOrderBtn");
  if (!orderBtn || orderBtn.classList.contains("is-loading")) return;

  const orderItems = [];
  let totalQty = 0;
  let totalPrice = 0;

  cart.forEach(({ item, qty }) => {
    orderItems.push({ id: item.id, name: item.name, price: item.price, qty });
    totalQty += qty;
    totalPrice += item.price * qty;
  });

  // Start loading spinner immediately
  orderBtn.disabled = true;
  orderBtn.classList.add("is-loading");
  orderBtn.setAttribute("aria-busy", "true");
  orderBtn.innerHTML = `
    <span class="btn-spinner" aria-hidden="true"></span>
    <span class="btn-label">Placing Order...</span>
  `;

  // If the server takes more than 3 seconds, update button text
  const slowOrderTimer = setTimeout(() => {
    const label = orderBtn.querySelector(".btn-label");
    if (label) {
      label.textContent = "It will take some time";
    }
  }, 3000);

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: orderItems, totalPrice })
    });

    if (!response.ok) {
      throw new Error(`Server responded with status ${response.status}`);
    }

    const data = await response.json();

    document.getElementById("modalOrderId").textContent = `Order ${data.orderId}`;
    document.getElementById("modalSummary").textContent =
      `${totalQty} ${totalQty === 1 ? "item" : "items"} · Total ₹${totalPrice}. Your meal is being prepared.`;

    toggleCartDrawer(false);
    const orderModal = document.getElementById("orderModal");
    orderModal.classList.add("open");
    orderModal.setAttribute("aria-hidden", "false");

    cart.clear();
    saveCartToStorage();
    syncCartUI();
  } catch (error) {
    console.error("Failed to place order:", error);
    alert("Could not connect to the order server. Please try again shortly.");
  } finally {
    clearTimeout(slowOrderTimer);
    orderBtn.classList.remove("is-loading");
    orderBtn.removeAttribute("aria-busy");
    orderBtn.textContent = "Place Order";
    orderBtn.disabled = cart.size === 0;
  }
}

/* =========================================
   Header Scroll, Animated Mobile Nav & Reveal
   ========================================= */
function setupHeaderEffects() {
  const siteHeader = document.getElementById("siteHeader");
  if (!siteHeader) return;

  let ticking = false;
  const update = () => {
    siteHeader.classList.toggle("scrolled", window.scrollY > 12);
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );

  update();
}

function closeMobileNav() {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (!menuToggle || !mainNav) return;

  mainNav.classList.remove("open");
  menuToggle.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

function setupMobileNav() {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (!menuToggle || !mainNav) return;

  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close dropdown when clicking a link or clicking outside
  mainNav.addEventListener("click", (e) => {
    if (e.target.closest(".nav-link")) {
      closeMobileNav();
    }
  });

  document.addEventListener("click", (e) => {
    if (
      mainNav.classList.contains("open") &&
      !mainNav.contains(e.target) &&
      !menuToggle.contains(e.target)
    ) {
      closeMobileNav();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 840) {
      closeMobileNav();
    }
  });
}

function setupScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", init);