/* ============================================================
   STG Pacs — main.js  (Packway-style layout)
   ============================================================ */

/* ── Dark Mode ── */
function initTheme() {
  const saved = localStorage.getItem('stgpacs_theme');
  if (saved === 'dark') document.documentElement.classList.add('dark');
  updateThemeIcons();
}
function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('stgpacs_theme', isDark ? 'dark' : 'light');
  updateThemeIcons();
}
function updateThemeIcons() {
  const isDark = document.documentElement.classList.contains('dark');
  document.querySelectorAll('#theme-toggle').forEach(btn => {
    btn.textContent = isDark ? '☀️' : '🌙';
    btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  });
}
initTheme();

/* ── Product Data ── */
const PRODUCTS = [
  /* ── Strapping Machines ── */
  {
    id: 'pg-sa01',
    industries: ['logistics','general'],
    name: 'PG-SA01 Semi-Automatic Strapping Machine',
    category: 'strapping',
    appTab: 'strapping',
    image: 'images/products/PG-_SA_p1_img2.png',
    desc: 'Instant heating in 20 seconds. Economical design with independent PCB controls for feeding, tensioning and heating. Energy saving mode activates within 15 seconds of non-use.',
    features: [
      'Instant heating in 20 seconds',
      'External adjustable tension knob for simple operation',
      'Energy saving mode within 15 seconds of non-use',
      'Innovatory die-cast seal blade eliminates blade distortion',
      'Suitable for 6~15mm strap width',
      'Stainless steel frame available for humid products'
    ],
    specs: { 'Strap Width': '6~15 mm', 'Heating Time': '20 seconds', 'Safety': 'DC24V internal', 'Table Height': '480 mm' }
  },
  {
    id: 'pg-sa02',
    industries: ['logistics','general'],
    name: 'PG-SA02 Semi-Automatic Strapping Machine',
    category: 'strapping',
    appTab: 'strapping',
    image: 'images/products/PG-_SA_p2_img2.png',
    desc: 'Easy operation with simplified process to fit habits of most people. Power saving motor stops in 15-60 seconds if non-use. Lift type tabletop allows convenient maintenance.',
    features: [
      'Easy Operation — simplified process for most operators',
      'Power Saving — motor stops in 15-60 seconds if non-use',
      'Easy Maintenance — lift type tabletop, independent PCB setups',
      'Easy Tension Adjusts — external mechanical tension knob',
      'Easy Straps Change — strap width guiders',
      'Safety Design — DC24V internal powering eliminates shock',
      'Low Table Design — suitable for low working environments, table height 480MM'
    ],
    specs: { 'Strap Width': '6~15 mm', 'Table Height': '480 mm', 'Safety': 'DC24V internal', 'Power Saving': '15-60 sec auto-stop' }
  },
  {
    id: 'pg-as03',
    industries: ['logistics','general'],
    name: 'PG-AS03 Automatic Strapping Machine',
    category: 'strapping',
    appTab: 'strapping',
    image: 'images/products/PG-_AS_p1_img2.png',
    desc: 'Modular designed aluminum alloy arch, easy to assemble and disassemble. Auto strap positioning and retry feeding functions. Convenient operating modes with panel, ball switch, and foot pedal switch.',
    features: [
      'Modular designed aluminum alloy arch — easy assembly/disassembly',
      'Auto strap positioning and retry feeding',
      'Convenient modes: panel, ball switch, foot pedal',
      'Internal electricity 24V for operator safety',
      'CKD frame with powder painting',
      'Optional custom color on iron arch cover, front doors & frame'
    ],
    specs: { 'Arch': 'Aluminum Alloy Modular', 'Control': 'Panel / Ball Switch / Foot Pedal', 'Voltage': '24V internal', 'Frame': 'CKD powder-coated' }
  },
  {
    id: 'pg-fas04',
    industries: ['logistics','general'],
    name: 'PG-FAS04 Fully Automatic Strapping System',
    category: 'strapping',
    appTab: 'strapping',
    image: 'images/products/PG-_AS_p2_img2.png',
    desc: 'Standardized power roller table model with 2 sets of photocells and pneumatic press bar. Optional 1, 2, 3, or no strapping on packages. Compatible with input and output conveyors.',
    features: [
      'Power roller table with 2 sets of photocells + pneumatic press bar',
      'Optional 1, 2, 3, or no strapping on packages',
      'Compatible with input and output conveyors',
      'Auto-stop table when no package is input',
      'Equipped with Table Roller Cover',
      'Customize arch size. Table sweep inverter (optional)'
    ],
    specs: { 'Photocells': '2 sets', 'Press Bar': 'Pneumatic', 'Strapping': '1, 2 or 3 straps (optional)', 'Table Cover': 'Roller Cover included' }
  },

  /* ── Online Strapping Machine ── */
  {
    id: 'pg-online-strapping',
    industries: ['logistics','general'],
    name: 'Online Strapping Machine',
    category: 'strapping',
    appTab: 'strapping',
    image: 'images/products/Online_strapping_machine__p1_img2.jpeg',
    desc: 'Standardized power roller table model with 2 sets of photocell. Optional straps for 1, 2 or no strapping on packages. Integrates with input and output conveyors as a complete strapping system.',
    features: [
      'Standardized power roller table with 2 sets of photocell',
      'Optional 1, 2, or no strapping configuration',
      'Compatible with input and output conveyors',
      'Optional photocell to auto-stop table when no package input',
      'Equipped with Table Roller Cover'
    ],
    specs: { 'Photocells': '2 sets', 'Strap Options': '1, 2 or 0 straps', 'System': 'Inline conveyor compatible', 'Cover': 'Table Roller Cover' }
  },

  /* ── Carton Sealers (CT) ── */
  {
    id: 'pg-ct-basic',
    industries: ['food','pharma','logistics','general'],
    name: 'PG-CT Standard Carton Sealer',
    category: 'sealers',
    appTab: 'sealing',
    image: 'images/products/PG-_CT_N_p1_img3.jpeg',
    desc: 'Equipped with Top & Bottom Belts to transport light cartons and keep sealing on the center of cartons. Suitable for various carton sizes for adhesive tape sealing.',
    features: [
      'Top & Bottom Belts for light carton transport',
      'Keeps sealing centered on cartons',
      'Suitable for various carton sizes',
      'Compact design for diverse working spaces',
      'Optional extensive working table for packing line integration'
    ],
    specs: { 'Drive': 'Top & Bottom Belt', 'Tape': 'Adhesive / OPP', 'Carton': 'Various sizes', 'Design': 'Compact' }
  },
  {
    id: 'pg-ct-side-belt',
    industries: ['food','pharma','logistics','general'],
    name: 'PG-CT Side-Belt Carton Sealer',
    category: 'sealers',
    appTab: 'sealing',
    image: 'images/products/PG-_CT_N_p2_img2.jpeg',
    desc: 'Equipped with top, side double-belts drive to transport both heavy and light cartons. Simplified operating device can fit different shapes and seal two tapes on top and bottom simultaneously.',
    features: [
      'Top + side double-belts — handles heavy and light cartons',
      'Seals two tapes on top and bottom simultaneously',
      'Height and width adjusted by crank handle',
      'Automatic folding of front flap, rear flap, and side flaps',
      'Durable stable belts for continued sealing applications',
      'Optional extensive working tables for packing line'
    ],
    specs: { 'Drive': 'Top + Side Double Belt', 'Sealing': 'Top & Bottom simultaneous', 'Adjust': 'Crank handle (H & W)', 'Flap Fold': 'Auto front/rear/side' }
  },
  {
    id: 'pg-ct-random',
    industries: ['food','pharma','logistics','general'],
    name: 'PG-CT Random Carton Sealer with Conveyor',
    category: 'sealers',
    appTab: 'sealing',
    image: 'images/products/PG-_CT_N_p4_img3.jpeg',
    desc: 'Equipped with top and side double-belts with peak type cutting blade for easy tape cutting. Can work with auto packaging equipment and auto strapping machinery with sensors.',
    features: [
      'Top and side double-belts transport heavy and light cartons',
      'Advanced peak type cutting blade for clean tape cutting',
      'Works with auto strapping machinery with sensors',
      'Optional extensive working tables',
      'Compact design for diverse working spaces'
    ],
    specs: { 'Drive': 'Top + Side Double Belt', 'Blade': 'Peak type cutting', 'Integration': 'Auto strapping compatible', 'Tape': 'Adhesive OPP' }
  },
  {
    id: 'pg-ct-side-sealer',
    industries: ['food','pharma','logistics','general'],
    name: 'PG-CT Side Sealing Machine',
    category: 'sealers',
    appTab: 'sealing',
    image: 'images/products/PG-_CT_N_p5_img2.jpeg',
    desc: 'Seals two tapes on the right and left side simultaneously. Top and bottom belts transport both heavy and light cartons. Advanced peak type cutting blade ensures clean tape cuts.',
    features: [
      'Seals two tapes on right and left side simultaneously',
      'Top and bottom belts for carton transport',
      'Advanced peak type cutting blade for clean cuts',
      'Compatible with auto packaging and strapping machinery',
      'Optional extensive working tables'
    ],
    specs: { 'Sealing': 'Right & Left Side', 'Drive': 'Top & Bottom Belt', 'Blade': 'Peak type cutting', 'Compat.': 'Auto packing line' }
  },
  {
    id: 'pg-ct-pneumatic',
    industries: ['food','pharma','logistics','general'],
    name: 'PG-CT Fully Automatic Pneumatic Carton Sealer',
    category: 'sealers',
    appTab: 'sealing',
    image: 'images/products/PG-_CT_N_p6_img2.jpeg',
    desc: 'Top & bottom belts with 4 sets of taping heads on both sides. Width & height automatically adjusted by pneumatic system. Ideal for fully-automatic packing systems with various carton sizes.',
    features: [
      'Top & bottom belts with 4 sets of taping heads',
      'Automatic pneumatic width & height adjustment',
      'Suitable for fully-automatic packing lines',
      'Durable stable belts for continuous operation',
      'Equipped with power roller table and pneumatic pushing bar',
      'Open offer for customized machinery'
    ],
    specs: { 'Taping Heads': '4 sets (both sides)', 'Adjust': 'Pneumatic automatic', 'Drive': 'Top & Bottom Belt', 'Extra': 'Power roller + pneumatic bar' }
  },

  /* ── Taping & Strapping Combo ── */
  {
    id: 'pg-combo-tape-strap',
    industries: ['logistics','general'],
    name: 'Taping & Strapping Combo Machine',
    category: 'inline',
    appTab: 'forming',
    image: 'images/products/PG_TAPING_AND_STRAPPING_COMBO_MACHINE_p1_img2.png',
    desc: 'Economic type semi-automatic extensive & side double belts driving carton sealing machine. Equipped with extensive and right & left sides double driving belts. Connect with strapping machine and conveyors for a complete packing line.',
    features: [
      'Extensive and right/left sides double driving belts',
      'Connects with strapping machine and conveyors',
      'Complete packing line integration',
      'Customizable for different carton sizes',
      'Semi-automatic economical design'
    ],
    specs: { 'Type': 'Semi-Auto Combo', 'Drive': 'Side Double Belt', 'Integration': 'Strapping + Conveyor', 'Carton': 'Customizable sizes' }
  },

  /* ── Scissor Lift ── */
  {
    id: 'pg-scissor-lift',
    industries: ['logistics','general','plastics'],
    name: 'Hydraulic Scissor Lift',
    category: 'inline',
    appTab: 'forming',
    image: 'images/products/PG-_SCIOSSOR_LIFT_p1_img2.png',
    desc: 'Hydraulic scissor lifts providing safe and efficient means of elevating workers and materials to required heights. Custom-built as per customer requirement with capacity from 500kg to 15000 kgs and heights from 0.5 mtr to 8 mtr.',
    features: [
      'Capacity: 500 kg to 15,000 kgs (customizable)',
      'Height range: 0.5 mtr to 8 mtr (heavy load)',
      'Loading/unloading trolleys and pallets from trucks',
      'Floor to floor transfer of goods and materials',
      'Working platform for labor',
      'Lifting high capacity material to desired level'
    ],
    specs: { 'Capacity': '500 kg – 15,000 kgs', 'Height': '0.5 mtr – 8 mtr', 'Type': 'Hydraulic', 'Build': 'Custom per requirement' }
  },

  /* ── Filling, Capping, Labelling ── */
  {
    id: 'pg-oil-filling',
    industries: ['food','chemical','pharma'],
    name: 'Automatic Oil/Liquid Filling Machine',
    category: 'filling',
    appTab: 'filling',
    image: 'images/products/FILLCAPLABEL_MACHINE_cataloge_p2_img3.png',
    desc: 'PLC based filling machine for all types of oils — hair oil, lubricant oil, edible oil. Available with 2, 4, 6, 8 heads. Fully automatic with syringe, volume adjustment block, conveyor, filling nozzles and no-bottle-no-fill arrangement.',
    features: [
      'PLC based filling — hair oil, lubricant oil, edible oil',
      'Available in 2, 4, 6, 8 filling heads',
      'No bottle no fill arrangement',
      'Fully automatic conveyor integration',
      'Suitable for daily production of 5,000–50,000 bottles per shift'
    ],
    specs: { 'Heads': '2, 4, 6 or 8 heads', 'Type': 'PLC based fully automatic', 'Output': '5,000–50,000 bottles/shift', 'Oil Types': 'Hair, Lubricant, Edible' }
  },
  {
    id: 'pg-15ltr-filling',
    industries: ['food','chemical'],
    name: '15 Ltr Oil Filling Machine',
    category: 'filling',
    appTab: 'filling',
    image: 'images/products/FILLCAPLABEL_MACHINE_cataloge_p2_img2.png',
    desc: 'High capacity special purpose large volume filling machine built on gear pump technology. Available in both automatic and semi-automatic versions. Filling capacity from 1 lts to 15 lts.',
    features: [
      'Filling capacity: 1 ltr to 15 ltr',
      'Gear pump technology for accuracy',
      'Available in automatic and semi-automatic versions',
      'Output: 2,000 to 10,000 cans per shift'
    ],
    specs: { 'Capacity': '1 ltr – 15 ltr', 'Technology': 'Gear pump', 'Output': '2,000–10,000 cans/shift', 'Mode': 'Auto / Semi-Auto' }
  },
  {
    id: 'pg-capping',
    industries: ['food','pharma','chemical'],
    name: 'Automatic ROPP/PLC Capping Machine',
    category: 'filling',
    appTab: 'filling',
    image: 'images/products/FILLCAPLABEL_MACHINE_cataloge_p3_img3.png',
    desc: 'Automatic PLC capping machine tested at various levels with very low maintenance. Self-supported on stainless steel leg with height adjustment. Precision built on sturdy welded steel frame enclosed in stainless steel sheet.',
    features: [
      'PLC controlled automatic capping',
      'Stainless steel legs with height adjustment',
      'Sturdy welded steel frame, fully enclosed in SS sheet',
      'Very low maintenance design',
      'Doors provided for easy servicing'
    ],
    specs: { 'Type': 'ROPP / PLC Auto', 'Frame': 'SS welded steel', 'Legs': 'SS with height adjust', 'Maintenance': 'Very low' }
  },
  {
    id: 'pg-labelling',
    industries: ['food','pharma','chemical'],
    name: 'Automatic Sticker Labelling Machine',
    category: 'filling',
    appTab: 'filling',
    image: 'images/products/FILLCAPLABEL_MACHINE_cataloge_p3_img2.png',
    desc: 'Automatic labelling machine for applying self-adhesive stickers on bottles and containers. Full wrap around and partial wrap around labelling. Highly flexible — quickly adapted for different sized and shaped containers.',
    features: [
      'Full wrap around and partial wrap around labelling',
      'Self-adhesive sticker application',
      'Highly flexible for different container sizes and shapes',
      'Quick adaptation between product changeovers'
    ],
    specs: { 'Label': 'Self-adhesive sticker', 'Wrap': 'Full & Partial wrap around', 'Flexibility': 'Multiple sizes & shapes', 'Type': 'Automatic' }
  },
  {
    id: 'pg-cream-filling',
    industries: ['pharma','food','chemical'],
    name: 'Cream/Jam/Lotion Filling Machine',
    category: 'filling',
    appTab: 'filling',
    image: 'images/products/FILLCAPLABEL_MACHINE_cataloge_p4_img2.png',
    desc: 'Filling machine for highly viscous liquids and creams — jams, shampoo, sauce, creams. Square block with pin valve for accuracy. Pneumatic pin valve control. Available in 1, 2, 4 heads.',
    features: [
      'Suitable for Jams, Shampoo, Sauces, and viscous liquids',
      'Pin valve for filling accuracy',
      'Pneumatic control for the pin valve',
      'Hopper for cream loading',
      'Available in 1, 2, 4 filling heads'
    ],
    specs: { 'Heads': '1, 2 or 4 heads', 'Valve': 'Pin valve — pneumatic', 'Material': 'Viscous liquids & creams', 'Hopper': 'Included' }
  },

  /* ── Plastic Grinder ── */
  {
    id: 'pg-grinder-re16',
    industries: ['plastics'],
    name: 'Plastic Grinder Machine RE 16" with Blower',
    category: 'grinder',
    appTab: 'grinder',
    image: 'images/products/_RE_16_WITH_BLOWER_p3_img5.png',
    desc: 'Heavy duty plastic grinder RE 16" with blower for grinding PET Bottles/Jars up to 10 ltr, Laminates, Film, Wrappers. 80–100 kgs/hour grinding capacity. Continuous duty cycle with 5 blades (3 rotating, 2 fixed).',
    features: [
      'Grinds PET Bottles/Jars up to 10 ltr, Laminates, Film, Wrappers',
      'Grinding capacity: 80–100 kgs/hour (low density material)',
      '5 blades — 3 rotating, 2 fixed',
      'Throat size: 16" × 16"',
      'Continuous duty cycle',
      'Hopper interlocked with limit switch for safety',
      'D.O.L. Starter for safety',
      'Mesh size 15mm (customizable)'
    ],
    specs: {
      'Model': 'RE 16" B (With blower)',
      'Power': '10+2 HP',
      'Capacity/hr': '80–100 kgs (Low density)',
      'Blades': '5 (3 Rotating, 2 Fixed)',
      'Throat Size': '16" × 16"',
      'Machine Weight': '1076 kgs (approx)',
      'Dimensions': 'L99" × W78" × H95"',
      'Duty Cycle': 'Continuous'
    }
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

  /* Theme toggle */
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

  /* Mobile nav toggle */
  const menuToggle = document.getElementById('mobile-toggle');
  const menuOverlay = document.getElementById('menu-overlay');
  const menuDrawer = document.getElementById('menu-drawer');
  const menuClose = document.getElementById('menu-drawer-close');

  const openMenu = () => { menuOverlay?.classList.add('open'); menuDrawer?.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const closeMenu = () => { menuOverlay?.classList.remove('open'); menuDrawer?.classList.remove('open'); document.body.style.overflow = ''; };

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
    document.body.style.overflow = 'hidden';
    cart._updateUI();
  };
  const closeInquiryDrawer = () => {
    inquiryDrawer?.classList.remove('open');
    inquiryOverlay?.classList.remove('open');
    document.body.style.overflow = '';
  };

  document.getElementById('rp-inquiry-btn')?.addEventListener('click', openInquiryDrawer);
  document.getElementById('inquiry-drawer-close')?.addEventListener('click', closeInquiryDrawer);
  inquiryOverlay?.addEventListener('click', (e) => { if (e.target === inquiryOverlay) closeInquiryDrawer(); });

  /* Search modal */
  const searchWrap = document.getElementById('search-modal-wrap');
  const searchInput = document.getElementById('search-input');
  const searchResultsList = document.getElementById('search-results-list');

  const openSearch = () => { searchWrap?.classList.add('open'); document.body.style.overflow = 'hidden'; setTimeout(() => searchInput?.focus(), 80); renderSearch(''); };
  const closeSearch = () => { searchWrap?.classList.remove('open'); document.body.style.overflow = ''; };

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
        <img src="${p.image || 'images/hero-bg.png'}" alt="${p.name}" class="search-result-img" onerror="this.src='images/hero-bg.png'">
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
    const indChecks = document.querySelectorAll('.ind-filter');
    const urlQ = new URLSearchParams(location.search).get('q') || '';

    const renderCatalog = () => {
      const query = (catalogSearch?.value || '').toLowerCase();
      const active = [...filterChecks].filter(c => c.checked).map(c => c.value);
      const activeInd = [...indChecks].filter(c => c.checked).map(c => c.value);
      const filtered = PRODUCTS.filter(p => {
        const matchQ = !query || p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
        const matchCat = !active.length || active.includes(p.category);
        const matchInd = !activeInd.length || (p.industries && p.industries.some(i => activeInd.includes(i)));
        return matchQ && matchCat && matchInd;
      });
      if (!filtered.length) {
        catalogGrid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-light);">No products match the selected filters.</div>';
        return;
      }
      const catLabel = (cat) => {
        const map = { erectors: 'Carton Erectors', sealers: 'Carton Sealers', strapping: 'Strapping Machine', inline: 'Inline System', filling: 'Filling / Capping / Labelling', grinder: 'Plastic Grinder' };
        return map[cat] || cat;
      };
      catalogGrid.innerHTML = filtered.map(p => `
        <div class="product-card" id="pc-${p.id}">
          <a class="product-card-img" href="product-detail.html?id=${encodeURIComponent(p.id)}" aria-label="View ${p.name} details">
            <img src="${p.image || 'images/hero-bg.png'}" alt="${p.name}" onerror="this.src='images/hero-bg.png'">
            <span class="product-card-badge">${catLabel(p.category)}</span>
          </a>
          <div class="product-card-body">
            <a class="product-card-name product-card-name-link" href="product-detail.html?id=${encodeURIComponent(p.id)}">${p.name}</a>
            <div class="product-card-desc">${p.desc}</div>
            ${p.features && p.features.length ? `<ul class="product-features-list">${p.features.slice(0,4).map(f => `<li>${f}</li>`).join('')}</ul>` : ''}
            <div class="product-specs-mini">
              ${Object.entries(p.specs).slice(0,4).map(([k,v]) => `
                <div>
                  <div class="spec-mini-label">${k}</div>
                  <div class="spec-mini-val">${v}</div>
                </div>`).join('')}
            </div>
          </div>
          <div class="product-card-actions">
            <a class="btn-view-detail" href="product-detail.html?id=${encodeURIComponent(p.id)}">View Details →</a>
            <button class="btn-add-inquiry" onclick="cart.add('${p.id}')">+ Add to Inquiry</button>
          </div>
        </div>`).join('');
    };


    catalogSearch?.addEventListener('input', renderCatalog);
    filterChecks.forEach(c => c.addEventListener('change', renderCatalog));
    indChecks.forEach(c => c.addEventListener('change', renderCatalog));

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

  /* ── Product Detail page ── */
  const detailRoot = document.getElementById('product-detail-root');
  if (detailRoot) {
    const pid = new URLSearchParams(location.search).get('id');
    const p = PRODUCTS.find(x => x.id === pid);
    if (!p) {
      detailRoot.innerHTML = `
        <div class="container" style="padding:80px 40px;text-align:center;">
          <h2 style="color:var(--navy);margin-bottom:16px;">Product Not Found</h2>
          <p style="color:var(--text-mid);margin-bottom:24px;">The requested product could not be found. It may have been removed or the link is incorrect.</p>
          <a href="products.html" style="display:inline-block;padding:12px 32px;background:var(--red);color:#fff;font-family:var(--font-cond);font-weight:800;text-transform:uppercase;letter-spacing:0.08em;">← Back to Products</a>
        </div>`;
    } else {
      document.title = `${p.name} | STG Pacs Packaging Machinery`;
      const catLabel = (cat) => {
        const map = { erectors: 'Carton Erectors', sealers: 'Carton Sealers', strapping: 'Strapping Machine', inline: 'Inline System', filling: 'Filling / Capping / Labelling', grinder: 'Plastic Grinder' };
        return map[cat] || cat;
      };
      const galleryImgs = [p.image, ...(p.gallery || [])].filter(Boolean);
      detailRoot.innerHTML = `
        <!-- Breadcrumb -->
        <div class="pd-breadcrumb-wrap">
          <div class="container">
            <nav class="pd-breadcrumb" aria-label="Breadcrumb">
              <a href="index.html">Home</a>
              <span class="pd-bc-sep">›</span>
              <a href="products.html">Products</a>
              <span class="pd-bc-sep">›</span>
              <span class="pd-bc-current">${p.name}</span>
            </nav>
          </div>
        </div>

        <!-- Main detail section -->
        <section class="pd-main">
          <div class="container pd-grid">

            <!-- Left: gallery -->
            <div class="pd-gallery">
              <div class="pd-main-img-wrap">
                <img id="pd-main-img" src="${galleryImgs[0] || 'images/hero-bg.png'}" alt="${p.name}" onerror="this.src='images/hero-bg.png'">
              </div>
              ${galleryImgs.length > 1 ? `
              <div class="pd-thumb-row">
                ${galleryImgs.map((src, i) => `
                  <img class="pd-thumb ${i === 0 ? 'active' : ''}" src="${src}" alt="${p.name} view ${i+1}" onerror="this.src='images/hero-bg.png'" onclick="document.getElementById('pd-main-img').src=this.src;document.querySelectorAll('.pd-thumb').forEach(t=>t.classList.remove('active'));this.classList.add('active');">
                `).join('')}
              </div>` : ''}
            </div>

            <!-- Right: info -->
            <div class="pd-info">
              <div class="pd-cat-badge">${catLabel(p.category)}</div>
              <h1 class="pd-title">${p.name}</h1>
              <p class="pd-desc">${p.desc}</p>

              ${p.features && p.features.length ? `
              <div class="pd-features-box">
                <h3 class="pd-section-title">Key Features</h3>
                <ul class="pd-features-list">
                  ${p.features.map(f => `<li>${f}</li>`).join('')}
                </ul>
              </div>` : ''}

              <div class="pd-actions">
                <button class="btn-add-inquiry pd-btn-inquiry" onclick="cart.add('${p.id}')">+ Add to Inquiry</button>
                <a href="contact.html" class="pd-btn-contact">Request Quote</a>
              </div>
            </div>
          </div>
        </section>

        <!-- Specifications table -->
        <section class="pd-specs-section">
          <div class="container">
            <h2 class="pd-section-title pd-specs-heading">Technical Specifications</h2>
            <div class="pd-specs-table-wrap">
              <table class="pd-specs-table">
                <tbody>
                  ${Object.entries(p.specs).map(([k,v]) => `
                    <tr>
                      <th>${k}</th>
                      <td>${v}</td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <!-- Related products -->
        <section class="pd-related-section">
          <div class="container">
            <h2 class="pd-section-title">Related Products</h2>
            <div class="pd-related-grid">
              ${PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0,4).map(r => `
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
