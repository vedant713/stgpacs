/* ============================================================
   STG Pacs — main.js  (Packway-style layout)
   ============================================================ */

/* ── Product Data ── */
const PRODUCTS = [
  {
    id: 'stg-563be',
    name: 'STG-563BE Carton Case Pack Station',
    category: 'erectors',
    appTab: 'forming',
    desc: 'Pneumatic bottom-flap folding & sealing station. Rapidly forms flat blanks into ready-to-fill boxes with hot-melt glue or tape.',
    specs: { 'Dimensions': '2050×1380×1480 mm', 'Box Range': '250×200×150 ~ 500×500×500 mm', 'Operation': 'Pneumatic Auto', 'Air': '6 kg/cm²' }
  },
  {
    id: 'stg-560e',
    name: 'STG-560E High-Speed Carton Erector',
    category: 'erectors',
    appTab: 'forming',
    desc: 'High-performance mechanical carton forming machine for large production lines requiring high hourly throughput.',
    specs: { 'Capacity': 'Up to 12 boxes/min', 'Magazine': '100 flat cartons', 'Operation': 'Continuous Mech.', 'Power': '3Ph 220V/380V' }
  },
  {
    id: 'stg-569saf',
    name: 'STG-569SAF Random Carton Sealer',
    category: 'sealers',
    appTab: 'sealing',
    desc: 'Automatically adjusts to different carton dimensions and seals top & bottom flaps using OPP adhesive tape.',
    specs: { 'Tape Width': '2" or 3" OPP', 'Box Range': '150×120×120 ~ 500×500×500 mm', 'Capacity': '15 boxes/min', 'Belt Speed': '20 m/min' }
  },
  {
    id: 'stg-565u',
    name: 'STG-565U Uniform Carton Sealer',
    category: 'sealers',
    appTab: 'sealing',
    desc: 'Economical side-belt-drive carton sealer for uniform-batch production. Minimal adjustment time between runs.',
    specs: { 'Tape Width': '2" standard', 'Box Range': '150×120×120 ~ 600×500×500 mm', 'Operation': 'Manual adjust', 'Drive': 'Dual Side Belt' }
  },
  {
    id: 'stg-0860cls2r',
    name: 'STG-0860CLS2R Low-Profile Strapping',
    category: 'strapping',
    appTab: 'strapping',
    desc: 'Fully-automatic low-profile strapping for heavy or large bundles requiring high structural security.',
    specs: { 'Strap Width': '9/12/15 mm PP/PET', 'Tension': '15~50 kgf (Adj.)', 'Cycle': '2.2 sec/strap', 'Arch': '850×600 mm' }
  },
  {
    id: 'stg-311h',
    name: 'STG-311H High-Speed Auto Strapping',
    category: 'strapping',
    appTab: 'strapping',
    desc: 'High-speed loop strapping machine with auto-looping, strap re-feed and hands-free foot-pedal trigger.',
    specs: { 'Speed': 'Up to 30 straps/min', 'Strap': 'PP 5~9 mm', 'Tension': '5~40 kgf', 'Arch': '650×500 mm' }
  },
  {
    id: 'stg-216h',
    name: 'STG-216H Semi-Auto Strapping Machine',
    category: 'strapping',
    appTab: 'strapping',
    desc: 'Durable open-cabinet table strapping machine for general packing. Simple controls, easy maintenance.',
    specs: { 'Table Ht.': '750 mm', 'Strap': 'PP 6~15 mm', 'Tension': '15~45 kgf', 'Power': '1Ph 110V/220V' }
  },
  {
    id: 'stg-combo-1',
    name: 'STG-569SAF + STG-0860CATS2B Inline System',
    category: 'inline',
    appTab: 'forming',
    desc: 'Fully-integrated inline sealing and dual-strapping combination. Eliminates manual box transfer between stages.',
    specs: { 'Length': '~3200 mm', 'Workflow': 'Seal + Strap', 'Controls': 'PLC Touch Panel', 'Conv. Height': '650~800 mm (Adj.)' }
  }
];

/* ── Inquiry Cart ── */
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
    if (ex) { ex.qty += 1; } else { this.items.push({ id, name: p.name, qty: 1 }); }
    this.save();
    showToast(`${p.name} added to inquiry.`);
  }
  remove(id) { this.items = this.items.filter(x => x.id !== id); this.save(); }
  changeQty(id, delta) {
    const item = this.items.find(x => x.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) this.remove(id); else this.save();
  }
  get count() { return this.items.reduce((s, x) => s + x.qty, 0); }
  _updateUI() {
    /* badges */
    document.querySelectorAll('.rp-badge, .header-cart-badge').forEach(el => {
      el.textContent = this.count;
      el.style.display = this.count > 0 ? 'flex' : 'none';
    });
    /* drawer */
    const container = document.getElementById('inquiry-drawer-items');
    if (container) this._renderDrawer(container);
    /* inquiry page list */
    const pageList = document.getElementById('inquiry-page-items');
    if (pageList) this._renderPageList(pageList);
  }
  _renderDrawer(el) {
    if (!this.items.length) {
      el.innerHTML = '<div class="inquiry-empty">Your inquiry list is empty.<br>Add machinery from the catalog.</div>';
      return;
    }
    el.innerHTML = this.items.map(item => `
      <div class="inquiry-item">
        <img src="images/hero-bg.png" alt="${item.name}" class="inquiry-item-img">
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
      el.innerHTML = '<div style="color:var(--text-light);padding:20px 0;font-size:0.9rem;">No items added. <a href="products.html" style="color:var(--blue-link);">Browse products →</a></div>';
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

/* ── Toast notification ── */
function showToast(msg) {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<span style="color:var(--red);font-size:1rem;">✓</span> ${msg}`;
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateY(10px)'; t.style.transition = 'all 0.3s'; setTimeout(() => t.remove(), 300); }, 3000);
}

/* ── DOM Ready ── */
document.addEventListener('DOMContentLoaded', () => {
  cart._updateUI();

  /* Sticky header */
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  /* Mobile nav toggle */
  const menuToggle = document.getElementById('mobile-toggle');
  const menuOverlay = document.getElementById('menu-overlay');
  const menuDrawer = document.getElementById('menu-drawer');
  const menuClose = document.getElementById('menu-drawer-close');

  const openMenu = () => { menuOverlay?.classList.add('open'); menuDrawer?.classList.add('open'); };
  const closeMenu = () => { menuOverlay?.classList.remove('open'); menuDrawer?.classList.remove('open'); };

  menuToggle?.addEventListener('click', openMenu);
  menuClose?.addEventListener('click', closeMenu);
  menuOverlay?.addEventListener('click', closeMenu);

  /* Right panel Menu button */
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

  /* Search modal */
  const searchWrap = document.getElementById('search-modal-wrap');
  const searchInput = document.getElementById('search-input');
  const searchResultsList = document.getElementById('search-results-list');

  const openSearch = () => { searchWrap?.classList.add('open'); setTimeout(() => searchInput?.focus(), 80); renderSearch(''); };
  const closeSearch = () => searchWrap?.classList.remove('open');

  document.getElementById('search-btn')?.addEventListener('click', openSearch);
  searchWrap?.addEventListener('click', e => { if (e.target === searchWrap) closeSearch(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeSearch(); closeMenu(); closeInquiryDrawer(); } });

  searchInput?.addEventListener('input', () => renderSearch(searchInput.value));

  function renderSearch(query) {
    if (!searchResultsList) return;
    if (!query.trim()) {
      searchResultsList.innerHTML = '<div class="search-empty">Type to search STG Pacs machinery…</div>';
      return;
    }
    const q = query.toLowerCase();
    const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
    if (!matches.length) {
      searchResultsList.innerHTML = `<div class="search-empty">No results for "<strong>${query}</strong>"</div>`;
      return;
    }
    searchResultsList.innerHTML = matches.map(p => `
      <div class="search-result-item" onclick="location.href='products.html?q=${encodeURIComponent(p.id)}'">
        <img src="images/hero-bg.png" alt="${p.name}" class="search-result-img">
        <div>
          <div class="search-result-name">${p.name}</div>
          <div class="search-result-cat">${p.category.toUpperCase()}</div>
        </div>
      </div>`).join('');
  }

  /* ── Hero Slideshow ── */
  const slides = document.querySelectorAll('.hero-slide');
  const dotLabels = document.querySelectorAll('.hero-dot-label');
  if (slides.length) {
    let current = 0;
    const rotate = () => {
      slides[current].classList.remove('active');
      dotLabels[current]?.classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
      dotLabels[current]?.classList.add('active');
    };
    setInterval(rotate, 5000);
  }

  /* ── Product Solution Section tabs ── */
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

  /* ── Application Solutions tabs ── */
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

  /* ── Catalog page ── */
  const catalogGrid = document.getElementById('catalog-grid');
  if (catalogGrid) {
    const catalogSearch = document.getElementById('catalog-search-input');
    const filterChecks = document.querySelectorAll('.cat-filter');
    const urlQ = new URLSearchParams(location.search).get('q') || '';

    const renderCatalog = () => {
      const query = (catalogSearch?.value || '').toLowerCase();
      const active = [...filterChecks].filter(c => c.checked).map(c => c.value);
      const filtered = PRODUCTS.filter(p => {
        const matchQ = !query || p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
        const matchCat = !active.length || active.includes(p.category);
        return matchQ && matchCat;
      });
      if (!filtered.length) {
        catalogGrid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-light);">No products match the selected filters.</div>';
        return;
      }
      catalogGrid.innerHTML = filtered.map(p => `
        <div class="product-card" id="pc-${p.id}">
          <div class="product-card-img">
            <img src="images/hero-bg.png" alt="${p.name}">
            <span class="product-card-badge">${p.category.replace('erectors','Carton Erectors').replace('sealers','Carton Sealers').replace('strapping','Strapping').replace('inline','Inline System')}</span>
          </div>
          <div class="product-card-body">
            <div class="product-card-name">${p.name}</div>
            <div class="product-card-desc">${p.desc}</div>
            <div class="product-specs-mini">
              ${Object.entries(p.specs).map(([k,v]) => `
                <div>
                  <div class="spec-mini-label">${k}</div>
                  <div class="spec-mini-val">${v}</div>
                </div>`).join('')}
            </div>
          </div>
          <div class="product-card-actions">
            <button class="btn-add-inquiry" onclick="cart.add('${p.id}')">+ Add to Inquiry</button>
          </div>
        </div>`).join('');
    };

    catalogSearch?.addEventListener('input', renderCatalog);
    filterChecks.forEach(c => c.addEventListener('change', renderCatalog));

    // pre-fill search from URL
    if (urlQ && catalogSearch) {
      const match = PRODUCTS.find(p => p.id === urlQ);
      if (match) catalogSearch.value = match.name;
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
    // Open first group by default
    document.querySelector('.sidebar-group-header')?.click();
  }

  /* ── Inquiry page form ── */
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
          A STG Pacs sales engineer will contact you shortly with a tailored quote.</p>
          <a href="index.html" style="display:inline-block;margin-top:24px;padding:11px 28px;background:var(--red);color:#fff;font-family:var(--font-cond);font-weight:800;font-size:0.88rem;letter-spacing:0.08em;text-transform:uppercase;">← Back to Home</a>
        </div>`;
      cart.items = [];
      cart.save();
    });
  }

  /* ── Contact form ── */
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
