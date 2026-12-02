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
const NAV_PILL_STORAGE_KEY = "cafe_of_koushik_nav_pill";

const FALLBACK_IMG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
      <rect width="600" height="450" fill="#292524"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
        fill="#a8a29e" font-family="sans-serif" font-size="22">Cafe of Koushik</text>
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
  setupGlassNavPill();
  renderMenuIfPresent();
  renderGalleryIfPresent();
  setupContactFormIfPresent();
  setupHeaderEffects();
  setupMobileNav();
  setupScrollReveal();
  syncCartUI();
}

/* =========================================
   iPhone-Style Sliding Glass Nav Pill
   ========================================= */
function setupGlassNavPill() {
  const nav = document.getElementById("mainNav");
  if (!nav) return;

  const links = Array.from(nav.querySelectorAll(".nav-link"));
  const activeLink = nav.querySelector(".nav-link.active") || links[0];
  if (!activeLink) return;

  const pill = document.createElement("span");
  pill.className = "nav-glass-pill";
  pill.setAttribute("aria-hidden", "true");
  nav.prepend(pill);

  function positionPill(target, instant = false) {
    if (!target || window.innerWidth <= 820) return;

    if (instant) {
      pill.classList.add("no-transition");
    }

    pill.style.width = `${target.offsetWidth}px`;
    pill.style.transform = `translate3d(${target.offsetLeft}px, 0, 0)`;
    pill.style.opacity = "1";

    if (instant) {
      void pill.offsetWidth; // Force reflow before enabling spring animation
      pill.classList.remove("no-transition");
    }
  }

  // Animate smoothly from the previously active page's pill position
  const prevStateRaw = sessionStorage.getItem(NAV_PILL_STORAGE_KEY);
  if (prevStateRaw && window.innerWidth > 820) {
    try {
      const prev = JSON.parse(prevStateRaw);
      pill.classList.add("no-transition");
      pill.style.width = `${prev.width}px`;
      pill.style.transform = `translate3d(${prev.left}px, 0, 0)`;
      pill.style.opacity = "1";
      void pill.offsetWidth;
      pill.classList.remove("no-transition");
      requestAnimationFrame(() => positionPill(activeLink, false));
    } catch {
      positionPill(activeLink, true);
    }
    sessionStorage.removeItem(NAV_PILL_STORAGE_KEY);
  } else {
    positionPill(activeLink, true);
  }

  // Glide pill on hover and return to active page on mouse leave
  links.forEach((link) => {
    link.addEventListener("mouseenter", () => positionPill(link, false));
    link.addEventListener("focus", () => positionPill(link, false));

    // Save current active position before navigating to another page
    link.addEventListener("click", () => {
      if (window.innerWidth > 820) {
        sessionStorage.setItem(
          NAV_PILL_STORAGE_KEY,
          JSON.stringify({
            left: activeLink.offsetLeft,
            width: activeLink.offsetWidth
          })
        );
      }
    });
  });

  nav.addEventListener("mouseleave", () => positionPill(activeLink, false));

  // Keep pill aligned after font load or window resize
  window.addEventListener("resize", () => positionPill(activeLink, true));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => positionPill(activeLink, true));
  }
}

/* =========================================
   Inject Shared Left Cart Drawer & Order Modal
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
    headerCartBtn.addEventListener("click", () => toggleCartDrawer(true));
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
   Render Menu Page (3 Per Row + Dark Overlay)
   ========================================= */
function renderMenuIfPresent() {
  const menuGrid = document.getElementById("menuGrid");
  if (!menuGrid) return;

  const fragment = document.createDocumentFragment();

  MENU_ITEMS.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "food-card reveal";
    card.style.setProperty("--delay", `${(index % 3) * 55}ms`);

    card.innerHTML = `
      <img
        src="${item.image}"
        alt="${item.name}"
        class="food-image"
        loading="lazy"
      />
      <div class="food-overlay">
        <div class="food-info">
          <h2 class="food-name">${item.name}</h2>
          <span class="food-price">₹${item.price}</span>
        </div>
        <button type="button" class="btn-add" data-add-id="${item.id}">Add</button>
      </div>
    `;

    const img = card.querySelector(".food-image");
    img.addEventListener("error", () => {
      img.src = FALLBACK_IMG;
    });

    fragment.appendChild(card);
  });

  menuGrid.appendChild(fragment);

  menuGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-id]");
    if (!btn) return;
    const id = Number(btn.dataset.addId);
    const card = btn.closest(".food-card");
    const imgEl = card.querySelector(".food-image");
    handleAddClick(id, btn, imgEl);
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
    tile.style.setProperty("--delay", `${(i % 3) * 55}ms`);

    tile.innerHTML = `
      <img src="${item.image}" alt="${item.name}" loading="lazy" />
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
   Cart Operations & Fly-to-Header Animation
   ========================================= */
function handleAddClick(id, btn, imgEl) {
  const item = MENU_ITEMS.find((food) => food.id === id);
  if (!item) return;

  if (cart.has(id)) {
    cart.get(id).qty += 1;
  } else {
    cart.set(id, { item, qty: 1 });
  }

  saveCartToStorage();
  syncCartUI();

  btn.classList.add("just-added");
  btn.textContent = "Added ✓";
  clearTimeout(btn._resetTimer);
  btn._resetTimer = setTimeout(() => {
    btn.classList.remove("just-added");
    btn.textContent = "Add";
  }, 650);

  flyImageToHeaderCart(imgEl);
}

function updateItemQty(id, delta) {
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
}

function removeItem(id) {
  cart.delete(id);
  saveCartToStorage();
  syncCartUI();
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
  if (placeOrderBtn) placeOrderBtn.disabled = cart.size === 0;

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
      <img src="${item.image}" alt="${item.name}" class="cart-item-thumb" />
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

  const startX = startRect.left + startRect.width / 2 - 26;
  const startY = startRect.top + startRect.height / 2 - 26;
  const endX = endRect.left + endRect.width / 2 - 26;
  const endY = endRect.top + endRect.height / 2 - 26;

  const midX = (startX + endX) / 2;
  const midY = Math.min(startY, endY) - 80;

  const flyer = document.createElement("img");
  flyer.src = sourceImg.currentSrc || sourceImg.src;
  flyer.className = "flying-thumb";
  flyer.style.left = "0px";
  flyer.style.top = "0px";
  document.body.appendChild(flyer);

  const duration = 520;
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
      const badge = document.getElementById("headerCartCount");
      if (badge) {
        badge.classList.remove("pop");
        void badge.offsetWidth;
        badge.classList.add("pop");
      }
    }
  }

  requestAnimationFrame(step);
}

/* =========================================
   Place Order via Backend API
   ========================================= */
async function placeOrder() {
  if (cart.size === 0) return;

  const orderItems = [];
  let totalQty = 0;
  let totalPrice = 0;

  cart.forEach(({ item, qty }) => {
    orderItems.push({ id: item.id, name: item.name, price: item.price, qty });
    totalQty += qty;
    totalPrice += item.price * qty;
  });

  const orderBtn = document.getElementById("placeOrderBtn");
  orderBtn.disabled = true;
  orderBtn.textContent = "Placing Order...";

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
    orderBtn.textContent = "Place Order";
    orderBtn.disabled = cart.size === 0;
  }
}

/* =========================================
   Header Scroll, Mobile Nav & Scroll Reveal
   ========================================= */
function setupHeaderEffects() {
  const siteHeader = document.getElementById("siteHeader");
  if (!siteHeader) return;
  const onScroll = () => siteHeader.classList.toggle("scrolled", window.scrollY > 12);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function setupMobileNav() {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (!menuToggle || !mainNav) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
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
    { threshold: 0.08 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", init);