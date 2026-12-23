/**
 * TOLQYN — Дүкен баптаулары
 * Нақты WhatsApp нөміріңізді тек төмендегі CONFIG объектісінде ауыстырыңыз.
 */
const CONFIG = {
  storeName: "TOLQYN",
  whatsappNumber: "77783685375", // "+" таңбасынсыз, мысалы: 77012345678
  whatsappDisplay: "+7 (778) 368-53-75",
  generalMessage:
    "Сәлеметсіз бе! TOLQYN дүкенінен гаджет таңдау бойынша кеңес алғым келеді.",
};

const PRODUCTS = [
  {
    id: "aura-studio-nc",
    name: "Aura Studio NC",
    category: "Аудио",
    price: 89900,
    oldPrice: 105000,
    badge: { text: "ХИТ", type: "hit" },
    image: "assets/headphones.jpg",
    shortDesc: "Белсенді шуды басу (ANC), 45 сағат батарея және жеңіл алюминий доға.",
    fullDesc:
      "Aura Studio NC күнделікті жолға да, студиялық тыңдалымға да арналған. Жұмсақ жастықшалары құлақты шаршатпайды, ал адаптивті шуды басу жүйесі қала шуын бір батырмамен өшіреді.",
    colors: [
      { name: "Мандарин", hex: "#E9724C" },
      { name: "Құм түстес", hex: "#D6C5AE" },
      { name: "Графит", hex: "#2A2D34" },
    ],
    specs: {
      "Батарея": "45 сағатқа дейін",
      "Байланыс": "Bluetooth 5.4 / AUX",
      "Шуды басу": "Адаптивті ANC (-42 дБ)",
      "Салмағы": "248 г",
    },
  },
  {
    id: "vertex-16-pro",
    name: "Vertex 16 Pro",
    category: "Смартфондар",
    price: 489000,
    oldPrice: null,
    badge: { text: "ЖАҢА", type: "new" },
    image: "assets/smartphone.jpg",
    shortDesc: "Титан корпус, 256 ГБ жады, 120 Гц OLED экран және үшті Pro камера.",
    fullDesc:
      "Vertex 16 Pro түнгі түсірілімде мінсіз айқындық беретін үшті 50 МП камерамен және күн сәулесінде де анық көрінетін OLED экранмен жабдықталған. Бір зарядпен кешке дейін еркін жетеді.",
    colors: [
      { name: "Кобальт көк", hex: "#385272" },
      { name: "Табиғи титан", hex: "#9E9B95" },
      { name: "Қара обсидиан", hex: "#1B1D22" },
    ],
    specs: {
      "Жады": "256 ГБ / 12 ГБ ОЗУ",
      "Экран": "6.3\" OLED, 120 Гц",
      "Камера": "3 × 50 МП Pro",
      "Қорғаныс": "IP68 суға төзімді",
    },
  },
  {
    id: "pulse-watch-ultra",
    name: "Pulse Watch Ultra",
    category: "Сағаттар",
    price: 149900,
    oldPrice: null,
    badge: { text: "ХИТ", type: "hit" },
    image: "assets/smartwatch.jpg",
    shortDesc: "AMOLED Always-On, GPS + пульсометр, 7 күнге дейін заряд және тоқыма бау.",
    fullDesc:
      "Спортқа да, кеңсеге де жарасатын титан смарт-сағат. Жүрек соғысын, ұйқы сапасын, қанықтықты және 100-ден астам жаттығу түрін дәл бақылайды.",
    colors: [
      { name: "Лайм-графит", hex: "#A8BF3C" },
      { name: "Күміс титан", hex: "#B7B4AD" },
      { name: "Коралл", hex: "#FF6A45" },
    ],
    specs: {
      "Корпус": "46 мм титан",
      "Автономдылық": "7 күнге дейін",
      "Суға төзімділік": "5 ATM (50 м)",
      "Навигация": "Қос жиілікті GPS",
    },
  },
  {
    id: "airdrop-mini-pro",
    name: "AirDrop Mini Pro",
    category: "Аудио",
    price: 42900,
    oldPrice: 49900,
    badge: { text: "-14%", type: "sale" },
    image: "assets/earbuds.jpg",
    shortDesc: "Ықшам TWS құлаққап, мөлдір дыбыс режимі және кейспен 30 сағат.",
    fullDesc:
      "Қалтаға оңай сыятын AirDrop Mini Pro құлаққаптары қоңырау кезінде дауысты айқын жеткізеді. IPX5 ылғалдан қорғанысы жаттығуға және жаңбырлы күндерге өте ыңғайлы.",
    colors: [
      { name: "Меруерт ақ / Кобальт", hex: "#2F66EE" },
      { name: "Қара мат", hex: "#23252B" },
      { name: "Ашық көк", hex: "#9EC2FF" },
    ],
    specs: {
      "Жұмыс уақыты": "30 сағат (кейспен)",
      "Қорғаныс": "IPX5",
      "Зарядтау": "USB-C / Сымсыз",
      "Микрофон": "6 ENC микрофон",
    },
  },
  {
    id: "boombeat-go",
    name: "BoomBeat Go",
    category: "Аудио",
    price: 29900,
    oldPrice: 35000,
    badge: { text: "-15%", type: "sale" },
    image: "assets/speaker.jpg",
    shortDesc: "360° көлемді дыбыс, IP67 су мен шаңнан қорғаныс және 16 сағат ойнату.",
    fullDesc:
      "Табиғат аясына, саяхатқа немесе үйдегі көңілді кешке арналған жарқын портативті колонка. Тоқыма қаптамасы берік, ал өрілген ілмегі кез келген сөмкеге іліп жүруге ыңғайлы.",
    colors: [
      { name: "Күн сәулесі сары", hex: "#E6C12E" },
      { name: "Коралл", hex: "#F2643D" },
      { name: "Көк", hex: "#2E60DC" },
    ],
    specs: {
      "Қуаты": "20 Вт 360° дыбыс",
      "Қорғаныс": "IP67 (су, шаң)",
      "Батарея": "16 сағатқа дейін",
      "Байланыс": "Bluetooth 5.3 + Stereo",
    },
  },
  {
    id: "typeflow-75",
    name: "TypeFlow 75%",
    category: "Аксессуарлар",
    price: 58900,
    oldPrice: null,
    badge: { text: "ЖАҢА", type: "new" },
    image: "assets/keyboard.jpg",
    shortDesc: "Механикалық сымсыз пернетақта, Hot-Swap және PBT перне қақпақтары.",
    fullDesc:
      "Бағдарламашылар, дизайнерлер және жайлы теруді бағалайтындарға арналған 75% форматты пернетақта. Бір мезгілде 3 құрылғыға қосылады және macOS / Windows жүйелерін қолдайды.",
    colors: [
      { name: "Ретро крем", hex: "#E4DFD3" },
      { name: "Кобальт-крем", hex: "#2D5FA8" },
      { name: "Графит", hex: "#383B42" },
    ],
    specs: {
      "Формат": "75% (82 перне)",
      "Қосылуы": "2.4G / BT 5.1 / USB-C",
      "Свитчтер": "Hot-Swap Linear",
      "Қолдауы": "macOS / Windows",
    },
  },
];

const CATEGORIES = ["Барлығы", "Аудио", "Смартфондар", "Сағаттар", "Аксессуарлар"];

const state = {
  category: "Барлығы",
  search: "",
  sort: "featured",
  selectedColors: Object.fromEntries(PRODUCTS.map((p) => [p.id, 0])),
  activeModalId: null,
};

const WA_ICON_SVG = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.66 15L2 22l5.15-1.35A10 10 0 1 0 12 2Zm0 18.1a8.06 8.06 0 0 1-4.12-1.13l-.3-.18-3.05.8.81-2.97-.2-.31A8.1 8.1 0 1 1 12 20.1Zm4.45-6.06c-.24-.12-1.44-.71-1.66-.79s-.39-.12-.55.12-.63.79-.77.95-.29.18-.53.06a6.65 6.65 0 0 1-1.96-1.21 7.38 7.38 0 0 1-1.36-1.69c-.14-.24 0-.37.1-.49s.24-.29.37-.43a1.65 1.65 0 0 0 .24-.41.45.45 0 0 0-.02-.43c-.06-.12-.55-1.32-.75-1.8s-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.31 2.74 2.74 0 0 0-.86 2.04 4.77 4.77 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.7 14 14 0 0 0 1.4.52 3.37 3.37 0 0 0 1.54.1 2.52 2.52 0 0 0 1.65-1.16 2.04 2.04 0 0 0 .14-1.16c-.06-.11-.22-.17-.47-.29Z"/></svg>`;

function formatPrice(value) {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₸";
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function buildProductMessage(product, colorName) {
  return `Сәлеметсіз бе! TOLQYN дүкенінен тапсырыс бергім келеді:\n• Тауар: ${product.name}\n• Түсі: ${colorName}\n• Бағасы: ${formatPrice(product.price)}\nҚоймада бар ма?`;
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (ch) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return map[ch];
  });
}

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  const list = PRODUCTS.filter((product) => {
    const matchesCat = state.category === "Барлығы" || product.category === state.category;
    const matchesQuery =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      product.shortDesc.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  if (state.sort === "price-asc") {
    return [...list].sort((a, b) => a.price - b.price);
  }
  if (state.sort === "price-desc") {
    return [...list].sort((a, b) => b.price - a.price);
  }
  return list;
}

function renderCategories() {
  const tabsEl = document.getElementById("category-tabs");
  tabsEl.innerHTML = CATEGORIES.map((cat) => {
    const count =
      cat === "Барлығы"
        ? PRODUCTS.length
        : PRODUCTS.filter((p) => p.category === cat).length;
    const isActive = state.category === cat;
    return `
      <button
        type="button"
        class="cat-tab${isActive ? " active" : ""}"
        role="tab"
        aria-selected="${isActive}"
        data-category="${escapeHtml(cat)}"
      >
        <span>${escapeHtml(cat)}</span>
        <span class="tab-count">${count}</span>
      </button>
    `;
  }).join("");
}

function renderProducts() {
  const gridEl = document.getElementById("product-grid");
  const countEl = document.getElementById("catalog-count");
  const emptyEl = document.getElementById("empty-state");
  const items = getFilteredProducts();

  countEl.textContent = `${items.length} тауар көрсетілуде`;

  if (items.length === 0) {
    gridEl.innerHTML = "";
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;
  gridEl.innerHTML = items
    .map((product) => {
      const colorIndex = state.selectedColors[product.id] ?? 0;
      const activeColor = product.colors[colorIndex];
      const waUrl = buildWhatsAppUrl(buildProductMessage(product, activeColor.name));
      const badgeHtml = product.badge
        ? `<span class="product-badge badge-${product.badge.type}">${escapeHtml(product.badge.text)}</span>`
        : "";
      const oldPriceHtml = product.oldPrice
        ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>`
        : "";

      const swatchesHtml = product.colors
        .map(
          (color, idx) => `
          <button
            type="button"
            class="swatch${idx === colorIndex ? " selected" : ""}"
            style="background:${color.hex}"
            aria-label="${escapeHtml(color.name)} түсін таңдау"
            title="${escapeHtml(color.name)}"
            data-product-id="${product.id}"
            data-color-index="${idx}"
          ></button>`
        )
        .join("");

      return `
        <article class="product-card" id="card-${product.id}">
          <button
            type="button"
            class="product-media js-open-modal"
            data-product-id="${product.id}"
            aria-label="${escapeHtml(product.name)} туралы толығырақ"
          >
            <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" width="600" height="600" />
            ${badgeHtml}
          </button>

          <div class="product-body">
            <div class="product-meta-row">
              <span class="product-category">${escapeHtml(product.category)}</span>
              <div class="swatches" aria-label="Түстер">${swatchesHtml}</div>
            </div>

            <h3 class="product-title">${escapeHtml(product.name)}</h3>
            <p class="product-desc">${escapeHtml(product.shortDesc)}</p>
            <p class="color-label">Түсі: <strong>${escapeHtml(activeColor.name)}</strong></p>

            <div class="product-footer">
              <div class="price-row">
                <span class="price-current">${formatPrice(product.price)}</span>
                ${oldPriceHtml}
              </div>

              <div class="card-actions">
                <button
                  type="button"
                  class="btn btn-outline js-open-modal"
                  data-product-id="${product.id}"
                >
                  Толығырақ
                </button>
                <a
                  href="${waUrl}"
                  class="btn btn-whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ${WA_ICON_SVG}
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const colorIndex = state.selectedColors[product.id] ?? 0;
  const activeColor = product.colors[colorIndex];
  const message = buildProductMessage(product, activeColor.name);
  const waUrl = buildWhatsAppUrl(message);

  const specsHtml = Object.entries(product.specs)
    .map(
      ([label, val]) => `
        <div>
          <dt>${escapeHtml(label)}</dt>
          <dd>${escapeHtml(val)}</dd>
        </div>`
    )
    .join("");

  const swatchesHtml = product.colors
    .map(
      (color, idx) => `
      <button
        type="button"
        class="swatch${idx === colorIndex ? " selected" : ""}"
        style="background:${color.hex}"
        aria-label="${escapeHtml(color.name)} түсін таңдау"
        title="${escapeHtml(color.name)}"
        data-product-id="${product.id}"
        data-color-index="${idx}"
      ></button>`
    )
    .join("");

  const bodyEl = document.getElementById("modal-body");
  bodyEl.innerHTML = `
    <div class="modal-image">
      <img src="${product.image}" alt="${escapeHtml(product.name)}" width="700" height="700" />
    </div>
    <div class="modal-info">
      <div class="modal-kicker">
        <span>${escapeHtml(product.category)}</span>
        <span class="stock-dot">Қоймада бар</span>
      </div>
      <h3 id="modal-title">${escapeHtml(product.name)}</h3>
      <p class="modal-desc">${escapeHtml(product.fullDesc)}</p>

      <dl class="modal-specs">${specsHtml}</dl>

      <div class="modal-colors">
        <span>Таңдалған түс: <strong>${escapeHtml(activeColor.name)}</strong></span>
        <div class="swatches">${swatchesHtml}</div>
      </div>

      <div class="price-row">
        <span class="price-current">${formatPrice(product.price)}</span>
        ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ""}
      </div>

      <a
        href="${waUrl}"
        class="btn btn-whatsapp btn-lg"
        id="modal-wa-order-btn"
        target="_blank"
        rel="noopener noreferrer"
      >
        ${WA_ICON_SVG}
        <span>WhatsApp арқылы тапсырыс беру</span>
      </a>
      <p class="modal-wa-preview">
        Дайын хабарлама: «${escapeHtml(product.name)} — ${escapeHtml(activeColor.name)}, ${formatPrice(product.price)}»
      </p>
    </div>
  `;
}

function openModal(productId) {
  state.activeModalId = productId;
  renderModal(productId);
  const modal = document.getElementById("product-modal");
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close").focus();
}

function closeModal() {
  state.activeModalId = null;
  const modal = document.getElementById("product-modal");
  modal.hidden = true;
  document.body.style.overflow = "";
}

function initStaticWhatsAppLinks() {
  const generalUrl = buildWhatsAppUrl(CONFIG.generalMessage);
  document.querySelectorAll(".js-general-wa").forEach((el) => {
    el.setAttribute("href", generalUrl);
  });
  const contactDisplay = document.getElementById("contact-phone-display");
  if (contactDisplay) {
    contactDisplay.textContent = `${CONFIG.whatsappDisplay} · Күн сайын 10:00–21:00`;
  }
  const footerDisplay = document.getElementById("footer-phone-display");
  if (footerDisplay) {
    footerDisplay.textContent = CONFIG.whatsappDisplay;
  }
}

function bindEvents() {
  // Category filter
  document.getElementById("category-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-tab");
    if (!btn) return;
    state.category = btn.dataset.category;
    renderCategories();
    renderProducts();
  });

  // Search
  document.getElementById("search-input").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  // Sort
  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  // Reset filters
  document.getElementById("reset-filters-btn").addEventListener("click", () => {
    state.category = "Барлығы";
    state.search = "";
    state.sort = "featured";
    document.getElementById("search-input").value = "";
    document.getElementById("sort-select").value = "featured";
    renderCategories();
    renderProducts();
  });

  // Delegated product clicks (swatch + modal)
  document.addEventListener("click", (e) => {
    const swatch = e.target.closest(".swatch");
    if (swatch) {
      const id = swatch.dataset.productId;
      const idx = Number(swatch.dataset.colorIndex);
      state.selectedColors[id] = idx;
      renderProducts();
      if (state.activeModalId === id) {
        renderModal(id);
      }
      return;
    }

    const openBtn = e.target.closest(".js-open-modal");
    if (openBtn) {
      openModal(openBtn.dataset.productId);
    }
  });

  // Modal close
  const modal = document.getElementById("product-modal");
  document.getElementById("modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.activeModalId) closeModal();
  });

  // Mobile menu
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  menuToggle.addEventListener("click", () => {
    const isHidden = mobileMenu.hidden;
    mobileMenu.hidden = !isHidden;
    menuToggle.setAttribute("aria-expanded", String(isHidden));
  });
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initStaticWhatsAppLinks();
  renderCategories();
  renderProducts();
  bindEvents();
});
