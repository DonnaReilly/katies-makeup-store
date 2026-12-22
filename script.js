const PRODUCTS = [
  {
    id: "velvet-petal-lipstick",
    name: "Velvet Petal Matte Lipstick",
    category: "Lips",
    price: 24.0,
    oldPrice: null,
    rating: 4.9,
    reviews: 148,
    badge: "Bestseller",
    badgeClass: "",
    image: "images/lips-collection.webp",
    tagline: "Cushiony one-swipe pigment with botanical squalane.",
    description: "A weightless soft-matte lipstick housed in a weighted rose-gold case. Delivers rich, comfortable colour that blurs fine lines without drying.",
    ingredients: "Key Ingredients: Plant-Derived Squalane, Rosehip Seed Oil, Jojoba Esters, Vitamin E. Vegan & Cruelty-Free.",
    shades: [
      { name: "Rosewood", hex: "#B86B70" },
      { name: "Warm Nude", hex: "#C99684" },
      { name: "Spiced Berry", hex: "#8E3A52" },
      { name: "Petal Pink", hex: "#D6939B" }
    ]
  },
  {
    id: "champagne-dusk-palette",
    name: "Champagne Dusk 9-Pan Palette",
    category: "Eyes",
    price: 46.0,
    oldPrice: null,
    rating: 5.0,
    reviews: 214,
    badge: "Bestseller",
    badgeClass: "",
    image: "images/eyes-face.webp",
    tagline: "Nine buttery mattes and rose-gold foils for day-to-evening eyes.",
    description: "Curated warm champagne, dusty rose, toasted taupe, and deep espresso pigments engineered for seamless blending and crease-free wear.",
    ingredients: "Key Ingredients: Silk-Milled Mineral Pigments, Meadowfoam Seed Oil, Vitamin E. Talc-Free & Paraben-Free.",
    shades: [
      { name: "Warm Champagne", hex: "#C99B7B" },
      { name: "Rose Bronze", hex: "#B57B6E" }
    ]
  },
  {
    id: "silk-petal-blush",
    name: "Silk Petal Baked Blush",
    category: "Face",
    price: 32.0,
    oldPrice: null,
    rating: 4.9,
    reviews: 167,
    badge: "Bestseller",
    badgeClass: "",
    image: "images/eyes-face.webp",
    tagline: "Sunlit terracotta-baked blush with a soft-focus satin finish.",
    description: "Slow-baked for twelve hours for a whisper-light veil of buildable colour that melts seamlessly into bare skin or foundation.",
    ingredients: "Key Ingredients: Botanical Squalane, Chamomile Extract, Micro-Fine Pearl Pigments. Dermatologist Tested.",
    shades: [
      { name: "Sunlit Peach", hex: "#DF9480" },
      { name: "Dusty Rose", hex: "#C87B83" },
      { name: "Apricot Glow", hex: "#E2A37D" },
      { name: "Soft Berry", hex: "#A65B6B" }
    ]
  },
  {
    id: "glass-nectar-gloss",
    name: "Glass Nectar Shimmer Lip Gloss",
    category: "Lips",
    price: 21.0,
    oldPrice: null,
    rating: 4.8,
    reviews: 92,
    badge: "New",
    badgeClass: "badge-new",
    image: "images/lips-collection.webp",
    tagline: "Mirror-like cushion shine with zero stickiness.",
    description: "Infused with hyaluronic spheres and sweet almond oil for plumped, glass-like shine that wears beautifully solo or layered over lipstick.",
    ingredients: "Key Ingredients: Hyaluronic Acid Spheres, Sweet Almond Oil, Shea Butter, Vitamin E.",
    shades: [
      { name: "Champagne Glaze", hex: "#E0B5A4" },
      { name: "Blush Quartz", hex: "#D38E97" },
      { name: "Mulberry Spark", hex: "#944A64" }
    ]
  },
  {
    id: "luminous-pearl-highlighter",
    name: "Luminous Pearl Satin Highlighter",
    category: "Face",
    price: 34.0,
    oldPrice: null,
    rating: 4.8,
    reviews: 84,
    badge: "New",
    badgeClass: "badge-new",
    image: "images/eyes-face.webp",
    tagline: "Candlelit skin radiance with zero chunky glitter.",
    description: "Ultra-refined pearl pigments catch natural light across cheekbones, brow bones, and collarbones for a fresh, glass-skin finish.",
    ingredients: "Key Ingredients: Ethical Mica, Camellia Seed Oil, Vitamin C Ester. Non-Comedogenic.",
    shades: [
      { name: "Ivory Pearl", hex: "#EFE0D1" },
      { name: "Rose Champagne", hex: "#E4BFA9" },
      { name: "Golden Honey", hex: "#D4A373" }
    ]
  },
  {
    id: "dew-veil-primer",
    name: "Dew Veil Hydrating Glow Primer",
    category: "Face",
    price: 38.0,
    oldPrice: null,
    rating: 4.9,
    reviews: 119,
    badge: "Clean Formula",
    badgeClass: "",
    image: "images/sets-tools.webp",
    tagline: "Serum-infused illuminator that grips makeup for 12 hours.",
    description: "Housed in frosted apothecary glass, this breathable primer floods skin with niacinamide and rosewater for an instant lit-from-within canvas.",
    ingredients: "Key Ingredients: 5% Niacinamide, Damask Rosewater, Squalane, Glycerin. Fragrance-Free.",
    shades: [
      { name: "Sheer Radiance", hex: "#EFE2D2" },
      { name: "Warm Bronze Tint", hex: "#CFA184" }
    ]
  },
  {
    id: "atelier-brush-set",
    name: "Rose-Gold 6-Piece Atelier Brush Set",
    category: "Sets & Tools",
    price: 54.0,
    oldPrice: null,
    rating: 5.0,
    reviews: 136,
    badge: "Limited",
    badgeClass: "badge-new",
    image: "images/sets-tools.webp",
    tagline: "Cloud-soft synthetic bristles with quilted velvet travel pouch.",
    description: "Six hand-shaped vegan brushes covering powder, blush, contour, and eye blending, complete with a plush zip-top cosmetics pouch.",
    ingredients: "Materials: FSC-Certified Handles, Anodized Rose-Gold Ferrules, Ultra-Plush Cruelty-Free Taklon Fibres.",
    shades: [
      { name: "Blush Velvet Pouch", hex: "#D9A7A7" },
      { name: "Warm Ivory Pouch", hex: "#E8DCCE" }
    ]
  },
  {
    id: "signature-glow-edit",
    name: "The Signature Glow Edit Gift Set",
    category: "Sets & Tools",
    price: 78.0,
    oldPrice: 94.0,
    rating: 5.0,
    reviews: 89,
    badge: "Save €16",
    badgeClass: "badge-save",
    image: "images/hero-flatlay.webp",
    tagline: "Four full-size icons curated in a keepsake blush gift box.",
    description: "Includes Velvet Petal Lipstick, Champagne Dusk Quad, Silk Petal Blush, and Dew Veil Glow Drops — our most gifted luxury beauty edit.",
    ingredients: "Includes 4 Full-Size Clean Beauty Icons. 100% Vegan, Cruelty-Free & Gift-Ready.",
    shades: [
      { name: "Light–Medium Edit", hex: "#DEB49D" },
      { name: "Medium–Deep Edit", hex: "#A9725C" }
    ]
  },
  {
    id: "satin-sculpt-brow-duo",
    name: "Satin Sculpt Brow & Lash Duo",
    category: "Eyes",
    price: 29.0,
    oldPrice: null,
    rating: 4.7,
    reviews: 64,
    badge: "New",
    badgeClass: "badge-new",
    image: "images/hero-flatlay.webp",
    tagline: "Feathered brow hold paired with peptide lash conditioning.",
    description: "Shapes and lifts brows with flexible all-day hold while nourishing lashes with panthenol and castor botanicals.",
    ingredients: "Key Ingredients: Pro-Vitamin B5, Peptide Complex, Organic Castor Oil. Ophthalmologist Tested.",
    shades: [
      { name: "Clear Silk", hex: "#E8DFD5" },
      { name: "Soft Taupe", hex: "#9E8673" },
      { name: "Deep Espresso", hex: "#4B3832" }
    ]
  }
];

const FREE_SHIPPING_THRESHOLD = 50;
const SHIPPING_FEE = 5.95;

const state = {
  category: "All",
  search: "",
  sort: "featured",
  selectedShades: Object.fromEntries(PRODUCTS.map((p) => [p.id, 0])),
  cart: [],
  promoApplied: false,
  qvProductId: null,
  qvQty: 1
};

const fmt = (n) => "€" + n.toFixed(2);

const $ = (id) => document.getElementById(id);

function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2600);
}

function getFilteredProducts() {
  let list = PRODUCTS.filter((p) => {
    const matchCat = state.category === "All" || p.category === state.category;
    const q = state.search.trim().toLowerCase();
    const matchQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.shades.some((s) => s.name.toLowerCase().includes(q));
    return matchCat && matchQuery;
  });

  if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);

  return list;
}

function renderProducts() {
  const grid = $("productGrid");
  const empty = $("emptyState");
  const items = getFilteredProducts();

  $("resultsCount").textContent =
    items.length === 1 ? "Showing 1 product" : "Showing " + items.length + " products";

  if (!items.length) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }

  empty.classList.add("hidden");
  grid.innerHTML = items
    .map((p) => {
      const shadeIdx = state.selectedShades[p.id] || 0;
      const activeShade = p.shades[shadeIdx];
      const swatchesHtml = p.shades
        .map(
          (s, idx) =>
            `<button type="button" class="swatch-btn ${idx === shadeIdx ? "active" : ""}" style="background:${s.hex}" data-swatch-product="${p.id}" data-swatch-idx="${idx}" title="${s.name}" aria-label="Select shade ${s.name}"></button>`
        )
        .join("");

      return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="product-media">
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
            <span class="badge ${p.badgeClass}">${p.badge}</span>
            <button type="button" class="qv-trigger" data-qv="${p.id}">Quick View</button>
          </div>
          <div class="product-body">
            <div class="product-top-row">
              <span>${p.category}</span>
              <span><span class="stars">&#9733;</span> ${p.rating.toFixed(1)} (${p.reviews})</span>
            </div>
            <h3 class="product-title">${p.name}</h3>
            <p class="product-tagline">${p.tagline}</p>
            <div class="shade-picker">
              <span class="shade-label">Shade: <strong>${activeShade.name}</strong></span>
              <div class="swatch-row">${swatchesHtml}</div>
            </div>
            <div class="product-bottom">
              <div class="price-wrap">
                <span class="price-current">${fmt(p.price)}</span>
                ${p.oldPrice ? `<span class="price-old">${fmt(p.oldPrice)}</span>` : ""}
              </div>
              <button type="button" class="add-bag-btn" data-add="${p.id}">Add to Bag</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function addToCart(productId, shadeIdx = null, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const idx = shadeIdx !== null ? shadeIdx : state.selectedShades[productId] || 0;
  const shade = product.shades[idx];
  const key = product.id + "::" + shade.name;
  const existing = state.cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      key,
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      shadeName: shade.name,
      shadeHex: shade.hex,
      qty
    });
  }
  renderCart();
  showToast(`Added ${product.name} (${shade.name}) to bag`);
}

function getTotals() {
  const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = state.promoApplied ? subtotal * 0.15 : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = afterDiscount + shipping;
  const count = state.cart.reduce((sum, i) => sum + i.qty, 0);
  return { subtotal, discount, afterDiscount, shipping, total, count };
}

function renderCart() {
  const { subtotal, discount, afterDiscount, shipping, total, count } = getTotals();

  $("headerBagCount").textContent = String(count);
  $("drawerBagCount").textContent = "(" + count + ")";

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
  const pct = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);
  $("shippingFill").style.width = pct + "%";
  $("shippingText").innerHTML =
    afterDiscount >= FREE_SHIPPING_THRESHOLD
      ? "<strong>Unlocked!</strong> You qualify for complimentary tracked shipping."
      : `Add <strong>${fmt(remaining)}</strong> more for complimentary tracked shipping`;

  const listEl = $("cartItems");
  if (!state.cart.length) {
    listEl.innerHTML = `<div class="cart-empty">Your beauty bag is currently empty.<br />Explore shades and add your favourites.</div>`;
    $("openCheckoutBtn").disabled = true;
    $("openCheckoutBtn").style.opacity = "0.55";
  } else {
    $("openCheckoutBtn").disabled = false;
    $("openCheckoutBtn").style.opacity = "1";
    listEl.innerHTML = state.cart
      .map(
        (item) => `
          <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" />
            <div class="cart-item-info">
              <div class="cart-item-top">
                <span class="cart-item-title">${item.name}</span>
                <button type="button" class="cart-remove" data-remove="${item.key}" aria-label="Remove item">&times;</button>
              </div>
              <span class="cart-item-shade">
                <span class="shade-dot-mini" style="background:${item.shadeHex}"></span>
                ${item.shadeName}
              </span>
              <div class="cart-item-bottom">
                <div class="qty-stepper">
                  <button type="button" data-qty-minus="${item.key}" aria-label="Decrease quantity">&minus;</button>
                  <span>${item.qty}</span>
                  <button type="button" data-qty-plus="${item.key}" aria-label="Increase quantity">+</button>
                </div>
                <strong>${fmt(item.price * item.qty)}</strong>
              </div>
            </div>
          </div>
        `
      )
      .join("");
  }

  $("cartSubtotal").textContent = fmt(subtotal);
  if (state.promoApplied && discount > 0) {
    $("discountRow").classList.remove("hidden");
    $("cartDiscount").textContent = "−" + fmt(discount);
  } else {
    $("discountRow").classList.add("hidden");
  }
  $("cartShipping").textContent = shipping === 0 ? "Free" : fmt(shipping);
  $("cartTotal").textContent = fmt(total);
}

function openCart() {
  $("cartDrawer").classList.add("open");
  $("cartDrawer").setAttribute("aria-hidden", "false");
  $("backdrop").classList.remove("hidden");
}

function closeAllOverlays() {
  $("cartDrawer").classList.remove("open");
  $("cartDrawer").setAttribute("aria-hidden", "true");
  $("quickViewModal").classList.add("hidden");
  $("checkoutModal").classList.add("hidden");
  $("backdrop").classList.add("hidden");
}

function openQuickView(productId) {
  const p = PRODUCTS.find((x) => x.id === productId);
  if (!p) return;
  state.qvProductId = productId;
  state.qvQty = 1;
  const shadeIdx = state.selectedShades[productId] || 0;

  $("qvImage").src = p.image;
  $("qvImage").alt = p.name;
  $("qvBadge").textContent = p.badge;
  $("qvBadge").className = "badge qv-badge " + p.badgeClass;
  $("qvCategory").textContent = p.category;
  $("qvTitle").textContent = p.name;
  $("qvRating").textContent = `${p.rating.toFixed(1)} (${p.reviews} reviews)`;
  $("qvPrice").innerHTML = p.oldPrice
    ? `${fmt(p.price)} <span class="price-old">${fmt(p.oldPrice)}</span>`
    : fmt(p.price);
  $("qvDesc").textContent = p.description;
  $("qvIngredients").textContent = p.ingredients;
  $("qvQtyVal").textContent = "1";

  renderQvSwatches(p, shadeIdx);

  $("quickViewModal").classList.remove("hidden");
  $("backdrop").classList.remove("hidden");
}

function renderQvSwatches(p, activeIdx) {
  $("qvShadeName").textContent = p.shades[activeIdx].name;
  $("qvSwatches").innerHTML = p.shades
    .map(
      (s, idx) =>
        `<button type="button" class="swatch-btn ${idx === activeIdx ? "active" : ""}" style="background:${s.hex}" data-qv-swatch="${idx}" title="${s.name}" aria-label="Select shade ${s.name}"></button>`
    )
    .join("");
}

function openCheckout() {
  if (!state.cart.length) return;
  const { subtotal, discount, shipping, total } = getTotals();

  $("cartDrawer").classList.remove("open");
  $("checkoutFormView").classList.remove("hidden");
  $("checkoutSuccessView").classList.add("hidden");

  $("coItems").innerHTML = state.cart
    .map(
      (i) =>
        `<div class="co-line"><span>${i.qty}&times; ${i.name} (${i.shadeName})</span><strong>${fmt(i.price * i.qty)}</strong></div>`
    )
    .join("");

  $("coTotals").innerHTML = `
    <div class="co-line"><span>Subtotal</span><span>${fmt(subtotal)}</span></div>
    ${state.promoApplied ? `<div class="co-line" style="color:#2f6b4f"><span>Promo KATIE15</span><span>&minus;${fmt(discount)}</span></div>` : ""}
    <div class="co-line"><span>Shipping</span><span>${shipping === 0 ? "Free" : fmt(shipping)}</span></div>
    <div class="co-line" style="font-weight:700;font-size:1rem;padding-top:0.45rem;border-top:1px solid #eadcd5"><span>Total</span><span>${fmt(total)}</span></div>
  `;
  $("coSubmitTotal").textContent = fmt(total);

  $("checkoutModal").classList.remove("hidden");
  $("backdrop").classList.remove("hidden");
}

function setCategory(cat, scroll = false) {
  state.category = cat;
  document.querySelectorAll("#categoryTabs .tab-btn").forEach((btn) => {
    const active = btn.dataset.category === cat;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  renderProducts();
  if (scroll) {
    $("shop").scrollIntoView({ behavior: "smooth" });
  }
}

// Event delegation & bindings
document.addEventListener("click", (e) => {
  const swatch = e.target.closest("[data-swatch-product]");
  if (swatch) {
    const pid = swatch.dataset.swatchProduct;
    const idx = Number(swatch.dataset.swatchIdx);
    state.selectedShades[pid] = idx;
    renderProducts();
    return;
  }

  const addBtn = e.target.closest("[data-add]");
  if (addBtn) {
    addToCart(addBtn.dataset.add);
    return;
  }

  const qvBtn = e.target.closest("[data-qv]");
  if (qvBtn) {
    openQuickView(qvBtn.dataset.qv);
    return;
  }

  const qvSw = e.target.closest("[data-qv-swatch]");
  if (qvSw && state.qvProductId) {
    const idx = Number(qvSw.dataset.qvSwatch);
    state.selectedShades[state.qvProductId] = idx;
    const p = PRODUCTS.find((x) => x.id === state.qvProductId);
    if (p) renderQvSwatches(p, idx);
    renderProducts();
    return;
  }

  const tab = e.target.closest("#categoryTabs .tab-btn");
  if (tab) {
    setCategory(tab.dataset.category, false);
    return;
  }

  const jump = e.target.closest("[data-cat-jump]");
  if (jump) {
    setCategory(jump.dataset.catJump, true);
    return;
  }

  const navCat = e.target.closest("[data-nav-cat]");
  if (navCat) {
    setCategory(navCat.dataset.navCat, false);
    return;
  }

  const rm = e.target.closest("[data-remove]");
  if (rm) {
    state.cart = state.cart.filter((i) => i.key !== rm.dataset.remove);
    renderCart();
    return;
  }

  const minus = e.target.closest("[data-qty-minus]");
  if (minus) {
    const item = state.cart.find((i) => i.key === minus.dataset.qtyMinus);
    if (item) {
      item.qty -= 1;
      if (item.qty <= 0) state.cart = state.cart.filter((i) => i.key !== item.key);
      renderCart();
    }
    return;
  }

  const plus = e.target.closest("[data-qty-plus]");
  if (plus) {
    const item = state.cart.find((i) => i.key === plus.dataset.qtyPlus);
    if (item) {
      item.qty += 1;
      renderCart();
    }
  }
});

$("productSearch").addEventListener("input", (e) => {
  state.search = e.target.value;
  renderProducts();
});

$("productSort").addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderProducts();
});

$("resetFiltersBtn").addEventListener("click", () => {
  state.search = "";
  $("productSearch").value = "";
  state.sort = "featured";
  $("productSort").value = "featured";
  setCategory("All", false);
});

$("searchFocusBtn").addEventListener("click", () => {
  $("shop").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => $("productSearch").focus(), 350);
});

$("heroGiftBtn").addEventListener("click", () => setCategory("Sets & Tools", true));
$("heroQuickAdd").addEventListener("click", () => {
  addToCart("signature-glow-edit", 0, 1);
  openCart();
});

$("openCartBtn").addEventListener("click", openCart);
$("closeCartBtn").addEventListener("click", closeAllOverlays);
$("closeQvBtn").addEventListener("click", closeAllOverlays);
$("closeCheckoutBtn").addEventListener("click", closeAllOverlays);
$("backdrop").addEventListener("click", closeAllOverlays);

$("qvQtyMinus").addEventListener("click", () => {
  state.qvQty = Math.max(1, state.qvQty - 1);
  $("qvQtyVal").textContent = String(state.qvQty);
});

$("qvQtyPlus").addEventListener("click", () => {
  state.qvQty += 1;
  $("qvQtyVal").textContent = String(state.qvQty);
});

$("qvAddBtn").addEventListener("click", () => {
  if (!state.qvProductId) return;
  addToCart(state.qvProductId, state.selectedShades[state.qvProductId] || 0, state.qvQty);
  $("quickViewModal").classList.add("hidden");
  openCart();
});

$("promoForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const code = $("promoInput").value.trim().toUpperCase();
  const fb = $("promoFeedback");
  fb.classList.remove("hidden", "ok", "err");
  if (code === "KATIE15") {
    state.promoApplied = true;
    fb.textContent = "Code KATIE15 applied — 15% off your beauty bag!";
    fb.classList.add("ok");
    renderCart();
  } else {
    state.promoApplied = false;
    fb.textContent = "Invalid code. Try KATIE15 for 15% off.";
    fb.classList.add("err");
    renderCart();
  }
});

$("openCheckoutBtn").addEventListener("click", openCheckout);

$("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const { total, count } = getTotals();
  const ref = "#KM-2026-" + Math.floor(1000 + Math.random() * 8999);
  $("orderRef").textContent = ref;
  $("successSummary").innerHTML = `
    <div><strong>Customer:</strong> ${$("coFirstName").value} ${$("coLastName").value}</div>
    <div><strong>Delivering to:</strong> ${$("coAddress").value}, ${$("coCity").value}</div>
    <div><strong>Items:</strong> ${count} beauty product${count === 1 ? "" : "s"}</div>
    <div><strong>Demo Total:</strong> ${fmt(total)}</div>
  `;
  $("checkoutFormView").classList.add("hidden");
  $("checkoutSuccessView").classList.remove("hidden");
});

$("continueShoppingBtn").addEventListener("click", () => {
  state.cart = [];
  state.promoApplied = false;
  $("promoInput").value = "";
  $("promoFeedback").classList.add("hidden");
  renderCart();
  closeAllOverlays();
});

$("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = $("newsletterMsg");
  msg.textContent = "Welcome! Use code KATIE15 in your bag for 15% off.";
  msg.classList.remove("hidden");
  $("newsletterEmail").value = "";
});

// Initial render
renderProducts();
renderCart();
