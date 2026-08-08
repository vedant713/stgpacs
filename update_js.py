import json

with open('products_manifest.json') as f:
    products = json.load(f)

js_content = """/* ============================================================
   STG Pacs — main.js
   Packway-style Layout, Dark Mode, 18 PDF Products & Modal Details
   ============================================================ */

/* ── Dark Mode Theme Handler ── */
function initTheme() {
  const saved = localStorage.getItem('stgpacs_theme');
  if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark-theme');
    document.body?.classList.add('dark-theme');
  } else {
    document.documentElement.classList.remove('dark-theme');
    document.body?.classList.remove('dark-theme');
  }
  updateThemeIcons();
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark-theme');
  document.body?.classList.toggle('dark-theme', isDark);
  localStorage.setItem('stgpacs_theme', isDark ? 'dark' : 'light');
  updateThemeIcons();
}

function updateThemeIcons() {
  const isDark = document.documentElement.classList.contains('dark-theme');
  document.querySelectorAll('#theme-toggle').forEach(btn => {
    btn.textContent = isDark ? '☀️' : '🌙';
    btn.title = isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme';
    btn.setAttribute('aria-label', isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme');
  });
}

// Immediate theme check to avoid flash
initTheme();

/* ── Complete Products Manifest (18 PDF Products) ── */
const PRODUCTS = """ + json.dumps(products, indent=2) + """;

/* ── Helper: Category Label Mapper ── */
function getCatLabel(cat) {
  const map = {
    erectors: 'Carton Erectors',
    sealers: 'Carton Sealers',
    strapping: 'Strapping Machines',
    inline: 'Inline Systems & Lifts',
    filling: 'Filling / Capping / Labelling',
    grinder: 'Plastic Grinder'
  };
  return map[cat] || cat;
}

/* ── Inquiry Quote Cart ── */
class Cart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('stgpacs_cart') || '[]');
  }
  save() {
    localStorage.setItem('stgpacs_cart', JSON.stringify(this.items));
    this._updateUI();
  }
  add(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const ex = this.items.find(x => x.id === id);
    if (ex) { ex.qty += 1; } else { this.items.push({ id, name: p.name, image: p.image, qty: 1 }); }
    this.save();
    showToast(`${p.name} added to inquiry.`);
  }
  remove(id) {
    this.items = this.items.filter(x => x.id !== id);
    this.save();
  }
  changeQty(id, delta) {
    const item = this.items.find(x => x.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) this.remove(id); else this.save();
  }
  get count() { return this.items.reduce((s, x) => s + x.qty, 0); }
  _updateUI() {
    document.querySelectorAll('.rp-badge, .header-cart-badge').forEach(el => {
      el.textContent = this.count;
      el.style.display = this.count > 0 ? 'flex' : 'none';
    });
    const container = document.getElementById('inquiry-drawer-items');
    if (container) this._renderDrawer(container);
    const pageList = document.getElementById('inquiry-page-items');
    if (pageList) this._renderPageList(pageList);
  }
  _renderDrawer(el) {
    if (!this.items.length) {
      el.innerHTML = '<div class="inquiry-empty">Your inquiry list is empty.<br>Browse the catalog to add machinery.</div>';
      return;
    }
    el.innerHTML = this.items.map(item => `
      <div class="inquiry-item">
        <img src="${item.image || 'images/hero-bg.png'}" alt="${item.name}" class="inquiry-item-img" onerror="this.src='images/hero-bg.png'">
        <div class="inquiry-item-info">
          <div class="inquiry-item-name">${item.name}</div>
          <div class="inquiry-item-qty">
            <button class="qty-btn" onclick="cart.changeQty('${item.id}',-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="cart.changeQty('${item.id}',1)">+</button>
          </div>
        </div>
        <span class="inquiry-item-remove" onclick="cart.remove('${item.id}')" title="Remove">✕</span>
      </div>`).join('');
  }
  _renderPageList(el) {
    if (!this.items.length) {
      el.innerHTML = '<div style="color:var(--text-light);padding:20px 0;font-size:0.9rem;">No machinery items added yet. <a href="products.html" style="color:var(--blue-link);">Browse product catalog →</a></div>';
      const btn = document.getElementById('submit-inquiry-btn');
      if (btn) btn.disabled = true;
      return;
    }
    el.innerHTML = this.items.map(item => `
      <div class="ics-item">
        <span class="ics-item-name">${item.name}</span>
        <div class="ics-item-qty-ctrl">
          <button class="qty-btn" onclick="cart.changeQty('${item.id}',-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="cart.changeQty('${item.id}',1)">+</button>
        </div>
        <span class="ics-remove" onclick="cart.remove('${item.id}')" title="Remove">✕</span>
      </div>`).join('');
    const btn = document.getElementById('submit-inquiry-btn');
    if (btn) btn.disabled = false;
  }
}
const cart = new Cart();

/* ── Toast Notification ── */
function showToast(msg) {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<span style="color:var(--red);font-size:1.1rem;font-weight:bold;">✓</span> ${msg}`;
  document.body.appendChild(t);
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateY(10px)';
    t.style.transition = 'all 0.3s';
    setTimeout(() => t.remove(), 300);
  }, 3000);
}

/* ── Product Detail Modal Engine ── */
function openProductModal(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;

  let modalWrap = document.getElementById('product-modal-wrap');
  if (!modalWrap) {
    modalWrap = document.createElement('div');
    modalWrap.id = 'product-modal-wrap';
    modalWrap.className = 'product-modal-wrap';
    document.body.appendChild(modalWrap);
  }

  const galleryList = (p.gallery && p.gallery.length) ? p.gallery : [p.image || 'images/hero-bg.png'];

  modalWrap.innerHTML = `
    <div class="product-modal-backdrop" onclick="closeProductModal()"></div>
    <div class="product-modal-box">
      <button class="product-modal-close" onclick="closeProductModal()" aria-label="Close modal">✕</button>

      <!-- Breadcrumbs -->
      <nav class="pd-breadcrumbs" aria-label="Breadcrumb">
        <a href="index.html">HOME</a> &gt;
        <a href="products.html">SOLUTIONS</a> &gt;
        <a href="products.html?cat=${p.category}">${getCatLabel(p.category).toUpperCase()}</a> &gt;
        <span>${p.name.toUpperCase()}</span>
      </nav>

      <div class="pd-modal-content">
        <!-- Gallery Column -->
        <div class="pd-gallery-col">
          <div class="pd-main-img-box">
            <img id="pd-modal-main-img" src="${galleryList[0]}" alt="${p.name}" onerror="this.src='images/hero-bg.png'">
          </div>
          ${galleryList.length > 1 ? `
          <div class="pd-modal-thumbs">
            ${galleryList.map((img, idx) => `
              <img class="pd-modal-thumb ${idx === 0 ? 'active' : ''}" src="${img}" alt="${p.name} view ${idx+1}" onerror="this.src='images/hero-bg.png'" onclick="switchModalGallery(this, '${img}')">
            `).join('')}
          </div>` : ''}
        </div>

        <!-- Info Column -->
        <div class="pd-info-col">
          <div class="pd-modal-cat-badge">${getCatLabel(p.category)}</div>
          <h2 class="pd-modal-title">${p.name}</h2>
          <p class="pd-modal-desc">${p.desc}</p>

          ${(p.features && p.features.length) ? `
          <div class="pd-modal-section">
            <h3 class="pd-modal-subheading">Key Features &amp; Highlights</h3>
            <ul class="pd-modal-features">
              ${p.features.map(f => `<li><span class="pd-check">✓</span> ${f}</li>`).join('')}
            </ul>
          </div>` : ''}

          <!-- Specs Table -->
          <div class="pd-modal-section">
            <h3 class="pd-modal-subheading">Technical Specifications</h3>
            <table class="pd-modal-specs-table">
              <tbody>
                ${Object.entries(p.specs).map(([k, v]) => `
                  <tr>
                    <th>${k}</th>
                    <td>${v}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          ${(p.terms && Object.keys(p.terms).length) ? `
          <div class="pd-modal-section">
            <h3 class="pd-modal-subheading">Commercial &amp; Pricing Terms</h3>
            <table class="pd-modal-specs-table pd-terms-table">
              <tbody>
                ${Object.entries(p.terms).map(([k, v]) => `
                  <tr>
                    <th>${k}</th>
                    <td>${v}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>` : ''}

          <!-- Action Controls -->
          <div class="pd-modal-actions">
            <button class="pd-modal-add-btn" onclick="cart.add('${p.id}')">+ Add to Quote Inquiry</button>
            <a href="product-detail.html?id=${encodeURIComponent(p.id)}" class="pd-modal-full-btn">View Full Product Page →</a>
          </div>
        </div>
      </div>
    </div>
  `;

  modalWrap.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function switchModalGallery(thumbEl, src) {
  const mainImg = document.getElementById('pd-modal-main-img');
  if (mainImg) mainImg.src = src;
  document.querySelectorAll('.pd-modal-thumb').forEach(t => t.classList.remove('active'));
  thumbEl.classList.add('active');
}

function closeProductModal() {
  const modalWrap = document.getElementById('product-modal-wrap');
  if (modalWrap) {
    modalWrap.classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* ── DOM Ready Initializations ── */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  cart._updateUI();

  // Attach theme toggle button click handlers
  document.querySelectorAll('#theme-toggle').forEach(btn => {
    btn.addEventListener('click', toggleTheme);
  });

  /* Sticky header */
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  /* Mobile nav drawer */
  const menuToggle = document.getElementById('mobile-toggle');
  const menuOverlay = document.getElementById('menu-overlay');
  const menuDrawer = document.getElementById('menu-drawer');
  const menuClose = document.getElementById('menu-drawer-close');

  const openMenu = () => { menuOverlay?.classList.add('open'); menuDrawer?.classList.add('open'); };
  const closeMenu = () => { menuOverlay?.classList.remove('open'); menuDrawer?.classList.remove('open'); };

  menuToggle?.addEventListener('click', openMenu);
  menuClose?.addEventListener('click', closeMenu);
  menuOverlay?.addEventListener('click', closeMenu);
  document.getElementById('rp-menu-btn')?.addEventListener('click', openMenu);

  /* Inquiry Drawer */
  const inquiryDrawer = document.getElementById('inquiry-drawer');
  const inquiryOverlay = document.getElementById('inquiry-overlay');
  const openInquiryDrawer = () => {
    inquiryDrawer?.classList.add('open');
    inquiryOverlay?.classList.add('open');
    cart._updateUI();
  };
  const closeInquiryDrawer = () => {
    inquiryDrawer?.classList.remove('open');
    inquiryOverlay?.classList.remove('open');
  };

  document.getElementById('rp-inquiry-btn')?.addEventListener('click', openInquiryDrawer);
  document.getElementById('inquiry-drawer-close')?.addEventListener('click', closeInquiryDrawer);
  inquiryOverlay?.addEventListener('click', (e) => { if (e.target === inquiryOverlay) closeInquiryDrawer(); });

  /* Search Modal */
  const searchWrap = document.getElementById('search-modal-wrap');
  const searchInput = document.getElementById('search-input');
  const searchResultsList = document.getElementById('search-results-list');

  const openSearch = () => { searchWrap?.classList.add('open'); setTimeout(() => searchInput?.focus(), 80); renderSearch(''); };
  const closeSearch = () => searchWrap?.classList.remove('open');

  document.getElementById('search-btn')?.addEventListener('click', openSearch);
  searchWrap?.addEventListener('click', e => { if (e.target === searchWrap) closeSearch(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeSearch();
      closeMenu();
      closeInquiryDrawer();
      closeProductModal();
    }
  });

  searchInput?.addEventListener('input', () => renderSearch(searchInput.value));

  function renderSearch(query) {
    if (!searchResultsList) return;
    if (!query.trim()) {
      searchResultsList.innerHTML = '<div class="search-empty">Type to search STG Pacs machinery…</div>';
      return;
    }
    const q = query.toLowerCase();
    const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || getCatLabel(p.category).toLowerCase().includes(q));
    if (!matches.length) {
      searchResultsList.innerHTML = `<div class="search-empty">No products found for "<strong>${query}</strong>"</div>`;
      return;
    }
    searchResultsList.innerHTML = matches.map(p => `
      <div class="search-result-item" onclick="openProductModal('${p.id}')">
        <img src="${p.image || 'images/hero-bg.png'}" alt="${p.name}" class="search-result-img" onerror="this.src='images/hero-bg.png'">
        <div>
          <div class="search-result-name">${p.name}</div>
          <div class="search-result-cat">${getCatLabel(p.category).toUpperCase()}</div>
        </div>
      </div>`).join('');
  }

  /* Hero Slideshow */
  const slides = document.querySelectorAll('.hero-slide');
  const dotLabels = document.querySelectorAll('.hero-dot-label');
  if (slides.length) {
    let current = 0;
    setInterval(() => {
      slides[current].classList.remove('active');
      dotLabels[current]?.classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
      dotLabels[current]?.classList.add('active');
    }, 5000);
  }

  /* Product Solution Section Tabs on Homepage */
  const psCatItems = document.querySelectorAll('.ps-cat-item');
  const psPanels = document.querySelectorAll('.ps-panel');
  psCatItems.forEach(item => {
    item.addEventListener('click', () => {
      psCatItems.forEach(i => i.classList.remove('active'));
      psPanels.forEach(p => p.classList.remove('active'));
      item.classList.add('active');
      const target = item.dataset.cat;
      document.querySelector(`.ps-panel[data-cat="${target}"]`)?.classList.add('active');
    });
  });

  /* Application Solutions Tabs on Homepage */
  const appTabs = document.querySelectorAll('.app-tab');
  const appPanels = document.querySelectorAll('.app-panel');
  appTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      appTabs.forEach(t => t.classList.remove('active'));
      appPanels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.querySelector(`.app-panel[data-tab="${tab.dataset.tab}"]`)?.classList.add('active');
    });
  });

  /* Catalog Page Renderer */
  const catalogGrid = document.getElementById('catalog-grid');
  if (catalogGrid) {
    const catalogSearch = document.getElementById('catalog-search-input');
    const filterChecks = document.querySelectorAll('.cat-filter');
    const urlParams = new URLSearchParams(location.search);
    const urlQ = urlParams.get('q') || '';
    const urlCat = urlParams.get('cat') || '';

    if (urlCat) {
      filterChecks.forEach(c => {
        if (c.value === urlCat) c.checked = true;
      });
    }

    const renderCatalog = () => {
      const query = (catalogSearch?.value || '').toLowerCase();
      const active = [...filterChecks].filter(c => c.checked).map(c => c.value);

      const filtered = PRODUCTS.filter(p => {
        const matchQ = !query || p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
        const matchCat = !active.length || active.includes(p.category);
        return matchQ && matchCat;
      });

      if (!filtered.length) {
        catalogGrid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-light);">No products match the selected criteria.</div>';
        return;
      }

      catalogGrid.innerHTML = filtered.map(p => `
        <div class="product-card" id="pc-${p.id}">
          <div class="product-card-img" onclick="openProductModal('${p.id}')">
            <img src="${p.image || 'images/hero-bg.png'}" alt="${p.name}" onerror="this.src='images/hero-bg.png'">
            <span class="product-card-badge">${getCatLabel(p.category)}</span>
          </div>
          <div class="product-card-body">
            <div class="product-card-name" onclick="openProductModal('${p.id}')">${p.name}</div>
            <div class="product-card-desc">${p.desc}</div>
            ${(p.features && p.features.length) ? `
            <ul class="product-features-list">
              ${p.features.slice(0, 3).map(f => `<li>${f}</li>`).join('')}
            </ul>` : ''}
            <div class="product-specs-mini">
              ${Object.entries(p.specs).slice(0, 4).map(([k, v]) => `
                <div>
                  <div class="spec-mini-label">${k}</div>
                  <div class="spec-mini-val">${v}</div>
                </div>`).join('')}
            </div>
          </div>
          <div class="product-card-actions">
            <button class="btn-view-details" onclick="openProductModal('${p.id}')">View Complete Info</button>
            <button class="btn-add-inquiry" onclick="cart.add('${p.id}')">+ Add to Inquiry</button>
          </div>
        </div>`).join('');
    };

    catalogSearch?.addEventListener('input', renderCatalog);
    filterChecks.forEach(c => c.addEventListener('change', renderCatalog));

    if (urlQ && catalogSearch) {
      catalogSearch.value = urlQ;
    }
    renderCatalog();

    /* Sidebar accordions */
    document.querySelectorAll('.sidebar-group-header').forEach(h => {
      h.addEventListener('click', () => {
        const sub = h.nextElementSibling;
        const isOpen = h.classList.contains('open');
        document.querySelectorAll('.sidebar-group-header').forEach(x => x.classList.remove('open'));
        document.querySelectorAll('.sidebar-sub').forEach(x => x.classList.remove('open'));
        if (!isOpen) { h.classList.add('open'); sub?.classList.add('open'); }
      });
    });
    document.querySelector('.sidebar-group-header')?.click();
  }

  /* Single Product Detail Page Handler (`product-detail.html`) */
  const pdRoot = document.getElementById('product-detail-root');
  if (pdRoot) {
    const urlParams = new URLSearchParams(location.search);
    const pdId = urlParams.get('id') || 'pg-sa01';
    const p = PRODUCTS.find(x => x.id === pdId) || PRODUCTS[0];

    if (p) {
      document.title = `${p.name} | STG Pacs Packaging Machinery`;
      const galleryImgs = (p.gallery && p.gallery.length) ? p.gallery : [p.image || 'images/hero-bg.png'];

      pdRoot.innerHTML = `
        <div class="pd-page-header">
          <div class="container">
            <nav class="pd-breadcrumbs" aria-label="Breadcrumb">
              <a href="index.html">HOME</a> &gt;
              <a href="products.html">SOLUTIONS</a> &gt;
              <a href="products.html?cat=${p.category}">${getCatLabel(p.category).toUpperCase()}</a> &gt;
              <span>${p.name.toUpperCase()}</span>
            </nav>
          </div>
        </div>

        <section class="pd-hero-section">
          <div class="container pd-grid-2">
            <!-- Left: Gallery -->
            <div class="pd-gallery">
              <div class="pd-main-img-box">
                <img id="pd-main-img" src="${galleryImgs[0]}" alt="${p.name}" onerror="this.src='images/hero-bg.png'">
              </div>
              ${galleryImgs.length > 1 ? `
              <div class="pd-thumb-row">
                ${galleryImgs.map((src, i) => `
                  <img class="pd-thumb ${i === 0 ? 'active' : ''}" src="${src}" alt="${p.name} view ${i+1}" onerror="this.src='images/hero-bg.png'" onclick="document.getElementById('pd-main-img').src=this.src;document.querySelectorAll('.pd-thumb').forEach(t=>t.classList.remove('active'));this.classList.add('active');">
                `).join('')}
              </div>` : ''}
            </div>

            <!-- Right: Info -->
            <div class="pd-info">
              <div class="pd-cat-badge">${getCatLabel(p.category)}</div>
              <h1 class="pd-title">${p.name}</h1>
              <p class="pd-desc">${p.desc}</p>

              ${(p.features && p.features.length) ? `
              <div class="pd-features-box">
                <h3 class="pd-section-title">Key Features &amp; Highlights</h3>
                <ul class="pd-features-list">
                  ${p.features.map(f => `<li><span class="pd-check">✓</span> ${f}</li>`).join('')}
                </ul>
              </div>` : ''}

              <div class="pd-actions">
                <button class="btn-add-inquiry pd-btn-inquiry" onclick="cart.add('${p.id}')">+ Add to Inquiry</button>
                <a href="contact.html" class="pd-btn-contact">Request Quote &amp; Specification Sheet</a>
              </div>
            </div>
          </div>
        </section>

        <!-- Specs Table Section -->
        <section class="pd-specs-section">
          <div class="container">
            <h2 class="pd-section-title pd-specs-heading">Technical Specifications</h2>
            <div class="pd-specs-table-wrap">
              <table class="pd-specs-table">
                <tbody>
                  ${Object.entries(p.specs).map(([k, v]) => `
                    <tr>
                      <th>${k}</th>
                      <td>${v}</td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        ${(p.terms && Object.keys(p.terms).length) ? `
        <section class="pd-specs-section pd-terms-section">
          <div class="container">
            <h2 class="pd-section-title pd-specs-heading">Commercial Terms &amp; Pricing Details</h2>
            <div class="pd-specs-table-wrap">
              <table class="pd-specs-table pd-terms-table">
                <tbody>
                  ${Object.entries(p.terms).map(([k, v]) => `
                    <tr>
                      <th>${k}</th>
                      <td>${v}</td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </section>` : ''}

        <!-- Related Products -->
        <section class="pd-related-section">
          <div class="container">
            <h2 class="pd-section-title">Related Machinery Solutions</h2>
            <div class="pd-related-grid">
              ${PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4).map(r => `
                <a class="pd-related-card" href="product-detail.html?id=${encodeURIComponent(r.id)}">
                  <div class="pd-related-img-wrap">
                    <img src="${r.image || 'images/hero-bg.png'}" alt="${r.name}" onerror="this.src='images/hero-bg.png'">
                  </div>
                  <div class="pd-related-name">${r.name}</div>
                </a>`).join('')}
            </div>
          </div>
        </section>
      `;
    }
  }

  /* Inquiry Form Handler */
  const inquiryForm = document.getElementById('inquiry-form');
  if (inquiryForm) {
    cart._updateUI();
    inquiryForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('inq-name').value;
      inquiryForm.closest('.inquiry-form-box').innerHTML = `
        <div class="success-msg">
          <div class="success-icon-wrap">✓</div>
          <h3>Inquiry Submitted!</h3>
          <p>Thank you, <strong>${name}</strong>. Your machine inquiry has been logged.<br>
          An STG Pacs sales engineer will contact you shortly with a tailored quote.</p>
          <a href="index.html" style="display:inline-block;margin-top:24px;padding:11px 28px;background:var(--red);color:#fff;font-family:var(--font-cond);font-weight:800;font-size:0.88rem;letter-spacing:0.08em;text-transform:uppercase;">← Back to Home</a>
        </div>`;
      cart.items = [];
      cart.save();
    });
  }

  /* Contact Form Handler */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      contactForm.closest('.contact-form-box').innerHTML = `
        <div class="success-msg">
          <div class="success-icon-wrap">✓</div>
          <h3>Message Sent!</h3>
          <p>Thank you for reaching out. Our team will respond to your message within 1 business day.</p>
          <a href="index.html" style="display:inline-block;margin-top:24px;padding:11px 28px;background:var(--red);color:#fff;font-family:var(--font-cond);font-weight:800;font-size:0.88rem;letter-spacing:0.08em;text-transform:uppercase;">← Back to Home</a>
        </div>`;
    });
  }
});
"""

with open('js/main.js', 'w') as f:
    f.write(js_content)
print('Updated js/main.js successfully!')
