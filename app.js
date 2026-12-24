const RESTAURANT_CONFIG = {
  name: "THE APPETITE MOMOS",
  primaryWhatsApp: "8149751480",
  secondaryWhatsApp: "9158436456",
  minOrderAmount: 300,
  storageKey: "appetite_momos_cart_v1"
};

const HERO_SLIDES = [
  { image: "assets/banners/hero-1.jpg", fallback: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=1600&q=80" },
  { image: "assets/products/nonveg/tandoori-chicken.jpg", fallback: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1600&q=80" },
  { image: "assets/products/sides/peri-peri-fries.jpg", fallback: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1600&q=80" }
];

const MENU_ITEMS = [
  // VEG MOMOS (7)
  {
    id: "veg-simply-veg", name: "Simply Veg", category: "veg-momos", foodType: "veg",
    image: "assets/products/veg/simply-veg.jpg", description: "Classic garden-fresh vegetable momos with spicy chutney.",
    bestseller: true,
    priceOptions: { steamHalf: 80, steamFull: 120, friedHalf: 90, friedFull: 130 }
  },
  {
    id: "veg-simply-paneer", name: "Simply Paneer", category: "veg-momos", foodType: "veg",
    image: "assets/products/veg/simply-paneer.jpg", description: "Soft cottage cheese & herb filling.",
    bestseller: true,
    priceOptions: { steamHalf: 85, steamFull: 140, friedHalf: 95, friedFull: 150 }
  },
  {
    id: "veg-paneer-achari", name: "Paneer Achari", category: "veg-momos", foodType: "veg",
    image: "assets/products/veg/paneer-achari.jpg", description: "Tangy pickling-spice paneer stuffing.",
    priceOptions: { steamHalf: 95, steamFull: 175, friedHalf: 105, friedFull: 180 }
  },
  {
    id: "veg-tandoori-paneer", name: "Tandoori Paneer", category: "veg-momos", foodType: "veg",
    image: "assets/products/veg/tandoori-paneer.jpg", description: "Smoky tandoor-spiced fried paneer momos.",
    friedSpecial: true,
    priceOptions: { steamHalf: null, steamFull: null, friedHalf: 105, friedFull: 180 }
  },
  {
    id: "veg-chilli-cheese", name: "Chilli Cheese Veg", category: "veg-momos", foodType: "veg",
    image: "assets/products/veg/chilli-cheese-veg.jpg", description: "Melty cheese & green chilli crunch.",
    friedSpecial: true,
    priceOptions: { steamHalf: null, steamFull: null, friedHalf: 105, friedFull: 185 }
  },
  {
    id: "veg-peri-peri", name: "Peri Peri Veg", category: "veg-momos", foodType: "veg",
    image: "assets/products/veg/peri-peri-veg.jpg", description: "Fiery peri-peri dusted golden fried momos.",
    friedSpecial: true,
    priceOptions: { steamHalf: null, steamFull: null, friedHalf: 115, friedFull: 195 }
  },
  {
    id: "veg-exotic-mushroom", name: "Exotic Mushroom", category: "veg-momos", foodType: "veg",
    image: "assets/products/veg/exotic-mushroom.jpg", description: "Savory sautéed mushroom filling.",
    friedSpecial: true,
    priceOptions: { steamHalf: null, steamFull: null, friedHalf: 110, friedFull: 190 }
  },

  // NON-VEG MOMOS (6)
  {
    id: "nv-simply-chicken", name: "Simply Chicken", category: "nonveg-momos", foodType: "nonveg",
    image: "assets/products/nonveg/simply-chicken.jpg", description: "Juicy minced chicken momos.",
    bestseller: true,
    priceOptions: { steamHalf: 90, steamFull: 155, friedHalf: 100, friedFull: 165 }
  },
  {
    id: "nv-chicken-achari", name: "Chicken Achari", category: "nonveg-momos", foodType: "nonveg",
    image: "assets/products/nonveg/chicken-achari.jpg", description: "Zesty achari masala chicken filling.",
    priceOptions: { steamHalf: 95, steamFull: 175, friedHalf: 105, friedFull: 185 }
  },
  {
    id: "nv-chilli-cheese-chicken", name: "Chilli Cheese Chicken", category: "nonveg-momos", foodType: "nonveg",
    image: "assets/products/nonveg/chilli-cheese-chicken.jpg", description: "Spicy chicken loaded with melted cheese.",
    priceOptions: { steamHalf: 95, steamFull: 175, friedHalf: 105, friedFull: 185 }
  },
  {
    id: "nv-tandoori-chicken", name: "Tandoori Chicken", category: "nonveg-momos", foodType: "nonveg",
    image: "assets/products/nonveg/tandoori-chicken.jpg", description: "Char-kissed tandoori chicken fried momos.",
    friedSpecial: true,
    priceOptions: { steamHalf: null, steamFull: null, friedHalf: 105, friedFull: 185 }
  },
  {
    id: "nv-peri-peri-cheese-chicken", name: "Peri Peri Cheese Chicken", category: "nonveg-momos", foodType: "nonveg",
    image: "assets/products/nonveg/peri-peri-cheese-chicken.jpg", description: "Bold peri-peri & cheesy chicken momos.",
    friedSpecial: true,
    priceOptions: { steamHalf: null, steamFull: null, friedHalf: 115, friedFull: 195 }
  },
  {
    id: "nv-mutton-nawabi", name: "Mutton Nawabi", category: "nonveg-momos", foodType: "nonveg",
    image: "assets/products/nonveg/mutton-nawabi.jpg", description: "Richly spiced royal mutton momos.",
    friedSpecial: true,
    priceOptions: { steamHalf: null, steamFull: null, friedHalf: 120, friedFull: 200 }
  },

  // FRIES (4)
  { id: "fries-salted", name: "Simply Salted", category: "fries", foodType: "veg", image: "assets/products/sides/simply-salted.jpg", description: "Golden crispy salted fries.", priceOptions: { single: 89 } },
  { id: "fries-peri-peri", name: "Peri Peri", category: "fries", foodType: "veg", image: "assets/products/sides/peri-peri-fries.jpg", description: "Spicy peri-peri seasoned fries.", priceOptions: { single: 99 } },
  { id: "fries-cheesy", name: "Cheesy", category: "fries", foodType: "veg", image: "assets/products/sides/cheesy-fries.jpg", description: "Fries drizzled with warm cheese sauce.", priceOptions: { single: 119 } },
  { id: "fries-peri-cheese", name: "Peri Peri Cheese", category: "fries", foodType: "veg", image: "assets/products/sides/peri-peri-cheese-fries.jpg", description: "Fiery peri-peri fries with melted cheese.", priceOptions: { single: 129 } },

  // VEG SNACKS (4)
  { id: "snack-corn-dog", name: "Cheese Corn Dog (1 pc)", category: "veg-snacks", foodType: "veg", image: "assets/products/sides/cheese-corn-dog.jpg", description: "Crispy golden corn dog stuffed with cheese.", priceOptions: { single: 199 } },
  { id: "snack-corn-triangle", name: "Cheese Corn Triangle (6 pcs)", category: "veg-snacks", foodType: "veg", image: "assets/products/sides/cheese-corn-triangle.jpg", description: "Crunchy triangular cheese-corn bites.", priceOptions: { single: 119 } },
  { id: "snack-pizza-finger", name: "Cheese Pizza Finger (6 pcs)", category: "veg-snacks", foodType: "veg", image: "assets/products/sides/cheese-pizza-finger.jpg", description: "Pizza-seasoned cheese fingers.", priceOptions: { single: 129 } },
  { id: "snack-jalapeno-popper", name: "Cheese Jalapeno Popper (6 pcs)", category: "veg-snacks", foodType: "veg", image: "assets/products/sides/cheese-jalapeno-popper.jpg", description: "Cheesy jalapeno poppers.", priceOptions: { single: 129 } },

  // NON-VEG SNACKS (4)
  { id: "snack-chicken-popcorn", name: "Chicken Popcorn (10 pcs)", category: "nonveg-snacks", foodType: "nonveg", image: "assets/products/sides/chicken-popcorn.jpg", description: "Bite-sized crispy chicken popcorn.", priceOptions: { single: 109 } },
  { id: "snack-chicken-nuggets", name: "Chicken Nuggets (6 pcs)", category: "nonveg-snacks", foodType: "nonveg", image: "assets/products/sides/chicken-nuggets.jpg", description: "Classic golden chicken nuggets.", priceOptions: { single: 119 } },
  { id: "snack-fish-finger", name: "Fish Finger (8 pcs)", category: "nonveg-snacks", foodType: "nonveg", image: "assets/products/sides/fish-finger.jpg", description: "Crisp crumbed fish fingers.", priceOptions: { single: 229 } },
  { id: "snack-crab-lollipop", name: "Crab Lollipop (4 pcs)", category: "nonveg-snacks", foodType: "nonveg", image: "assets/products/sides/crab-lollipop.jpg", description: "Savory coastal crab lollipops.", priceOptions: { single: 189 } },

  // BEVERAGES (7)
  { id: "bev-chocolate-shake", name: "Chocolate Shake", category: "beverages", foodType: "veg", image: "assets/products/beverages/chocolate-shake.jpg", description: "Rich cocoa thick shake.", priceOptions: { single: 109 } },
  { id: "bev-cold-coffee", name: "Cold Coffee", category: "beverages", foodType: "veg", image: "assets/products/beverages/cold-coffee.jpg", description: "Chilled creamy cafe cold coffee.", priceOptions: { single: 109 } },
  { id: "bev-oreo-shake", name: "Oreo Shake", category: "beverages", foodType: "veg", image: "assets/products/beverages/oreo-shake.jpg", description: "Cookies & cream blended shake.", priceOptions: { single: 109 } },
  { id: "bev-strawberry-shake", name: "Strawberry Shake", category: "beverages", foodType: "veg", image: "assets/products/beverages/strawberry-shake.jpg", description: "Sweet berry milkshake.", priceOptions: { single: 119 } },
  { id: "bev-kitkat-shake", name: "KitKat Shake", category: "beverages", foodType: "veg", image: "assets/products/beverages/kitkat-shake.jpg", description: "Wafer-chocolate blended shake.", priceOptions: { single: 129 } },
  { id: "bev-mango-shake", name: "Mango Shake", category: "beverages", foodType: "veg", image: "assets/products/beverages/mango-shake.jpg", description: "Velvety mango shake.", priceOptions: { single: 119 } },
  { id: "bev-kesar-kulfi-shake", name: "Kesar Kulfi Shake", category: "beverages", foodType: "veg", image: "assets/products/beverages/kesar-kulfi-shake.jpg", description: "Saffron & kulfi inspired shake.", priceOptions: { single: 129 } },

  // MOJITO (4)
  { id: "mojito-masala-lemonade", name: "Masala Lemonade", category: "mojito", foodType: "veg", image: "assets/products/mojito/masala-lemonade.jpg", description: "Tangy spiced mint lemonade.", priceOptions: { single: 99 } },
  { id: "mojito-blue-curacao", name: "Blue Curacao", category: "mojito", foodType: "veg", image: "assets/products/mojito/blue-curacao.jpg", description: "Citrusy sparkling blue cooler.", priceOptions: { single: 99 } },
  { id: "mojito-chilli-guava", name: "Chilli Guava", category: "mojito", foodType: "veg", image: "assets/products/mojito/chilli-guava.jpg", description: "Sweet-spicy guava refresher.", priceOptions: { single: 109 } },
  { id: "mojito-pina-colada", name: "Pina Colada", category: "mojito", foodType: "veg", image: "assets/products/mojito/pina-colada.jpg", description: "Tropical pineapple & cream cooler.", priceOptions: { single: 119 } }
];

const CARD_STATE = {};
let cart = JSON.parse(localStorage.getItem(RESTAURANT_CONFIG.storageKey) || "[]");
let searchTerm = "";

const isMomo = (item) => item.category === "veg-momos" || item.category === "nonveg-momos";
const formatINR = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");

function getItemState(item) {
  if (!CARD_STATE[item.id]) {
    if (isMomo(item)) {
      const po = item.priceOptions;
      const canSteam = po.steamHalf !== null || po.steamFull !== null;
      const prep = canSteam ? "Steam" : "Fried";
      const size = prep === "Steam"
        ? (po.steamHalf !== null ? "Half" : "Full")
        : (po.friedHalf !== null ? "Half" : "Full");
      CARD_STATE[item.id] = { prep, size, qty: 1 };
    } else {
      CARD_STATE[item.id] = { prep: "Standard", size: "Regular", qty: 1 };
    }
  }
  return CARD_STATE[item.id];
}

function getSelectedPrice(item, state) {
  if (!isMomo(item)) return item.priceOptions.single;
  const key = (state.prep === "Steam" ? "steam" : "fried") + state.size;
  return item.priceOptions[key];
}

function fallbackSvg(label) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='450'><rect width='100%' height='100%' fill='#fff5cc'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#22201d' font-family='sans-serif' font-size='26' font-weight='700'>${encodeURIComponent(label)}</text></svg>`;
  return "data:image/svg+xml," + svg;
}

function renderCard(item, prefix = "grid") {
  const st = getItemState(item);
  const price = getSelectedPrice(item, st);
  const po = item.priceOptions;
  const steamHalfOk = po.steamHalf !== null;
  const steamFullOk = po.steamFull !== null;
  const friedHalfOk = po.friedHalf !== null;
  const friedFullOk = po.friedFull !== null;
  const halfOk = st.prep === "Steam" ? steamHalfOk : friedHalfOk;
  const fullOk = st.prep === "Steam" ? steamFullOk : friedFullOk;

  const controlsHtml = isMomo(item) ? `
    <div class="option-group">
      <button type="button" class="opt-btn ${st.prep === "Steam" ? "active" : ""} ${(!steamHalfOk && !steamFullOk) ? "disabled" : ""}" data-act="prep" data-id="${item.id}" data-val="Steam" ${(!steamHalfOk && !steamFullOk) ? "disabled" : ""}>Steam</button>
      <button type="button" class="opt-btn ${st.prep === "Fried" ? "active" : ""} ${(!friedHalfOk && !friedFullOk) ? "disabled" : ""}" data-act="prep" data-id="${item.id}" data-val="Fried" ${(!friedHalfOk && !friedFullOk) ? "disabled" : ""}>Fried</button>
    </div>
    <div class="option-group">
      <button type="button" class="opt-btn ${st.size === "Half" ? "active" : ""} ${!halfOk ? "disabled" : ""}" data-act="size" data-id="${item.id}" data-val="Half" ${!halfOk ? "disabled" : ""}>Half</button>
      <button type="button" class="opt-btn ${st.size === "Full" ? "active" : ""} ${!fullOk ? "disabled" : ""}" data-act="size" data-id="${item.id}" data-val="Full" ${!fullOk ? "disabled" : ""}>Full</button>
    </div>
  ` : "";

  return `
    <article class="product-card" data-card-id="${item.id}">
      <div class="card-img-box" data-zoom-id="${item.id}" data-prefix="${prefix}">
        <span class="card-diet-mark ${item.foodType}"></span>
        <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='${fallbackSvg(item.name)}'" />
      </div>
      <div class="card-body">
        <div class="card-title-row">
          <h4>${item.name}</h4>
          <span class="card-price" id="price-${prefix}-${item.id}">${formatINR(price)}</span>
        </div>
        <p class="card-desc">${item.description}</p>
        ${controlsHtml}
        <div class="card-footer">
          <div class="qty-box">
            <button type="button" data-act="qty" data-id="${item.id}" data-delta="-1">−</button>
            <span id="qty-${prefix}-${item.id}">${st.qty}</span>
            <button type="button" data-act="qty" data-id="${item.id}" data-delta="1">+</button>
          </div>
          <button type="button" class="btn btn-primary add-btn" data-act="add" data-id="${item.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

function renderAllMenus() {
  const q = searchTerm.trim().toLowerCase();
  const match = (it) => !q || it.name.toLowerCase().includes(q) || it.description.toLowerCase().includes(q);

  const byCat = (cat) => MENU_ITEMS.filter((i) => i.category === cat && match(i)).map((i) => renderCard(i, cat)).join("");
  document.getElementById("vegMomosGrid").innerHTML = byCat("veg-momos");
  document.getElementById("nonVegMomosGrid").innerHTML = byCat("nonveg-momos");
  document.getElementById("friesGrid").innerHTML = byCat("fries");
  document.getElementById("vegSnacksGrid").innerHTML = byCat("veg-snacks");
  document.getElementById("nonVegSnacksGrid").innerHTML = byCat("nonveg-snacks");
  document.getElementById("beveragesGrid").innerHTML = byCat("beverages");
  document.getElementById("mojitoGrid").innerHTML = byCat("mojito");

  const fillTrack = (id, list) => {
    document.getElementById(id).innerHTML = list.map((i) => renderCard(i, id)).join("");
  };
  fillTrack("trackBestsellers", MENU_ITEMS.filter((i) => i.bestseller));
  fillTrack("trackFried", MENU_ITEMS.filter((i) => i.friedSpecial));
  fillTrack("trackVegFav", MENU_ITEMS.filter((i) => i.category === "veg-momos").slice(0, 5));
  fillTrack("trackNonVegFav", MENU_ITEMS.filter((i) => i.category === "nonveg-momos"));
  fillTrack("trackSides", MENU_ITEMS.filter((i) => i.category === "fries" || i.category === "veg-snacks" || i.category === "nonveg-snacks").slice(0, 6));
  fillTrack("trackDrinks", MENU_ITEMS.filter((i) => i.category === "beverages" || i.category === "mojito").slice(0, 6));
}

function initHero() {
  const wrap = document.getElementById("heroSlides");
  wrap.innerHTML = HERO_SLIDES.map((s, idx) => `<div class="hero-slide ${idx === 0 ? "active" : ""}" style="background-image:url('${s.image}'),url('${s.fallback}')"></div>`).join("");
  let i = 0;
  setInterval(() => {
    i = (i + 1) % HERO_SLIDES.length;
    document.querySelectorAll(".hero-slide").forEach((el, n) => el.classList.toggle("active", n === i));
  }, 4500);
}

function saveCart() {
  localStorage.setItem(RESTAURANT_CONFIG.storageKey, JSON.stringify(cart));
  updateCartUI();
}

function addToCart(itemId) {
  const item = MENU_ITEMS.find((m) => m.id === itemId);
  if (!item) return;
  const st = getItemState(item);
  const unitPrice = getSelectedPrice(item, st);
  if (unitPrice === null) return;

  const key = `${item.id}__${st.prep}__${st.size}`;
  const existing = cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += st.qty;
  } else {
    cart.push({
      key, id: item.id, name: item.name, foodType: item.foodType,
      image: item.image, prep: st.prep, size: st.size, unitPrice, qty: st.qty
    });
  }
  saveCart();
  openCart();
}

function updateCartUI() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const total = cart.reduce((s, c) => s + c.qty * c.unitPrice, 0);

  document.getElementById("navCartCount").textContent = count;
  document.getElementById("floatCartCount").textContent = count;
  document.getElementById("floatCartTotal").textContent = formatINR(total);
  document.getElementById("cartGrandTotal").textContent = formatINR(total);

  const warn = document.getElementById("minOrderWarning");
  const checkoutBtn = document.getElementById("openCheckoutBtn");
  if (total < RESTAURANT_CONFIG.minOrderAmount) {
    warn.classList.remove("hidden");
    document.getElementById("minOrderShortfall").textContent = formatINR(RESTAURANT_CONFIG.minOrderAmount - total);
    checkoutBtn.disabled = true;
  } else {
    warn.classList.add("hidden");
    checkoutBtn.disabled = false;
  }

  const container = document.getElementById("cartItemsContainer");
  if (!cart.length) {
    container.innerHTML = `<p style="color:var(--muted);text-align:center;padding:24px;">Your bag is empty.</p>`;
    return;
  }

  container.innerHTML = cart.map((c) => `
    <div class="cart-item">
      <img src="${c.image}" alt="${c.name}" onerror="this.src='${fallbackSvg(c.name)}'" />
      <div class="cart-item-meta">
        <strong>${c.name}</strong>
        <small>${c.prep} • ${c.size} • ${formatINR(c.unitPrice)} each</small>
        <div style="display:flex;align-items:center;gap:8px;margin-top:6px;">
          <button type="button" class="opt-btn" data-cart-act="dec" data-key="${c.key}">−</button>
          <span>${c.qty}</span>
          <button type="button" class="opt-btn" data-cart-act="inc" data-key="${c.key}">+</button>
          <strong style="margin-left:auto;">${formatINR(c.qty * c.unitPrice)}</strong>
          <button type="button" class="opt-btn" data-cart-act="rm" data-key="${c.key}">✕</button>
        </div>
      </div>
    </div>
  `).join("");
}

function openCart() {
  document.getElementById("drawerBackdrop").classList.remove("hidden");
  document.getElementById("cartDrawer").classList.remove("hidden");
}
function closeCart() {
  document.getElementById("drawerBackdrop").classList.add("hidden");
  document.getElementById("cartDrawer").classList.add("hidden");
}

function openLightbox(item) {
  const img = document.getElementById("lightboxImg");
  img.src = item.image;
  img.onerror = () => { img.src = fallbackSvg(item.name); };
  img.alt = item.name;
  document.getElementById("lightboxCaption").textContent = item.name;
  document.getElementById("lightboxModal").classList.remove("hidden");
}

// Event delegation for cards & carousels
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-act]");
  if (btn) {
    const id = btn.dataset.id;
    const act = btn.dataset.act;
    const item = MENU_ITEMS.find((m) => m.id === id);
    if (!item) return;
    const st = getItemState(item);

    if (act === "prep") {
      st.prep = btn.dataset.val;
      const po = item.priceOptions;
      if (st.prep === "Steam" && st.size === "Half" && po.steamHalf === null) st.size = "Full";
      if (st.prep === "Steam" && st.size === "Full" && po.steamFull === null) st.size = "Half";
      if (st.prep === "Fried" && st.size === "Half" && po.friedHalf === null) st.size = "Full";
      if (st.prep === "Fried" && st.size === "Full" && po.friedFull === null) st.size = "Half";
      renderAllMenus();
    } else if (act === "size") {
      if (getSelectedPrice(item, { ...st, size: btn.dataset.val }) !== null) {
        st.size = btn.dataset.val;
        renderAllMenus();
      }
    } else if (act === "qty") {
      st.qty = Math.max(1, st.qty + Number(btn.dataset.delta));
      renderAllMenus();
    } else if (act === "add") {
      addToCart(id);
    }
    return;
  }

  const arrow = e.target.closest(".arrow-btn");
  if (arrow) {
    const track = document.getElementById(arrow.dataset.track);
    track.scrollBy({ left: Number(arrow.dataset.dir) * 310, behavior: "smooth" });
  }
});

// Single-click & double-tap/click image zoom
let lastTap = 0;
document.addEventListener("click", (e) => {
  const box = e.target.closest("[data-zoom-id]");
  if (!box) return;
  const now = Date.now();
  const item = MENU_ITEMS.find((m) => m.id === box.dataset.zoom-id || m.id === box.getAttribute("data-zoom-id"));
  if (!item) return;
  if (now - lastTap < 340 || e.detail === 2) {
    openLightbox(item);
  }
  lastTap = now;
});

document.getElementById("cartItemsContainer").addEventListener("click", (e) => {
  const b = e.target.closest("[data-cart-act]");
  if (!b) return;
  const entry = cart.find((c) => c.key === b.dataset.key);
  if (!entry) return;
  if (b.dataset.cartAct === "inc") entry.qty += 1;
  if (b.dataset.cartAct === "dec") entry.qty = Math.max(1, entry.qty - 1);
  if (b.dataset.cartAct === "rm") cart = cart.filter((c) => c.key !== b.dataset.key);
  saveCart();
});

// Carousel auto-scroll with hover pause
document.querySelectorAll(".carousel-track").forEach((track) => {
  let paused = false;
  track.addEventListener("mouseenter", () => (paused = true));
  track.addEventListener("mouseleave", () => (paused = false));
  setInterval(() => {
    if (paused) return;
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 8) track.scrollTo({ left: 0, behavior: "smooth" });
    else track.scrollBy({ left: 300, behavior: "smooth" });
  }, 4000);
});

// Search & Nav
document.getElementById("searchToggleBtn").addEventListener("click", () => {
  document.getElementById("searchDrawer").classList.toggle("hidden");
  document.getElementById("menuSearchInput").focus();
});
document.getElementById("menuSearchInput").addEventListener("input", (e) => { searchTerm = e.target.value; renderAllMenus(); });
document.getElementById("clearSearchBtn").addEventListener("click", () => { searchTerm = ""; document.getElementById("menuSearchInput").value = ""; renderAllMenus(); });
document.getElementById("hamburgerBtn").addEventListener("click", () => document.getElementById("mainNav").classList.toggle("open"));

// Cart & Checkout
document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("floatingCartBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
document.getElementById("drawerBackdrop").addEventListener("click", closeCart);

document.getElementById("openCheckoutBtn").addEventListener("click", () => {
  const total = cart.reduce((s, c) => s + c.qty * c.unitPrice, 0);
  if (total < RESTAURANT_CONFIG.minOrderAmount) return;
  closeCart();
  document.getElementById("checkoutSummary").innerHTML =
    cart.map((c) => `<div>${c.qty} × ${c.name} (${c.prep}, ${c.size}) — ${formatINR(c.qty * c.unitPrice)}</div>`).join("") +
    `<hr style="margin:8px 0;"><strong>Grand Total: ${formatINR(total)}</strong>`;
  document.getElementById("checkoutForm").classList.remove("hidden");
  document.getElementById("waConfirmBox").classList.add("hidden");
  document.getElementById("checkoutModal").classList.remove("hidden");
});

document.getElementById("closeCheckoutBtn").addEventListener("click", () => document.getElementById("checkoutModal").classList.add("hidden"));
document.getElementById("closeLightboxBtn").addEventListener("click", () => document.getElementById("lightboxModal").classList.add("hidden"));
document.getElementById("doneOrderBtn").addEventListener("click", () => document.getElementById("checkoutModal").classList.add("hidden"));

document.getElementById("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const err = document.getElementById("checkoutError");
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const flat = document.getElementById("custFlat").value.trim();
  const area = document.getElementById("custArea").value.trim();
  const landmark = document.getElementById("custLandmark").value.trim();
  const pincode = document.getElementById("custPincode").value.trim();
  const notes = document.getElementById("custNotes").value.trim() || "None";
  const orderType = document.querySelector('input[name="orderType"]:checked').value;

  if (!name || !/^\d{10}$/.test(phone) || !flat || !area || !landmark || !/^\d{6}$/.test(pincode)) {
    err.textContent = "Please fill all required fields with a valid 10-digit mobile number and 6-digit pincode.";
    err.classList.remove("hidden");
    return;
  }
  err.classList.add("hidden");

  const orderId = "AM-" + Date.now().toString().slice(-6);
  const total = cart.reduce((s, c) => s + c.qty * c.unitPrice, 0);
  const itemsText = cart.map((c) => `• ${c.name} | ${c.prep} | ${c.size} | Qty: ${c.qty} | ${formatINR(c.qty * c.unitPrice)}`).join("\n");
  const fullAddress = `${flat}, ${area} - ${pincode}`;

  const message = [
    "THE APPETITE MOMOS – NEW ORDER",
    `Order ID: ${orderId}`,
    `Customer Name: ${name}`,
    `Mobile Number: ${phone}`,
    `Order Type: ${orderType}`,
    `Full Delivery Address: ${fullAddress}`,
    `Landmark: ${landmark}`,
    "Order Items:",
    itemsText,
    `Grand Total: ${formatINR(total)}`,
    `Customer Instructions: ${notes}`
  ].join("\n");

  const waUrl = `https://wa.me/91${RESTAURANT_CONFIG.primaryWhatsApp}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, "_blank", "noopener");

  document.getElementById("confirmOrderId").textContent = orderId;
  document.getElementById("checkoutForm").classList.add("hidden");
  document.getElementById("waConfirmBox").classList.remove("hidden");
});

// Logo fallback
document.querySelectorAll('img[data-fallback="logo"]').forEach((img) => {
  img.addEventListener("error", () => { img.src = fallbackSvg("APPETITE"); });
});

const quickMsg = encodeURIComponent("Hello THE APPETITE MOMOS! I would like to place an order.");
document.getElementById("contactWhatsAppBtn").href = `https://wa.me/91${RESTAURANT_CONFIG.primaryWhatsApp}?text=${quickMsg}`;
document.getElementById("footerWhatsAppBtn").href = `https://wa.me/91${RESTAURANT_CONFIG.primaryWhatsApp}?text=${quickMsg}`;
document.getElementById("yearSpan").textContent = new Date().getFullYear();

initHero();
renderAllMenus();
updateCartUI();
