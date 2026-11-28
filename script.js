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
const FALLBACK_IMG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
      <rect width="600" height="450" fill="#f3f1ed"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
        fill="#a39b93" font-family="sans-serif" font-size="22">Spice &amp; Bite</text>
    </svg>`
  );

/* =========================================
   State & DOM References
   ========================================= */
const cart = new Map(); // id -> { item, qty }
let cartMounted = false;
let mobileSheetOpen = false;
let unmountTimer = null;
let displayedTotal = 0;
let totalAnimFrame = null;

const siteHeader = document.getElementById("siteHeader");
const mainNav = document.getElementById("mainNav");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelectorAll(".nav-link");
const workspace = document.getElementById("workspace");
const menuGrid = document.getElementById("menuGrid");
const cartMount = document.getElementById("cartMount");
const mobileCartMount = document.getElementById("mobileCartMount");
const galleryGrid = document.getElementById("galleryGrid");
const orderModal = document.getElementById("orderModal");
const modalOrderId = document.getElementById("modalOrderId");
const modalSummary = document.getElementById("modalSummary");
const modalCloseBtn = document.getElementById("modalCloseBtn");

/* =========================================
   Initialize App
   ========================================= */
function init() {
  renderMenu();
  renderGallery();
  setupScrollReveal();
  setupHeaderEffects();
  setupMobileNav();
  setupModal();
}

/* =========================================
   Render 20 Minimalist Food Cards
   ========================================= */
function renderMenu() {
  const fragment = document.createDocumentFragment();

  MENU_ITEMS.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "food-card reveal";
    card.style.setProperty("--delay", `${(index % 4) * 55}ms`);

    card.innerHTML = `
      <div class="food-image-wrap">
        <img
          src="${item.image}"
          alt="${item.name}"
          class="food-image"
          loading="lazy"
        />
      </div>
      <div class="food-body">
        <h3 class="food-name">${item.name}</h3>
        <div class="food-footer">
          <span class="food-price">₹${item.price}</span>
          <button type="button" class="btn-add" data-add-id="${item.id}">Add</button>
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
   Render Gallery Section
   ========================================= */
function renderGallery() {
  const featuredIndices = [0, 1, 2, 5, 15, 19, 8, 10];
  const fragment = document.createDocumentFragment();

  featuredIndices.forEach((idx, i) => {
    const item = MENU_ITEMS[idx];
    const tile = document.createElement("div");
    tile.className = "gallery-tile reveal";
    tile.style.setProperty("--delay", `${(i % 4) * 65}ms`);

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      img.src = FALLBACK_IMG;
    });

    tile.appendChild(img);
    fragment.appendChild(tile);
  });

  galleryGrid.appendChild(fragment);
}

/* =========================================
   Add Item + Button Pulse + Fly-to-Cart Arc
   ========================================= */
function handleAddClick(id, btn, imgEl) {
  const item = MENU_ITEMS.find((food) => food.id === id);
  if (!item) return;

  if (unmountTimer) {
    clearTimeout(unmountTimer);
    unmountTimer = null;
    const panel = cartMount.querySelector(".cart-panel");
    const bar = mobileCartMount.querySelector(".mobile-cart-bar");
    if (panel) panel.classList.remove("is-closing");
    if (bar) bar.classList.remove("is-closing");
  }

  const isNewItem = !cart.has(id);
  if (isNewItem) {
    cart.set(id, { item, qty: 1 });
  } else {
    cart.get(id).qty += 1;
  }

  btn.classList.add("just-added");
  btn.textContent = "Added ✓";
  clearTimeout(btn._resetTimer);
  btn._resetTimer = setTimeout(() => {
    btn.classList.remove("just-added");
    btn.textContent = "Add";
  }, 650);

  if (!cartMounted) {
    mountCart();
  }

  syncCartUI({ addedId: isNewItem ? id : null, bumpedId: isNewItem ? null : id });
  flyImageToCart(imgEl);
}

function flyImageToCart(sourceImg) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targetEl =
    window.innerWidth > 960
      ? cartMount.querySelector(".cart-badge") || cartMount.querySelector(".cart-panel")
      : mobileCartMount.querySelector(".mobile-cart-bar");

  if (!sourceImg || !targetEl) return;

  const startRect = sourceImg.getBoundingClientRect();
  const endRect = targetEl.getBoundingClientRect();

  const startX = startRect.left + startRect.width / 2 - 28;
  const startY = startRect.top + startRect.height / 2 - 28;
  const endX = endRect.left + endRect.width / 2 - 28;
  const endY = endRect.top + endRect.height / 2 - 28;

  const midX = (startX + endX) / 2;
  const midY = Math.min(startY, endY) - 90;

  const flyer = document.createElement("img");
  flyer.src = sourceImg.currentSrc || sourceImg.src;
  flyer.className = "flying-thumb";
  flyer.style.left = "0px";
  flyer.style.top = "0px";
  document.body.appendChild(flyer);

  const duration = 560;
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
      triggerBadgePop();
    }
  }

  requestAnimationFrame(step);
}

function triggerBadgePop() {
  document.querySelectorAll(".cart-badge").forEach((badge) => {
    badge.classList.remove("pop");
    void badge.offsetWidth;
    badge.classList.add("pop");
  });
}

/* =========================================
   Dynamic Cart Mount / Unmount
   ========================================= */
function mountCart() {
  cartMounted = true;
  workspace.classList.add("has-cart");
  document.body.classList.add("has-mobile-cart");

  cartMount.innerHTML = `
    <aside class="cart-panel" aria-label="Shopping Cart">
      <div class="cart-header">
        <div class="cart-title-group">
          <h2 class="cart-title">Your Cart</h2>
          <span class="cart-badge" data-cart-count>0</span>
        </div>
        <button type="button" class="cart-clear-btn" data-clear-cart>Clear</button>
      </div>
      <ul class="cart-items" data-cart-list></ul>
      <div class="cart-footer">
        <div class="cart-total-row">
          <span>Total</span>
          <span data-cart-total>₹0</span>
        </div>
        <button type="button" class="btn-primary" data-place-order>Place Order</button>
      </div>
    </aside>
  `;

  mobileCartMount.innerHTML = `
    <div class="mobile-cart-bar" id="mobileCartBar">
      <div class="mobile-bar-meta">
        <span class="cart-badge" data-cart-count>0</span>
        <span data-cart-total>₹0</span>
      </div>
      <button type="button" class="mobile-bar-cta" id="openMobileSheet">View Cart</button>
    </div>

    <div class="mobile-sheet-backdrop" id="mobileSheetBackdrop">
      <div class="mobile-sheet" role="dialog" aria-label="Shopping Cart">
        <div class="sheet-handle"></div>
        <div class="cart-header">
          <div class="cart-title-group">
            <h2 class="cart-title">Your Cart</h2>
            <span class="cart-badge" data-cart-count>0</span>
          </div>
          <button type="button" class="cart-clear-btn" data-clear-cart>Clear</button>
        </div>
        <ul class="cart-items" data-cart-list></ul>
        <div class="cart-footer">
          <div class="cart-total-row">
            <span>Total</span>
            <span data-cart-total>₹0</span>
          </div>
          <button type="button" class="btn-primary" data-place-order>Place Order</button>
        </div>
      </div>
    </div>
  `;

  bindCartEvents(cartMount);
  bindCartEvents(mobileCartMount);

  const openBtn = document.getElementById("openMobileSheet");
  const backdrop = document.getElementById("mobileSheetBackdrop");

  openBtn.addEventListener("click", () => toggleMobileSheet(true));
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) toggleMobileSheet(false);
  });
}

function unmountCart() {
  if (!cartMounted) return;
  toggleMobileSheet(false);

  const panel = cartMount.querySelector(".cart-panel");
  const bar = mobileCartMount.querySelector(".mobile-cart-bar");
  if (panel) panel.classList.add("is-closing");
  if (bar) bar.classList.add("is-closing");

  unmountTimer = setTimeout(() => {
    cartMount.innerHTML = "";
    mobileCartMount.innerHTML = "";
    workspace.classList.remove("has-cart");
    document.body.classList.remove("has-mobile-cart");
    cartMounted = false;
    displayedTotal = 0;
    unmountTimer = null;
  }, 300);
}

function toggleMobileSheet(open) {
  mobileSheetOpen = open;
  const backdrop = document.getElementById("mobileSheetBackdrop");
  if (backdrop) {
    backdrop.classList.toggle("open", open);
  }
}

/* =========================================
   Cart Event Delegation & Item Animations
   ========================================= */
function bindCartEvents(root) {
  root.addEventListener("click", (e) => {
    const incBtn = e.target.closest("[data-inc]");
    const decBtn = e.target.closest("[data-dec]");
    const remBtn = e.target.closest("[data-remove]");
    const clearBtn = e.target.closest("[data-clear-cart]");
    const orderBtn = e.target.closest("[data-place-order]");

    if (incBtn) {
      updateItemQty(Number(incBtn.dataset.inc), 1);
    } else if (decBtn) {
      updateItemQty(Number(decBtn.dataset.dec), -1);
    } else if (remBtn) {
      removeItemAnimated(Number(remBtn.dataset.remove));
    } else if (clearBtn) {
      cart.clear();
      unmountCart();
    } else if (orderBtn) {
      placeOrder();
    }
  });
}

function updateItemQty(id, delta) {
  const entry = cart.get(id);
  if (!entry) return;

  const nextQty = entry.qty + delta;
  if (nextQty <= 0) {
    removeItemAnimated(id);
    return;
  }

  entry.qty = nextQty;
  syncCartUI({ bumpedId: id });
}

function removeItemAnimated(id) {
  if (!cart.has(id)) return;
  cart.delete(id);

  const rows = document.querySelectorAll(`.cart-item[data-item-id="${id}"]`);
  rows.forEach((row) => row.classList.add("leaving"));

  if (cart.size === 0) {
    setTimeout(() => unmountCart(), 220);
  } else {
    setTimeout(() => {
      syncCartUI();
    }, 240);
  }
}

function syncCartUI({ addedId = null, bumpedId = null } = {}) {
  if (!cartMounted) return;

  let totalQty = 0;
  let totalPrice = 0;

  cart.forEach(({ item, qty }) => {
    totalQty += qty;
    totalPrice += item.price * qty;
  });

  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = String(totalQty);
  });

  animateTotal(totalPrice);

  document.querySelectorAll("[data-cart-list]").forEach((listEl) => {
    listEl.innerHTML = "";
    const fragment = document.createDocumentFragment();

    cart.forEach(({ item, qty }) => {
      const li = document.createElement("li");
      li.className = "cart-item" + (item.id === addedId ? " entering" : "");
      li.dataset.itemId = String(item.id);

      li.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-thumb" />
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">₹${item.price * qty}</div>
        </div>
        <div class="cart-item-controls">
          <div class="qty-group">
            <button type="button" class="qty-btn" data-dec="${item.id}" aria-label="Decrease quantity">−</button>
            <span class="qty-val ${item.id === bumpedId ? "bump" : ""}">${qty}</span>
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
  });
}

function animateTotal(targetTotal) {
  if (totalAnimFrame) cancelAnimationFrame(totalAnimFrame);

  const startVal = displayedTotal;
  const diff = targetTotal - startVal;
  const duration = 260;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(startVal + diff * eased);

    document.querySelectorAll("[data-cart-total]").forEach((el) => {
      el.textContent = `₹${current}`;
    });

    if (progress < 1) {
      totalAnimFrame = requestAnimationFrame(tick);
    } else {
      displayedTotal = targetTotal;
      totalAnimFrame = null;
    }
  }

  totalAnimFrame = requestAnimationFrame(tick);
}

/* =========================================
   Place Order via Backend API (Node/Express)
   ========================================= */
async function placeOrder() {
  if (cart.size === 0) return;

  const orderItems = [];
  let totalQty = 0;
  let totalPrice = 0;

  cart.forEach(({ item, qty }) => {
    orderItems.push({
      id: item.id,
      name: item.name,
      price: item.price,
      qty: qty
    });
    totalQty += qty;
    totalPrice += item.price * qty;
  });

  const orderButtons = document.querySelectorAll("[data-place-order]");
  orderButtons.forEach((btn) => {
    btn.disabled = true;
    btn.textContent = "Placing Order...";
  });

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        items: orderItems,
        totalPrice: totalPrice
      })
    });

    if (!response.ok) {
      throw new Error(`Server responded with status ${response.status}`);
    }

    const data = await response.json();

    modalOrderId.textContent = `Order ${data.orderId}`;
    modalSummary.textContent = `${totalQty} ${totalQty === 1 ? "item" : "items"} · Total ₹${totalPrice}. Your meal is being prepared.`;

    toggleMobileSheet(false);
    orderModal.classList.add("open");
    orderModal.setAttribute("aria-hidden", "false");

    cart.clear();
    unmountCart();
  } catch (error) {
    console.error("Failed to place order:", error);
    alert("Could not connect to the server. Make sure 'node server.js' is running on port 3000.");

    orderButtons.forEach((btn) => {
      btn.disabled = false;
      btn.textContent = "Place Order";
    });
  }
}

/* =========================================
   Modal Controls
   ========================================= */
function setupModal() {
  const closeModal = () => {
    orderModal.classList.remove("open");
    orderModal.setAttribute("aria-hidden", "true");
  };

  modalCloseBtn.addEventListener("click", closeModal);
  orderModal.addEventListener("click", (e) => {
    if (e.target === orderModal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && orderModal.classList.contains("open")) {
      closeModal();
    }
  });
}

/* =========================================
   Scroll-Reveal & Active Section Tracking
   ========================================= */
function setupScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  const sections = document.querySelectorAll("main section[id]");
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.dataset.section === id);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((sec) => navObserver.observe(sec));
}

/* =========================================
   Header Scroll Elevation & Mobile Menu
   ========================================= */
function setupHeaderEffects() {
  const onScroll = () => {
    siteHeader.classList.toggle("scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function setupMobileNav() {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.addEventListener("DOMContentLoaded", init);
