/* ═══════════════════════════════════════════════════════════════
   JAMU NUSANTARA — MAIN SCRIPT
   All logic: Products · Cart · Checkout · Konsultasi · Loading
   ═══════════════════════════════════════════════════════════════

   TABLE OF CONTENTS
   ─────────────────
   01. CONFIG & CONSTANTS
   02. PRODUCT DATA
   03. CART STATE & STORAGE
   04. UTILITY FUNCTIONS
   05. LOADING SCREEN
   06. NAVIGATION (Scroll · Burger · Active Link)
   07. PRODUCT RENDERING (Shop Grid · Featured Grid · Footer List)
   08. PRODUCT FILTER
   09. PRODUCT DETAIL MODAL
   10. CART SYSTEM (Open/Close · Add · Remove · Update · Render)
   11. CHECKOUT MODAL
   12. CHECKOUT FORM VALIDATION & WA MESSAGE
   13. KONSULTASI MODAL & FORM
   14. QUICK CONSULT FORM (Contact Section)
   15. LEGAL MODALS
   16. TOAST NOTIFICATIONS
   17. SCROLL REVEAL ANIMATION
   18. SCROLL-TO-TOP BUTTON
   19. FOOTER YEAR
   20. INTERSECTION OBSERVER (Nav Active)
   21. GLOBAL EVENT LISTENERS & KEYBOARD HANDLING
   22. INIT
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ═══════════════════════════════════════════════════════════════
   01. CONFIG & CONSTANTS
   ═══════════════════════════════════════════════════════════════ */
const CONFIG = {
  /** Nomor WhatsApp penjual — format internasional tanpa + */
  WA_NUMBER: '6281234567890',

  /** Ongkir flat default (0 = dikonfirmasi via WA) */
  FLAT_SHIPPING: 0,

  /** Format mata uang */
  CURRENCY_LOCALE: 'id-ID',
  CURRENCY_CODE:   'IDR',

  /** Toast duration (ms) */
  TOAST_DURATION: 3000,

  /** Jumlah produk di featured strip */
  FEATURED_COUNT: 6,

  /** Storage key untuk cart */
  CART_STORAGE_KEY: 'jamu_cart_v1',

  /** Delay loading screen (ms) */
  LOADING_MIN_DURATION: 1800,
};

/* ═══════════════════════════════════════════════════════════════
   02. PRODUCT DATA
   ─────────────────────────────────────────────────────────────
   Untuk menambah produk baru:
   1. Copy salah satu object di bawah
   2. Ganti id (harus unik, angka increment)
   3. Isi semua field
   4. Upload gambar ke /assets/images/
   5. Reload — otomatis muncul di Shop & Featured
   ═══════════════════════════════════════════════════════════════ */
const products = [
  {
    id: 1,
    name: 'Kunyit Asam Segar',
    tagline: 'Detoks alami, kulit cerah, perut nyaman. Favorit sepanjang masa.',
    price: 18000,
    volume: '300 ml',
    category: 'detox',
    image: 'assets/images/kunyit-asam.jpg',
    emoji: '🌾',
    featured: true,
    inStock: true,
    composition: [
      'Kunyit segar pilihan',
      'Asam jawa asli',
      'Gula aren alami',
      'Air matang bersih',
      'Garam himalaya (sejumput)',
    ],
    instructions: `
      <p><strong>Cara Konsumsi:</strong></p>
      <p>Minum 1 botol (300 ml) setiap pagi sebelum makan, atau bisa juga sore hari sebagai minuman segar.</p>
      <p><strong>Penyimpanan:</strong></p>
      <p>Simpan di kulkas, konsumsi dalam 3 hari setelah diterima. Kocok sebelum diminum.</p>
      <p><strong>Terbaik Dikonsumsi:</strong> Dingin atau suhu ruang.</p>
    `,
    disclaimer: `Produk herbal tradisional, bukan obat. Tidak cocok untuk ibu hamil trimester pertama dan penderita maag akut. Konsultasikan dengan dokter jika memiliki kondisi kesehatan khusus. Belum terdaftar BPOM/PIRT.`,
  },
  {
    id: 2,
    name: 'Beras Kencur Klasik',
    tagline: 'Stamina prima, badan segar, cocok untuk semua usia.',
    price: 15000,
    volume: '300 ml',
    category: 'stamina',
    image: 'assets/images/beras-kencur.jpg',
    emoji: '🌿',
    featured: true,
    inStock: true,
    composition: [
      'Beras putih pilihan',
      'Kencur segar',
      'Gula aren murni',
      'Jahe merah (sedikit)',
      'Air matang bersih',
    ],
    instructions: `
      <p><strong>Cara Konsumsi:</strong></p>
      <p>Minum 1 botol sehari, pagi atau sore hari. Anak-anak usia 6+ bisa minum setengah botol.</p>
      <p><strong>Penyimpanan:</strong></p>
      <p>Simpan di kulkas, konsumsi dalam 3 hari. Kocok terlebih dahulu sebelum diminum.</p>
      <p><strong>Terbaik Dikonsumsi:</strong> Dingin atau suhu ruang.</p>
    `,
    disclaimer: `Produk herbal tradisional, bukan obat. Hati-hati untuk penderita diabetes karena mengandung gula aren. Konsultasikan dengan dokter untuk penggunaan pada anak di bawah 6 tahun. Belum terdaftar BPOM/PIRT.`,
  },
  {
    id: 3,
    name: 'Temulawak Madu',
    tagline: 'Nafsu makan meningkat, hati sehat, cocok untuk anak & dewasa.',
    price: 20000,
    volume: '300 ml',
    category: 'digestive',
    image: 'assets/images/temulawak.jpg',
    emoji: '🍯',
    featured: true,
    inStock: true,
    composition: [
      'Temulawak segar grade A',
      'Madu murni asli',
      'Kayu manis bubuk',
      'Lada hitam (sejumput)',
      'Air matang bersih',
    ],
    instructions: `
      <p><strong>Cara Konsumsi:</strong></p>
      <p>Minum 1 botol sehari, 30 menit sebelum makan untuk hasil optimal. Bisa juga diminum saat perut terasa tidak nyaman.</p>
      <p><strong>Penyimpanan:</strong></p>
      <p>Simpan di kulkas, konsumsi dalam 3 hari. Endapan wajar, kocok sebelum diminum.</p>
    `,
    disclaimer: `Produk herbal tradisional, bukan obat. Mengandung madu, tidak disarankan untuk bayi di bawah 1 tahun. Konsultasikan dengan dokter jika sedang mengonsumsi obat pengencer darah. Belum terdaftar BPOM/PIRT.`,
  },
  {
    id: 4,
    name: 'Jahe Merah Sereh',
    tagline: 'Hangat dari dalam, imunitas kuat, cocok saat cuaca dingin.',
    price: 17000,
    volume: '250 ml',
    category: 'stamina',
    image: 'assets/images/jahe-merah.jpg',
    emoji: '🔥',
    featured: true,
    inStock: true,
    composition: [
      'Jahe merah segar',
      'Sereh batang segar',
      'Gula aren asli',
      'Kayu manis batang',
      'Cengkeh (sejumput)',
      'Air matang bersih',
    ],
    instructions: `
      <p><strong>Cara Konsumsi:</strong></p>
      <p>Minum 1 botol saat badan terasa masuk angin atau cuaca dingin. Bisa diminum hangat dengan cara rendam botol di air hangat 5 menit.</p>
      <p><strong>Penyimpanan:</strong></p>
      <p>Simpan di kulkas atau suhu ruang, konsumsi dalam 2 hari. Kocok sebelum diminum.</p>
    `,
    disclaimer: `Produk herbal tradisional, bukan obat. Rasa pedas/hangat normal dari jahe merah. Tidak disarankan untuk penderita GERD akut. Konsultasikan dengan dokter jika sedang hamil. Belum terdaftar BPOM/PIRT.`,
  },
  {
    id: 5,
    name: 'Sirih Kunci Cantik',
    tagline: 'Keputihan teratasi, badan segar, kulit glowing alami.',
    price: 22000,
    volume: '300 ml',
    category: 'beauty',
    image: 'assets/images/sirih-kunci.jpg',
    emoji: '✨',
    featured: true,
    inStock: true,
    composition: [
      'Daun sirih segar pilihan',
      'Kunci pepet (Kaempferia rotunda)',
      'Kunyit putih',
      'Asam jawa sedikit',
      'Gula aren',
      'Air matang bersih',
    ],
    instructions: `
      <p><strong>Cara Konsumsi:</strong></p>
      <p>Minum 1 botol setiap pagi hari, sebelum makan. Konsumsi rutin 1–2 minggu untuk hasil optimal.</p>
      <p><strong>Penyimpanan:</strong></p>
      <p>Simpan di kulkas, konsumsi dalam 3 hari. Kocok sebelum diminum.</p>
      <p><strong>Catatan:</strong> Warna hijau alami dari daun sirih adalah normal.</p>
    `,
    disclaimer: `Produk herbal tradisional, bukan obat. Khusus wanita dewasa. Tidak untuk ibu hamil. Jika gejala berlanjut, konsultasikan ke dokter. Belum terdaftar BPOM/PIRT.`,
  },
  {
    id: 6,
    name: 'Lidah Buaya Aloe Fresh',
    tagline: 'Pencernaan lancar, kulit lembap, efek pendingin alami.',
    price: 19000,
    volume: '350 ml',
    category: 'digestive',
    image: 'assets/images/lidah-buaya.jpg',
    emoji: '💚',
    featured: true,
    inStock: true,
    composition: [
      'Gel lidah buaya segar',
      'Air kelapa muda',
      'Jeruk nipis segar',
      'Gula aren cair',
      'Garam himalaya',
    ],
    instructions: `
      <p><strong>Cara Konsumsi:</strong></p>
      <p>Minum 1 botol setiap sore atau malam hari. Cocok juga dikonsumsi setelah makan pedas.</p>
      <p><strong>Penyimpanan:</strong></p>
      <p>Harus disimpan di kulkas, konsumsi dalam 2 hari. Tekstur gel normal, kocok sebelum diminum.</p>
    `,
    disclaimer: `Produk herbal tradisional, bukan obat. Efek pencahar ringan normal. Tidak disarankan dikonsumsi berlebihan (max 1 botol/hari). Tidak untuk anak di bawah 5 tahun. Belum terdaftar BPOM/PIRT.`,
  },
  {
    id: 7,
    name: 'Wedang Uwuh Premium',
    tagline: 'Rempah lengkap, tubuh hangat, aroma yang menenangkan jiwa.',
    price: 25000,
    volume: '400 ml',
    category: 'stamina',
    image: 'assets/images/wedang-uwuh.jpg',
    emoji: '☕',
    featured: false,
    inStock: true,
    composition: [
      'Jahe merah segar',
      'Kayu manis batang',
      'Cengkeh pilihan',
      'Pala bubuk (sedikit)',
      'Kayu secang (pewarna alami)',
      'Gula batu asli',
    ],
    instructions: `
      <p><strong>Cara Konsumsi:</strong></p>
      <p>Sajikan hangat sebagai wedang. Bisa direbus ulang jika ingin lebih panas. Minum 1 botol per hari, cocok di pagi atau malam hari.</p>
      <p><strong>Penyimpanan:</strong></p>
      <p>Simpan di kulkas, konsumsi dalam 3 hari. Warna merah alami dari kayu secang.</p>
    `,
    disclaimer: `Produk herbal tradisional, bukan obat. Minuman rempah dengan rasa hangat kuat. Tidak disarankan diminum dingin. Tidak untuk penderita hipertensi berat. Belum terdaftar BPOM/PIRT.`,
  },
  {
    id: 8,
    name: 'Kunyit Putih Pelangsing',
    tagline: 'Bantu jaga berat badan ideal, metabolisme meningkat.',
    price: 23000,
    volume: '300 ml',
    category: 'beauty',
    image: 'assets/images/kunyit-putih.jpg',
    emoji: '🌸',
    featured: false,
    inStock: true,
    composition: [
      'Kunyit putih (Kaempferia rotunda)',
      'Temulawak',
      'Jeruk nipis segar',
      'Madu murni',
      'Air matang bersih',
    ],
    instructions: `
      <p><strong>Cara Konsumsi:</strong></p>
      <p>Minum 1 botol setiap pagi sebelum sarapan. Konsumsi rutin minimal 2 minggu untuk hasil optimal. Imbangi dengan pola makan sehat.</p>
      <p><strong>Penyimpanan:</strong></p>
      <p>Simpan di kulkas, konsumsi dalam 3 hari. Kocok sebelum diminum.</p>
    `,
    disclaimer: `Produk herbal pendukung diet, bukan obat pelangsing. Tidak menggantikan pola makan sehat dan olahraga. Tidak untuk ibu hamil dan menyusui. Belum terdaftar BPOM/PIRT.`,
  },
  {
    id: 9,
    name: 'Daun Pepaya Pahit',
    tagline: 'Detoks mendalam, demam berdarah pencegahan, anti radang.',
    price: 16000,
    volume: '200 ml',
    category: 'detox',
    image: 'assets/images/daun-pepaya.jpg',
    emoji: '🍃',
    featured: false,
    inStock: false,
    composition: [
      'Daun pepaya muda segar',
      'Madu murni (pemanis alami)',
      'Jahe sedikit (penetral rasa pahit)',
      'Air matang bersih',
    ],
    instructions: `
      <p><strong>Cara Konsumsi:</strong></p>
      <p>Minum 100 ml (setengah botol) dua kali sehari. Rasa pahit adalah normal dan merupakan zat aktif utamanya.</p>
      <p><strong>Tips:</strong> Tutup hidung saat minum jika tidak tahan rasa pahit.</p>
      <p><strong>Penyimpanan:</strong></p>
      <p>Simpan di kulkas, konsumsi dalam 2 hari.</p>
    `,
    disclaimer: `Produk herbal tradisional, bukan obat. SANGAT PAHIT — tidak disarankan untuk anak-anak. Tidak untuk ibu hamil. Tidak digunakan sebagai pengganti pengobatan medis DBD. Segera ke dokter jika gejala DBD berlanjut. Belum terdaftar BPOM/PIRT.`,
  },
];


/* ═══════════════════════════════════════════════════════════════
   03. CART STATE & STORAGE
   ═══════════════════════════════════════════════════════════════ */

/** Cart state: array of { id, quantity } */
let cart = [];

/** Currently viewed product in modal */
let currentProductId = null;

/** Load cart from localStorage */
function loadCart() {
  try {
    const saved = localStorage.getItem(CONFIG.CART_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Validate & sanitize stored cart
      cart = Array.isArray(parsed)
        ? parsed.filter(item =>
            typeof item.id === 'number' &&
            typeof item.quantity === 'number' &&
            item.quantity > 0 &&
            products.find(p => p.id === item.id)
          )
        : [];
    }
  } catch {
    cart = [];
  }
}

/** Save cart to localStorage */
function saveCart() {
  try {
    localStorage.setItem(CONFIG.CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Storage unavailable — continue silently
  }
}

/** Get cart item by product id */
function getCartItem(productId) {
  return cart.find(item => item.id === productId) || null;
}

/** Get total item count in cart */
function getCartCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

/** Get cart subtotal */
function getCartSubtotal() {
  return cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return product ? sum + product.price * item.quantity : sum;
  }, 0);
}


/* ═══════════════════════════════════════════════════════════════
   04. UTILITY FUNCTIONS
   ═══════════════════════════════════════════════════════════════ */

/** Format number as Indonesian Rupiah */
function formatRupiah(amount) {
  return new Intl.NumberFormat(CONFIG.CURRENCY_LOCALE, {
    style: 'currency',
    currency: CONFIG.CURRENCY_CODE,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Sanitize string for use in HTML to prevent XSS */
function sanitizeHTML(str) {
  const div = document.createElement('div');
  div.textContent = String(str);
  return div.innerHTML;
}

/** Sanitize string for WhatsApp URL encoding */
function sanitizeWA(str) {
  return String(str).replace(/[<>"']/g, '');
}

/** Clamp number between min and max */
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/** Validate Indonesian phone number */
function isValidPhone(phone) {
  const cleaned = phone.replace(/[\s\-().+]/g, '');
  return /^(0|62|8)\d{8,13}$/.test(cleaned);
}

/** Normalize phone number to 62xxx format */
function normalizePhone(phone) {
  const cleaned = phone.replace(/[\s\-().+]/g, '');
  if (cleaned.startsWith('0'))    return '62' + cleaned.slice(1);
  if (cleaned.startsWith('62'))   return cleaned;
  if (cleaned.startsWith('8'))    return '62' + cleaned;
  return cleaned;
}

/** Get DOM element by id — throws helpful error if not found */
function $(id) {
  const el = document.getElementById(id);
  if (!el) console.warn(`[Jamu] Element #${id} not found`);
  return el;
}

/** Query selector shorthand */
function qs(selector, parent = document) {
  return parent.querySelector(selector);
}

/** Query selector all shorthand */
function qsa(selector, parent = document) {
  return Array.from(parent.querySelectorAll(selector));
}

/** Trap focus inside a modal element */
function trapFocus(modalEl) {
  const focusable = modalEl.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  const first = focusable[0];
  const last  = focusable[focusable.length - 1];

  function handleTab(e) {
    if (e.key !== 'Tab') return;
    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  modalEl.addEventListener('keydown', handleTab);
  return () => modalEl.removeEventListener('keydown', handleTab);
}


/* ═══════════════════════════════════════════════════════════════
   05. LOADING SCREEN
   ═══════════════════════════════════════════════════════════════ */
function initLoadingScreen() {
  const loadingEl = $('loading-screen');
  if (!loadingEl) return;

  const startTime = Date.now();

  function hideLoading() {
    const elapsed = Date.now() - startTime;
    const remaining = Math.max(0, CONFIG.LOADING_MIN_DURATION - elapsed);

    setTimeout(() => {
      loadingEl.classList.add('fade-out');
      document.body.classList.remove('scroll-locked');

      // Remove from DOM after transition
      loadingEl.addEventListener('transitionend', () => {
        loadingEl.remove();
      }, { once: true });

      // Fallback removal
      setTimeout(() => {
        if (loadingEl.parentNode) loadingEl.remove();
      }, 1000);
    }, remaining);
  }

  // Lock scroll during loading
  document.body.classList.add('scroll-locked');

  // Hide when page resources are ready
  if (document.readyState === 'complete') {
    hideLoading();
  } else {
    window.addEventListener('load', hideLoading, { once: true });
    // Safety fallback — never block page longer than 4s
    setTimeout(hideLoading, 4000);
  }
}


/* ═══════════════════════════════════════════════════════════════
   06. NAVIGATION
   ═══════════════════════════════════════════════════════════════ */
function initNavigation() {
  const header    = $('main-header');
  const burgerBtn = $('burger-btn');
  const mobileMenu = $('mobile-menu');

  // ── Scroll: header shadow + nav active
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Header shadow
    if (header) {
      header.classList.toggle('scrolled', scrollY > 10);
    }

    // Scroll-to-top button
    const scrollTopBtn = $('scroll-top-btn');
    if (scrollTopBtn) {
      scrollTopBtn.hidden = scrollY < 300;
    }

    lastScroll = scrollY;
  }, { passive: true });

  // ── Burger menu toggle
  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', () => {
      const isOpen = burgerBtn.classList.toggle('open');
      burgerBtn.setAttribute('aria-expanded', String(isOpen));
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
      mobileMenu.classList.toggle('open', isOpen);

      if (isOpen) {
        // Close on outside click
        setTimeout(() => {
          document.addEventListener('click', closeMobileMenuOutside, { once: true });
        }, 0);
      }
    });
  }

  function closeMobileMenuOutside(e) {
    if (burgerBtn && mobileMenu) {
      if (!burgerBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
        closeMobileMenu();
      }
    }
  }

  function closeMobileMenu() {
    if (burgerBtn && mobileMenu) {
      burgerBtn.classList.remove('open');
      burgerBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      mobileMenu.classList.remove('open');
    }
  }

  // ── Smooth scroll on nav links + close mobile menu
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const targetId = link.getAttribute('href').slice(1);
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    e.preventDefault();
    closeMobileMenu();

    targetEl.scrollIntoView({ behavior: 'smooth' });
  });

  // ── Scroll to top
  const scrollTopBtn = $('scroll-top-btn');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/** Update active nav link based on scroll position */
function updateActiveNavLink() {
  const sections = ['home', 'shop', 'about', 'contact'];
  const scrollY  = window.scrollY + 100;

  let currentSection = 'home';

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= scrollY) {
      currentSection = id;
    }
  });

  qsa('.nav-link').forEach(link => {
    const section = link.dataset.section;
    link.classList.toggle('active', section === currentSection);
  });

  qsa('.mobile-nav-link').forEach(link => {
    const section = link.dataset.section;
    link.classList.toggle('active', section === currentSection);
  });
}


/* ═══════════════════════════════════════════════════════════════
   07. PRODUCT RENDERING
   ═══════════════════════════════════════════════════════════════ */

/** Category label map */
const CATEGORY_LABELS = {
  detox:     'Detoks',
  stamina:   'Stamina',
  beauty:    'Kecantikan',
  digestive: 'Pencernaan',
};

/** Build a product card HTML string */
function buildProductCard(product, isFeatured = false) {
  const price = formatRupiah(product.price);
  const catLabel = CATEGORY_LABELS[product.category] || product.category;
  const stockAttr = product.inStock ? '' : ' disabled';
  const stockText = product.inStock ? 'Tambah ke Keranjang' : 'Stok Habis';
  const stockIcon = product.inStock ? '<i class="fas fa-shopping-basket" aria-hidden="true"></i>' : '<i class="fas fa-times-circle" aria-hidden="true"></i>';

  const featuredBadge = product.featured && !isFeatured
    ? `<span class="product-featured-badge">⭐ Unggulan</span>`
    : '';

  const outOfStockOverlay = !product.inStock
    ? `<div class="product-out-of-stock-overlay" aria-label="Stok habis">Stok Habis</div>`
    : '';

  const imageHTML = `
    <div class="product-card-image">
      <img
        src="${sanitizeHTML(product.image)}"
        alt="${sanitizeHTML(product.name)}"
        loading="lazy"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
      />
      <div class="product-img-placeholder" style="display:none;" aria-hidden="true">${product.emoji}</div>
      <span class="product-category-badge">${sanitizeHTML(catLabel)}</span>
      ${featuredBadge}
      ${outOfStockOverlay}
    </div>
  `;

  return `
    <article class="product-card" role="listitem" data-product-id="${product.id}" data-category="${product.category}">
      <button
        class="product-card-image-btn"
        style="all:unset;display:contents;cursor:pointer;"
        aria-label="Lihat detail ${sanitizeHTML(product.name)}"
        onclick="openProductModal(${product.id})"
      >
        ${imageHTML}
      </button>

      <div class="product-card-body">
        <h3 class="product-card-name">${sanitizeHTML(product.name)}</h3>
        <p class="product-card-tagline">${sanitizeHTML(product.tagline)}</p>
        <div class="product-card-volume">
          <i class="fas fa-flask" aria-hidden="true"></i>
          ${sanitizeHTML(product.volume)}
        </div>

        <div class="product-card-price-row">
          <span class="product-card-price">${price}</span>
          <div class="product-card-actions">
            <button
              class="btn-card-detail"
              onclick="openProductModal(${product.id})"
              aria-label="Detail ${sanitizeHTML(product.name)}"
              title="Lihat detail produk"
            >
              <i class="fas fa-info-circle" aria-hidden="true"></i>
            </button>
            <button
              class="btn-card-add"
              onclick="addToCartFromCard(${product.id})"
              aria-label="Tambah ${sanitizeHTML(product.name)} ke keranjang"
              ${stockAttr}
            >
              ${stockIcon} ${stockText}
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

/** Render all products to the shop grid */
function renderProductsGrid(filteredProducts = null) {
  const grid = $('products-grid');
  const emptyEl = $('shop-empty');
  if (!grid) return;

  const list = filteredProducts !== null ? filteredProducts : products;

  if (list.length === 0) {
    grid.innerHTML = '';
    if (emptyEl) emptyEl.hidden = false;
    return;
  }

  if (emptyEl) emptyEl.hidden = true;
  grid.innerHTML = list.map(p => buildProductCard(p)).join('');
}

/** Render featured products to the featured grid */
function renderFeaturedGrid() {
  const grid = $('featured-grid');
  if (!grid) return;

  const featured = products
    .filter(p => p.featured && p.inStock)
    .slice(0, CONFIG.FEATURED_COUNT);

  // Fallback: if not enough featured, fill with any available
  const fill = featured.length < 3
    ? products.filter(p => p.inStock).slice(0, CONFIG.FEATURED_COUNT)
    : featured;

  // Adjust grid cols class
  const count = fill.length;
  grid.className = 'featured-grid';
  if (count >= 4) grid.classList.add('cols-4');
  if (count >= 6) grid.classList.remove('cols-4');

  grid.innerHTML = fill.map(p => buildProductCard(p, true)).join('');
}

/** Render popular product names to footer list */
function renderFooterProductList() {
  const list = $('footer-products-list');
  if (!list) return;

  const popular = products.filter(p => p.featured).slice(0, 5);
  list.innerHTML = popular.map(p => `
    <li>
      <button class="footer-link-btn" onclick="openProductModal(${p.id})">${sanitizeHTML(p.name)}</button>
    </li>
  `).join('');
}


/* ═══════════════════════════════════════════════════════════════
   08. PRODUCT FILTER
   ═══════════════════════════════════════════════════════════════ */
function initProductFilter() {
  const filterBar = qs('.shop-filter-bar');
  if (!filterBar) return;

  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    const filter = btn.dataset.filter;

    // Update aria-pressed & active class
    qsa('.filter-btn').forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');

    // Filter products
    const filtered = filter === 'all'
      ? products
      : products.filter(p => p.category === filter);

    renderProductsGrid(filtered);
  });

  // Reset filter button inside empty state
  const resetBtn = $('reset-filter-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      const allBtn = qs('[data-filter="all"]');
      if (allBtn) allBtn.click();
    });
  }
}


/* ═══════════════════════════════════════════════════════════════
   09. PRODUCT DETAIL MODAL
   ═══════════════════════════════════════════════════════════════ */
let productModalCleanup = null;

function openProductModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  currentProductId = productId;

  const modal = $('product-modal');
  if (!modal) return;

  // ── Populate fields ──

  // Image
  const img = $('modal-product-image');
  if (img) {
    img.src = product.image;
    img.alt = product.name;
    img.onerror = () => {
      img.style.display = 'none';
      const parent = img.parentElement;
      if (parent && !parent.querySelector('.modal-img-fallback')) {
        const fallback = document.createElement('div');
        fallback.className = 'product-img-placeholder modal-img-fallback';
        fallback.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:5rem;';
        fallback.textContent = product.emoji;
        parent.appendChild(fallback);
      }
    };
  }

  // Stock badge
  const stockBadge = $('modal-product-stock');
  if (stockBadge) {
    stockBadge.textContent = product.inStock ? '✓ Stok Tersedia' : '✗ Stok Habis';
    stockBadge.className = 'modal-stock-badge ' + (product.inStock ? 'in-stock' : 'out-of-stock');
  }

  // Category
  const catBadge = $('modal-product-category');
  if (catBadge) {
    catBadge.textContent = CATEGORY_LABELS[product.category] || product.category;
  }

  // Name, tagline, price, volume
  const nameEl   = $('modal-product-name');
  const tagEl    = $('modal-product-tagline');
  const priceEl  = $('modal-product-price');
  const volumeEl = $('modal-product-volume');

  if (nameEl)   nameEl.textContent   = product.name;
  if (tagEl)    tagEl.textContent    = product.tagline;
  if (priceEl)  priceEl.textContent  = formatRupiah(product.price);
  if (volumeEl) volumeEl.textContent = product.volume;

  // Composition list
  const compList = $('modal-composition-list');
  if (compList) {
    compList.innerHTML = product.composition
      .map(item => `<li>${sanitizeHTML(item)}</li>`)
      .join('');
  }

  // Instructions
  const instrEl = $('modal-instructions');
  if (instrEl) instrEl.innerHTML = product.instructions;

  // Disclaimer
  const discEl = $('modal-disclaimer');
  if (discEl) discEl.textContent = product.disclaimer;

  // Reset quantity
  const qtyInput = $('modal-qty-input');
  if (qtyInput) qtyInput.value = 1;

  // Add to cart button state
  const addBtn = $('modal-add-to-cart-btn');
  if (addBtn) {
    addBtn.disabled = !product.inStock;
    addBtn.textContent = product.inStock
      ? '🛒 Tambah ke Keranjang'
      : '✗ Stok Habis';
  }

  // Reset tabs to first tab
  resetModalTabs();

  // Show modal
  modal.hidden = false;
  openBackdrop();
  document.body.classList.add('scroll-locked');

  // Focus first focusable element
  setTimeout(() => {
    const closeBtn = $('product-modal-close');
    if (closeBtn) closeBtn.focus();
  }, 50);

  // Trap focus
  productModalCleanup = trapFocus(modal);
}

function closeProductModal() {
  const modal = $('product-modal');
  if (!modal) return;

  modal.hidden = true;
  currentProductId = null;
  closeBackdrop();
  document.body.classList.remove('scroll-locked');

  if (productModalCleanup) {
    productModalCleanup();
    productModalCleanup = null;
  }
}

/** Reset modal tabs to first tab */
function resetModalTabs() {
  qsa('.modal-tab').forEach((tab, i) => {
    const isFirst = i === 0;
    tab.classList.toggle('active', isFirst);
    tab.setAttribute('aria-selected', String(isFirst));
  });

  qsa('.tab-panel').forEach((panel, i) => {
    if (i === 0) {
      panel.classList.add('active');
      panel.hidden = false;
    } else {
      panel.classList.remove('active');
      panel.hidden = true;
    }
  });
}

function initProductModal() {
  // Close button
  const closeBtn = $('product-modal-close');
  if (closeBtn) closeBtn.addEventListener('click', closeProductModal);

  // Tab switching
  qsa('.modal-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.dataset.tab;

      // Update tab buttons
      qsa('.modal-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.tab === targetTab);
        t.setAttribute('aria-selected', String(t.dataset.tab === targetTab));
      });

      // Update panels
      qsa('.tab-panel').forEach(panel => {
        const show = panel.id === `tab-${targetTab}`;
        panel.classList.toggle('active', show);
        panel.hidden = !show;
      });
    });
  });

  // Quantity controls
  const qtyMinus = $('modal-qty-minus');
  const qtyPlus  = $('modal-qty-plus');
  const qtyInput = $('modal-qty-input');

  if (qtyMinus && qtyInput) {
    qtyMinus.addEventListener('click', () => {
      const current = parseInt(qtyInput.value, 10) || 1;
      qtyInput.value = clamp(current - 1, 1, 99);
    });
  }

  if (qtyPlus && qtyInput) {
    qtyPlus.addEventListener('click', () => {
      const current = parseInt(qtyInput.value, 10) || 1;
      qtyInput.value = clamp(current + 1, 1, 99);
    });
  }

  // Add to cart from modal
  const addBtn = $('modal-add-to-cart-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      if (!currentProductId) return;
      const qty = parseInt(qtyInput ? qtyInput.value : 1, 10) || 1;
      addToCart(currentProductId, qty);
      closeProductModal();
    });
  }
}


/* ═══════════════════════════════════════════════════════════════
   10. CART SYSTEM
   ═══════════════════════════════════════════════════════════════ */

/** Open cart sidebar */
function openCart() {
  const sidebar  = $('cart-sidebar');
  const backdrop = $('cart-backdrop');
  const toggleBtn = $('cart-toggle-btn');

  if (sidebar)  {
    sidebar.classList.add('open');
    sidebar.setAttribute('aria-hidden', 'false');
  }
  if (backdrop) backdrop.classList.add('active');
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');

  document.body.classList.add('scroll-locked');
}

/** Close cart sidebar */
function closeCart() {
  const sidebar  = $('cart-sidebar');
  const backdrop = $('cart-backdrop');
  const toggleBtn = $('cart-toggle-btn');

  if (sidebar)  {
    sidebar.classList.remove('open');
    sidebar.setAttribute('aria-hidden', 'true');
  }
  if (backdrop) backdrop.classList.remove('active');
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');

  document.body.classList.remove('scroll-locked');
}

/** Add item to cart */
function addToCart(productId, quantity = 1) {
  const product = products.find(p => p.id === productId);
  if (!product || !product.inStock) return;

  const qty = clamp(quantity, 1, 99);
  const existing = getCartItem(productId);

  if (existing) {
    existing.quantity = clamp(existing.quantity + qty, 1, 99);
  } else {
    cart.push({ id: productId, quantity: qty });
  }

  saveCart();
  updateCartUI();
  showToast(`${product.emoji} ${product.name} ditambahkan ke keranjang!`, 'success');

  // Wiggle cart icon
  const cartBtn = $('cart-toggle-btn');
  if (cartBtn) {
    cartBtn.classList.remove('has-items');
    void cartBtn.offsetWidth; // force reflow
    cartBtn.classList.add('has-items');
  }
}

/** Add to cart from product card (qty = 1) */
function addToCartFromCard(productId) {
  addToCart(productId, 1);
}

/** Remove item from cart */
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

/** Update item quantity in cart */
function updateCartQuantity(productId, newQty) {
  const item = getCartItem(productId);
  if (!item) return;

  const qty = clamp(newQty, 0, 99);
  if (qty === 0) {
    removeFromCart(productId);
  } else {
    item.quantity = qty;
    saveCart();
    updateCartUI();
  }
}

/** Clear all items from cart */
function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  showToast('Keranjang dikosongkan.', 'info');
}

/** Update all cart-related UI */
function updateCartUI() {
  updateCartBadge();
  renderCartItems();
  updateCartFooter();
  updateCartSidebarCount();
}

/** Update cart badge number */
function updateCartBadge() {
  const badge = $('cart-badge');
  if (!badge) return;

  const count = getCartCount();
  badge.textContent = count > 99 ? '99+' : count;
  badge.classList.toggle('visible', count > 0);
}

/** Update cart count label in sidebar header */
function updateCartSidebarCount() {
  const label = $('cart-count-sidebar');
  if (!label) return;
  const count = getCartCount();
  label.textContent = count > 0 ? `(${count} item)` : '';
}

/** Render cart items list */
function renderCartItems() {
  const container = $('cart-items-container');
  const emptyState = $('cart-empty-state');
  const footer     = $('cart-footer');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = '';
    if (emptyState) emptyState.style.display = 'flex';
    if (footer)     footer.hidden = true;
    return;
  }

  if (emptyState) emptyState.style.display = 'none';
  if (footer)     footer.hidden = false;

  container.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return '';

    const itemTotal = formatRupiah(product.price * item.quantity);

    return `
      <div class="cart-item" role="listitem" data-cart-item-id="${product.id}">
        <div class="cart-item-image">
          <img
            src="${sanitizeHTML(product.image)}"
            alt="${sanitizeHTML(product.name)}"
            loading="lazy"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
          />
          <div class="cart-item-img-placeholder" style="display:none;" aria-hidden="true">${product.emoji}</div>
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${sanitizeHTML(product.name)}</div>
          <div class="cart-item-volume">${sanitizeHTML(product.volume)}</div>
          <div class="cart-item-controls">
            <div class="cart-item-qty" role="group" aria-label="Jumlah ${sanitizeHTML(product.name)}">
              <button class="cart-qty-btn"
                onclick="updateCartQuantity(${product.id}, ${item.quantity - 1})"
                aria-label="Kurangi jumlah ${sanitizeHTML(product.name)}">
                <i class="fas fa-minus" aria-hidden="true"></i>
              </button>
              <span class="cart-qty-value" aria-live="polite">${item.quantity}</span>
              <button class="cart-qty-btn"
                onclick="updateCartQuantity(${product.id}, ${item.quantity + 1})"
                aria-label="Tambah jumlah ${sanitizeHTML(product.name)}">
                <i class="fas fa-plus" aria-hidden="true"></i>
              </button>
            </div>
            <span class="cart-item-price">${itemTotal}</span>
            <button class="cart-item-remove"
              onclick="removeFromCart(${product.id})"
              aria-label="Hapus ${sanitizeHTML(product.name)} dari keranjang">
              <i class="fas fa-times" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/** Update cart footer totals */
function updateCartFooter() {
  const subtotalEl = $('cart-subtotal');
  const totalEl    = $('cart-total');
  if (!subtotalEl || !totalEl) return;

  const subtotal = getCartSubtotal();
  const total    = subtotal + CONFIG.FLAT_SHIPPING;

  subtotalEl.textContent = formatRupiah(subtotal);
  totalEl.textContent    = formatRupiah(total);
}

function initCart() {
  // Toggle button
  const toggleBtn = $('cart-toggle-btn');
  if (toggleBtn) toggleBtn.addEventListener('click', openCart);

  // Close button
  const closeBtn = $('cart-close-btn');
  if (closeBtn) closeBtn.addEventListener('click', closeCart);

  // Cart backdrop click
  const backdrop = $('cart-backdrop');
  if (backdrop) backdrop.addEventListener('click', closeCart);

  // Clear cart button
  const clearBtn = $('clear-cart-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (confirm('Yakin ingin mengosongkan keranjang?')) {
        clearCart();
      }
    });
  }

  // Checkout from cart button
  const checkoutFromCartBtn = $('checkout-from-cart-btn');
  if (checkoutFromCartBtn) {
    checkoutFromCartBtn.addEventListener('click', () => {
      closeCart();
      setTimeout(() => openCheckoutModal(), 300);
    });
  }
}


/* ═══════════════════════════════════════════════════════════════
   11. CHECKOUT MODAL
   ═══════════════════════════════════════════════════════════════ */
let checkoutModalCleanup = null;

function openCheckoutModal() {
  if (cart.length === 0) {
    showToast('Keranjang masih kosong! Pilih produk dulu ya.', 'info');
    return;
  }

  const modal = $('checkout-modal');
  if (!modal) return;

  renderCheckoutSummary();

  modal.hidden = false;
  openBackdrop();
  document.body.classList.add('scroll-locked');

  // Reset form
  const form = $('checkout-form');
  if (form) {
    form.reset();
    clearAllFormErrors(form);
  }

  setTimeout(() => {
    const closeBtn = $('checkout-modal-close');
    if (closeBtn) closeBtn.focus();
  }, 50);

  checkoutModalCleanup = trapFocus(modal);
}

function closeCheckoutModal() {
  const modal = $('checkout-modal');
  if (!modal) return;

  modal.hidden = true;
  closeBackdrop();
  document.body.classList.remove('scroll-locked');

  if (checkoutModalCleanup) {
    checkoutModalCleanup();
    checkoutModalCleanup = null;
  }
}

/** Render order summary inside checkout modal */
function renderCheckoutSummary() {
  const itemsList   = $('checkout-items-list');
  const subtotalEl  = $('checkout-subtotal');
  const totalEl     = $('checkout-total');

  if (itemsList) {
    itemsList.innerHTML = cart.map(item => {
      const product = products.find(p => p.id === item.id);
      if (!product) return '';

      return `
        <div class="checkout-item" role="listitem">
          <div class="checkout-item-img">
            <img
              src="${sanitizeHTML(product.image)}"
              alt="${sanitizeHTML(product.name)}"
              loading="lazy"
              onerror="this.style.display='none';"
            />
          </div>
          <span class="checkout-item-name">${sanitizeHTML(product.name)}</span>
          <span class="checkout-item-qty">× ${item.quantity}</span>
          <span class="checkout-item-price">${formatRupiah(product.price * item.quantity)}</span>
        </div>
      `;
    }).join('');
  }

  const subtotal = getCartSubtotal();
  const total    = subtotal + CONFIG.FLAT_SHIPPING;

  if (subtotalEl) subtotalEl.textContent = formatRupiah(subtotal);
  if (totalEl)    totalEl.textContent    = formatRupiah(total);
}

function initCheckoutModal() {
  // Close button
  const closeBtn = $('checkout-modal-close');
  if (closeBtn) closeBtn.addEventListener('click', closeCheckoutModal);

  // Form submit
  const form = $('checkout-form');
  if (form) {
    form.addEventListener('submit', handleCheckoutSubmit);
  }
}


/* ═══════════════════════════════════════════════════════════════
   12. CHECKOUT FORM VALIDATION & WA MESSAGE
   ═══════════════════════════════════════════════════════════════ */

/** Validation rules for checkout form */
const CHECKOUT_VALIDATORS = {
  'co-name': {
    required: true,
    minLength: 2,
    maxLength: 100,
    label: 'Nama lengkap',
    errorEl: 'co-name-error',
  },
  'co-phone': {
    required: true,
    phone: true,
    label: 'Nomor HP',
    errorEl: 'co-phone-error',
  },
  'co-address': {
    required: true,
    minLength: 10,
    maxLength: 500,
    label: 'Alamat',
    errorEl: 'co-address-error',
  },
};

/** Validate a single form field. Returns error message or empty string. */
function validateField(fieldId, rules) {
  const el = $(fieldId);
  if (!el) return '';

  const value = el.value.trim();

  if (rules.required && !value) {
    return `${rules.label} harus diisi.`;
  }
  if (value && rules.minLength && value.length < rules.minLength) {
    return `${rules.label} minimal ${rules.minLength} karakter.`;
  }
  if (value && rules.maxLength && value.length > rules.maxLength) {
    return `${rules.label} maksimal ${rules.maxLength} karakter.`;
  }
  if (value && rules.phone && !isValidPhone(value)) {
    return 'Nomor HP tidak valid. Contoh: 081234567890';
  }

  return '';
}

/** Show error for a field */
function showFieldError(errorElId, message) {
  const errorEl = $(errorElId);
  const inputEl = errorEl ? errorEl.previousElementSibling : null;

  if (errorEl) errorEl.textContent = message;
  if (inputEl) inputEl.classList.toggle('error', !!message);
}

/** Clear all form errors */
function clearAllFormErrors(formEl) {
  qsa('.field-error', formEl).forEach(el => { el.textContent = ''; });
  qsa('input.error, textarea.error', formEl).forEach(el => el.classList.remove('error'));
}

/** Validate entire checkout form. Returns boolean. */
function validateCheckoutForm() {
  let isValid = true;

  Object.entries(CHECKOUT_VALIDATORS).forEach(([fieldId, rules]) => {
    const error = validateField(fieldId, rules);
    showFieldError(rules.errorEl, error);
    if (error) isValid = false;
  });

  return isValid;
}

/** Generate WhatsApp order message */
function generateOrderMessage(name, phone, address, notes) {
  const items = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return '';
    return `  • ${product.name} (${product.volume}) × ${item.quantity} = ${formatRupiah(product.price * item.quantity)}`;
  }).filter(Boolean).join('\n');

  const subtotal = getCartSubtotal();
  const date = new Date().toLocaleDateString('id-ID', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  const message = [
    `🌿 *PESANAN JAMU NUSANTARA*`,
    `📅 ${date}`,
    ``,
    `*─── DATA PEMESAN ───*`,
    `👤 Nama    : ${sanitizeWA(name)}`,
    `📱 HP/WA   : ${sanitizeWA(phone)}`,
    `🏠 Alamat  : ${sanitizeWA(address)}`,
    notes ? `📝 Catatan : ${sanitizeWA(notes)}` : null,
    ``,
    `*─── DETAIL PESANAN ───*`,
    items,
    ``,
    `*─── RINGKASAN HARGA ───*`,
    `💰 Subtotal : ${formatRupiah(subtotal)}`,
    `🚚 Ongkir   : Konfirmasi via WA`,
    ``,
    `Mohon konfirmasi ketersediaan stok dan ongkos kirim. Terima kasih! 🙏`,
  ].filter(line => line !== null).join('\n');

  return message;
}

/** Handle checkout form submission */
function handleCheckoutSubmit(e) {
  e.preventDefault();

  const isValid = validateCheckoutForm();
  if (!isValid) {
    // Scroll to first error
    const firstError = qs('.field-error:not(:empty)', $('checkout-modal'));
    if (firstError) {
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return;
  }

  const name    = ($('co-name')    || {}).value?.trim() || '';
  const phone   = ($('co-phone')   || {}).value?.trim() || '';
  const address = ($('co-address') || {}).value?.trim() || '';
  const notes   = ($('co-notes')   || {}).value?.trim() || '';

  const message = generateOrderMessage(name, phone, address, notes);
  const encoded = encodeURIComponent(message);
  const waURL   = `https://wa.me/${CONFIG.WA_NUMBER}?text=${encoded}`;

  // Disable submit button during redirect
  const submitBtn = $('checkout-submit-btn');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Membuka WhatsApp...';
  }

  showToast('Mengalihkan ke WhatsApp... 📱', 'success');

  setTimeout(() => {
    window.open(waURL, '_blank', 'noopener,noreferrer');
    closeCheckoutModal();
    clearCart();

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fab fa-whatsapp" aria-hidden="true"></i> Pesan via WhatsApp';
    }
  }, 800);
}

// ── Real-time validation on checkout form fields ──
function initCheckoutFormValidation() {
  Object.entries(CHECKOUT_VALIDATORS).forEach(([fieldId, rules]) => {
    const el = $(fieldId);
    if (!el) return;

    el.addEventListener('blur', () => {
      const error = validateField(fieldId, rules);
      showFieldError(rules.errorEl, error);
    });

    el.addEventListener('input', () => {
      // Clear error on input if field was previously invalid
      if (el.classList.contains('error')) {
        const error = validateField(fieldId, rules);
        showFieldError(rules.errorEl, error);
      }
    });
  });
}


/* ═══════════════════════════════════════════════════════════════
   13. KONSULTASI MODAL & FORM
   ═══════════════════════════════════════════════════════════════ */
let konsultasiModalCleanup = null;

function openKonsultasiModal() {
  const modal = $('konsultasi-modal');
  if (!modal) return;

  modal.hidden = false;
  openBackdrop();
  document.body.classList.add('scroll-locked');

  // Reset form
  const form = $('konsultasi-form');
  if (form) {
    form.reset();
    clearAllFormErrors(form);
  }

  // Reset quick options
  qsa('.quick-option-btn').forEach(btn => btn.classList.remove('selected'));

  setTimeout(() => {
    const closeBtn = $('konsultasi-modal-close');
    if (closeBtn) closeBtn.focus();
  }, 50);

  konsultasiModalCleanup = trapFocus(modal);
}

function closeKonsultasiModal() {
  const modal = $('konsultasi-modal');
  if (!modal) return;

  modal.hidden = true;
  closeBackdrop();
  document.body.classList.remove('scroll-locked');

  if (konsultasiModalCleanup) {
    konsultasiModalCleanup();
    konsultasiModalCleanup = null;
  }
}

/** Validation rules for konsultasi form */
const KONSULTASI_VALIDATORS = {
  'ks-name': {
    required: true,
    minLength: 2,
    label: 'Nama',
    errorEl: 'ks-name-error',
  },
  'ks-phone': {
    required: true,
    phone: true,
    label: 'Nomor WhatsApp',
    errorEl: 'ks-phone-error',
  },
  'ks-question': {
    required: true,
    minLength: 10,
    label: 'Pertanyaan',
    errorEl: 'ks-question-error',
  },
};

function validateKonsultasiForm() {
  let isValid = true;

  Object.entries(KONSULTASI_VALIDATORS).forEach(([fieldId, rules]) => {
    const error = validateField(fieldId, rules);
    showFieldError(rules.errorEl, error);
    if (error) isValid = false;
  });

  return isValid;
}

/** Generate WhatsApp consultation message */
function generateKonsultasiMessage(name, phone, question) {
  const message = [
    `🌿 *KONSULTASI JAMU NUSANTARA*`,
    ``,
    `*─── DATA KONSUMEN ───*`,
    `👤 Nama  : ${sanitizeWA(name)}`,
    `📱 HP/WA : ${sanitizeWA(phone)}`,
    ``,
    `*─── PERTANYAAN ───*`,
    `${sanitizeWA(question)}`,
    ``,
    `Mohon rekomendasikan produk yang sesuai. Terima kasih! 🙏`,
  ].join('\n');

  return message;
}

function handleKonsultasiSubmit(e) {
  e.preventDefault();

  const isValid = validateKonsultasiForm();
  if (!isValid) return;

  const name     = ($('ks-name')     || {}).value?.trim() || '';
  const phone    = ($('ks-phone')    || {}).value?.trim() || '';
  const question = ($('ks-question') || {}).value?.trim() || '';

  const message = generateKonsultasiMessage(name, phone, question);
  const encoded = encodeURIComponent(message);
  const waURL   = `https://wa.me/${CONFIG.WA_NUMBER}?text=${encoded}`;

  const submitBtn = $('konsultasi-submit-btn');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Membuka WhatsApp...';
  }

  showToast('Membuka WhatsApp konsultasi... 💬', 'success');

  setTimeout(() => {
    window.open(waURL, '_blank', 'noopener,noreferrer');
    closeKonsultasiModal();

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fab fa-whatsapp" aria-hidden="true"></i> Konsultasi via WhatsApp';
    }
  }, 800);
}

function initKonsultasiModal() {
  // Close button
  const closeBtn = $('konsultasi-modal-close');
  if (closeBtn) closeBtn.addEventListener('click', closeKonsultasiModal);

  // Floating button
  const floatBtn = $('floating-konsultasi-btn');
  if (floatBtn) floatBtn.addEventListener('click', openKonsultasiModal);

  // Form submit
  const form = $('konsultasi-form');
  if (form) form.addEventListener('submit', handleKonsultasiSubmit);

  // Quick option buttons
  qsa('.quick-option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const question = btn.dataset.question;
      const qField   = $('ks-question');
      if (qField) qField.value = question;

      // Visual feedback
      qsa('.quick-option-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');

      // Clear error if any
      const errEl = $('ks-question-error');
      if (errEl) errEl.textContent = '';
      if (qField) qField.classList.remove('error');
    });
  });

  // Real-time validation
  Object.entries(KONSULTASI_VALIDATORS).forEach(([fieldId, rules]) => {
    const el = $(fieldId);
    if (!el) return;

    el.addEventListener('blur', () => {
      const error = validateField(fieldId, rules);
      showFieldError(rules.errorEl, error);
    });

    el.addEventListener('input', () => {
      if (el.classList.contains('error')) {
        const error = validateField(fieldId, rules);
        showFieldError(rules.errorEl, error);
      }
    });
  });
}


/* ═══════════════════════════════════════════════════════════════
   14. QUICK CONSULT FORM (Contact Section)
   ═══════════════════════════════════════════════════════════════ */

/** Validation rules for quick consult form */
const QC_VALIDATORS = {
  'qc-name': {
    required: true,
    minLength: 2,
    label: 'Nama',
    errorEl: 'qc-name-error',
  },
  'qc-phone': {
    required: true,
    phone: true,
    label: 'Nomor WhatsApp',
    errorEl: 'qc-phone-error',
  },
  'qc-question': {
    required: true,
    minLength: 10,
    label: 'Pertanyaan',
    errorEl: 'qc-question-error',
  },
};

function handleQuickConsultSubmit(e) {
  e.preventDefault();

  let isValid = true;
  Object.entries(QC_VALIDATORS).forEach(([fieldId, rules]) => {
    const error = validateField(fieldId, rules);
    showFieldError(rules.errorEl, error);
    if (error) isValid = false;
  });

  if (!isValid) return;

  const name     = ($('qc-name')     || {}).value?.trim() || '';
  const phone    = ($('qc-phone')    || {}).value?.trim() || '';
  const question = ($('qc-question') || {}).value?.trim() || '';

  const message = generateKonsultasiMessage(name, phone, question);
  const encoded = encodeURIComponent(message);
  const waURL   = `https://wa.me/${CONFIG.WA_NUMBER}?text=${encoded}`;

  const submitBtn = $('qc-submit-btn');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Membuka WhatsApp...';
  }

  showToast('Membuka WhatsApp konsultasi... 💬', 'success');

  setTimeout(() => {
    window.open(waURL, '_blank', 'noopener,noreferrer');

    const form = $('quick-consult-form');
    if (form) form.reset();

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fab fa-whatsapp" aria-hidden="true"></i> Kirim via WhatsApp';
    }
  }, 800);
}

function initQuickConsultForm() {
  const form = $('quick-consult-form');
  if (!form) return;

  form.addEventListener('submit', handleQuickConsultSubmit);

  // Real-time validation
  Object.entries(QC_VALIDATORS).forEach(([fieldId, rules]) => {
    const el = $(fieldId);
    if (!el) return;

    el.addEventListener('blur', () => {
      const error = validateField(fieldId, rules);
      showFieldError(rules.errorEl, error);
    });

    el.addEventListener('input', () => {
      if (el.classList.contains('error')) {
        const error = validateField(fieldId, rules);
        showFieldError(rules.errorEl, error);
      }
    });
  });
}


/* ═══════════════════════════════════════════════════════════════
   15. LEGAL MODALS
   ═══════════════════════════════════════════════════════════════ */

/** Open a legal modal by ID */
function showModal(modalId) {
  const modal = $(modalId);
  if (!modal) return;

  modal.hidden = false;
  openBackdrop();
  document.body.classList.add('scroll-locked');

  setTimeout(() => {
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }, 50);
}

/** Hide a legal modal by ID */
function hideModal(modalId) {
  const modal = $(modalId);
  if (!modal) return;

  modal.hidden = true;
  closeBackdrop();
  document.body.classList.remove('scroll-locked');
}

function initLegalModals() {
  // All modal close buttons (generic)
  qsa('.legal-modal .modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.legal-modal');
      if (modal) hideModal(modal.id);
    });
  });
}


/* ═══════════════════════════════════════════════════════════════
   16. TOAST NOTIFICATIONS
   ═══════════════════════════════════════════════════════════════ */
const TOAST_ICONS = {
  success: '<i class="fas fa-check-circle" aria-hidden="true"></i>',
  error:   '<i class="fas fa-exclamation-circle" aria-hidden="true"></i>',
  info:    '<i class="fas fa-info-circle" aria-hidden="true"></i>',
};

let toastQueue = 0;

function showToast(message, type = 'success') {
  const container = $('toast-container');
  if (!container) return;

  // Limit concurrent toasts
  if (toastQueue >= 3) return;
  toastQueue++;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');

  toast.innerHTML = `
    <span class="toast-icon">${TOAST_ICONS[type] || TOAST_ICONS.info}</span>
    <span class="toast-text">${sanitizeHTML(message)}</span>
  `;

  container.appendChild(toast);

  // Auto remove
  setTimeout(() => {
    toast.classList.add('leaving');
    toast.addEventListener('animationend', () => {
      toast.remove();
      toastQueue = Math.max(0, toastQueue - 1);
    }, { once: true });

    // Fallback
    setTimeout(() => {
      if (toast.parentNode) {
        toast.remove();
        toastQueue = Math.max(0, toastQueue - 1);
      }
    }, 500);
  }, CONFIG.TOAST_DURATION);
}


/* ═══════════════════════════════════════════════════════════════
   17. SCROLL REVEAL ANIMATION
   ═══════════════════════════════════════════════════════════════ */
function initScrollReveal() {
  // Mark elements for reveal
  const revealTargets = qsa(
    '.section-header, .product-card, .testimonial-card, .about-value-item, .contact-channel, .trust-item'
  );

  revealTargets.forEach((el, i) => {
    if (!el.classList.contains('reveal')) {
      el.classList.add('reveal');
    }
  });

  // IntersectionObserver for reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  qsa('.reveal').forEach(el => observer.observe(el));
}


/* ═══════════════════════════════════════════════════════════════
   18. SCROLL-TO-TOP BUTTON
   ─── (handled inline in initNavigation, but visibility logic here)
   ═══════════════════════════════════════════════════════════════ */
// Scroll button visibility is handled in initNavigation via window scroll event


/* ═══════════════════════════════════════════════════════════════
   19. FOOTER YEAR
   ═══════════════════════════════════════════════════════════════ */
function initFooterYear() {
  const yearEl = $('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}


/* ═══════════════════════════════════════════════════════════════
   20. INTERSECTION OBSERVER — NAV ACTIVE LINK
   ═══════════════════════════════════════════════════════════════ */
function initNavActiveObserver() {
  // Use scroll event for simpler, more reliable nav highlight
  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  // Set initial active
  updateActiveNavLink();
}


/* ═══════════════════════════════════════════════════════════════
   21. GLOBAL EVENT LISTENERS & KEYBOARD HANDLING
   ═══════════════════════════════════════════════════════════════ */

/** Shared modal backdrop (for non-cart modals) */
function openBackdrop() {
  const backdrop = $('modal-backdrop');
  if (backdrop) backdrop.classList.add('active');
}

function closeBackdrop() {
  const backdrop = $('modal-backdrop');
  if (backdrop) backdrop.classList.remove('active');
}

function initGlobalEvents() {
  // ── ESC key closes open modal/cart ──
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;

    // Product modal
    const productModal = $('product-modal');
    if (productModal && !productModal.hidden) {
      closeProductModal();
      return;
    }

    // Checkout modal
    const checkoutModal = $('checkout-modal');
    if (checkoutModal && !checkoutModal.hidden) {
      closeCheckoutModal();
      return;
    }

    // Konsultasi modal
    const konsultasiModal = $('konsultasi-modal');
    if (konsultasiModal && !konsultasiModal.hidden) {
      closeKonsultasiModal();
      return;
    }

    // Legal modals
    const legalModals = qsa('.legal-modal:not([hidden])');
    if (legalModals.length > 0) {
      hideModal(legalModals[legalModals.length - 1].id);
      return;
    }

    // Cart sidebar
    const cartSidebar = $('cart-sidebar');
    if (cartSidebar && cartSidebar.classList.contains('open')) {
      closeCart();
      return;
    }
  });

  // ── Modal backdrop click closes modals ──
  const modalBackdrop = $('modal-backdrop');
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', () => {
      // Close whichever modal is open
      const productModal    = $('product-modal');
      const checkoutModal   = $('checkout-modal');
      const konsultasiModal = $('konsultasi-modal');
      const legalModals     = qsa('.legal-modal:not([hidden])');

      if (productModal && !productModal.hidden) {
        closeProductModal();
      } else if (checkoutModal && !checkoutModal.hidden) {
        closeCheckoutModal();
      } else if (konsultasiModal && !konsultasiModal.hidden) {
        closeKonsultasiModal();
      } else if (legalModals.length > 0) {
        hideModal(legalModals[legalModals.length - 1].id);
      }
    });
  }

  // ── Prevent modal close when clicking inside container ──
  qsa('.modal-container').forEach(container => {
    container.addEventListener('click', (e) => e.stopPropagation());
  });
}

// Expose necessary functions to global scope (called from inline HTML onclick)
window.openProductModal    = openProductModal;
window.addToCartFromCard   = addToCartFromCard;
window.updateCartQuantity  = updateCartQuantity;
window.removeFromCart      = removeFromCart;
window.closeCart           = closeCart;
window.openCheckoutModal   = openCheckoutModal;
window.openKonsultasiModal = openKonsultasiModal;
window.showModal           = showModal;
window.hideModal           = hideModal;


/* ═══════════════════════════════════════════════════════════════
   22. INIT — Bootstrap all modules
   ═══════════════════════════════════════════════════════════════ */
function init() {
  // 1. Loading screen (first — locks scroll)
  initLoadingScreen();

  // 2. Cart — load from storage & update UI
  loadCart();
  updateCartUI();

  // 3. Render products
  renderProductsGrid();
  renderFeaturedGrid();
  renderFooterProductList();

  // 4. Navigation
  initNavigation();
  initNavActiveObserver();

  // 5. Product filter
  initProductFilter();

  // 6. Product modal
  initProductModal();

  // 7. Cart
  initCart();

  // 8. Checkout
  initCheckoutModal();
  initCheckoutFormValidation();

  // 9. Konsultasi
  initKonsultasiModal();

  // 10. Quick consult form
  initQuickConsultForm();

  // 11. Legal modals
  initLegalModals();

  // 12. Global events (ESC, backdrop clicks)
  initGlobalEvents();

  // 13. Scroll reveal
  initScrollReveal();

  // 14. Footer year
  initFooterYear();

  console.info('[Jamu Nusantara] ✅ Semua modul berhasil dimuat.');
  console.info(`[Jamu Nusantara] 📦 ${products.length} produk tersedia | 🛒 ${getCartCount()} item di keranjang`);
}

// ── Start app on DOM ready ──
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
