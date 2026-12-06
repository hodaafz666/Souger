'use strict';

const PRODUCTS = [
  {id:'sugar',name:'سوگر برگر ذغالی',price:800,category:'charcoal',tag:'پیشنهاد سوگر',image:'assets/burger-sugar.jpg',desc:'برگر دست‌ساز با گوشت خالص، خیارشور، سس مخصوص، سس بیکن، پیاز کاراملی و سیب‌زمینی سرخ‌کرده.'},
  {id:'classic',name:'کلاسیک برگر ذغالی',price:690,category:'charcoal',tag:'کلاسیک',image:'assets/burger-classic.jpg',desc:'برگر دست‌ساز با گوشت خالص، خیارشور، سس مخصوص و سیب‌زمینی سرخ‌کرده.'},
  {id:'cheese',name:'چیزبرگر ذغالی',price:740,category:'charcoal',tag:'پنیر چدار',image:'assets/burger-cheese.jpg',desc:'برگر دست‌ساز با گوشت خالص، پنیر چدار، خیارشور، سس مخصوص و سیب‌زمینی سرخ‌کرده.'},
  {id:'jalapeno',name:'هالوپینو برگر ذغالی',price:760,category:'charcoal',tag:'تند',image:'assets/burger-jalapeno.jpg',desc:'برگر دست‌ساز با گوشت خالص، خیارشور، سس مخصوص، فلفل هالوپینو و سیب‌زمینی سرخ‌کرده.'},
  {id:'mushroom',name:'ماشوروم برگر ذغالی',price:760,category:'charcoal',tag:'سس قارچ',image:'assets/burger-mushroom.jpg',desc:'برگر دست‌ساز با گوشت خالص، سس قارچ، خیارشور و سیب‌زمینی سرخ‌کرده.'},
  {id:'special',name:'برگر ویژه',price:780,category:'charcoal',tag:'ویژه',image:'assets/burger-special.jpg',desc:'برگر دست‌ساز با گوشت خالص، خیارشور، سس مخصوص، سس قارچ، پیاز کاراملی و سیب‌زمینی سرخ‌کرده.'},
  {id:'onion',name:'آویون برگر ذغالی',price:760,category:'charcoal',tag:'پیاز کاراملی',image:'assets/burger-onion.jpg',desc:'برگر دست‌ساز با گوشت خالص، خیارشور، سس مخصوص، پیاز کاراملی و سیب‌زمینی سرخ‌کرده.'},
  {id:'bacon',name:'بیکن برگر ذغالی',price:760,category:'charcoal',tag:'بیکن ورقه‌ای',image:'assets/burger-bacon-grill.jpg',desc:'برگر دست‌ساز با گوشت خالص، بیکن ورقه‌ای، خیارشور، سس مخصوص و سیب‌زمینی سرخ‌کرده.'},
  {id:'bacon-onion',name:'آویون بیکن برگر',price:780,category:'charcoal',tag:'بیکن',image:'assets/burger-bacon.jpg',desc:'برگر دست‌ساز با گوشت خالص، بیکن ورقه‌ای، پیاز کاراملی، خیارشور، سس مخصوص و سیب‌زمینی سرخ‌کرده.'},
  {id:'zinger-cheese',name:'چیز زینگر',price:590,category:'zinger',tag:'سوخاری',image:'assets/zinger-cheese.jpg',desc:'سینه مرغ سوخاری، خیارشور، سس چدار، سس چیلی تای، کلم و نان باگت.'},
  {id:'zinger-katari',name:'کاتری زینگر',price:540,category:'zinger',tag:'سوخاری',image:'assets/zinger-katari.jpg',desc:'سینه مرغ سوخاری، خیارشور، سس مخصوص، سس چیلی تای، کلم و نان باگت.'},
  {id:'zinger-garlic',name:'گارلیک زینگر',price:580,category:'zinger',tag:'سس سیر',image:'assets/zinger-garlic.jpg',desc:'سینه مرغ سوخاری، خیارشور، سس سیر، سس چیلی تای، کلم و نان باگت.'},
  {id:'zinger-spicy',name:'اسپایسی زینگر',price:580,category:'zinger',tag:'تند',image:'assets/zinger-spicy.jpg',desc:'سینه مرغ سوخاری، خیارشور، سس چیلی تای، کلم و نان باگت.'},
  {id:'zinger-onion',name:'اونیون زینگر',price:590,category:'zinger',tag:'پیاز کاراملی',image:'assets/zinger-onion.jpg',desc:'سینه مرغ سوخاری، خیارشور، پیاز کاراملی، سس چیلی تای، کلم و نان باگت.'},
  {id:'zinger-royal',name:'رویال زینگر',price:590,category:'zinger',tag:'رویال',image:'assets/zinger-royal.jpg',desc:'سینه مرغ سوخاری، خیارشور، ژامبون مرغ، سس چیلی تای، کلم و نان باگت.'},
  {id:'fries-classic',name:'سیب‌زمینی کلاسیک',price:300,category:'side',tag:'پیش‌غذا',image:'assets/burger-special.jpg',desc:'سیب‌زمینی سرخ‌کرده کلاسیک.'},
  {id:'fries-cheddar',name:'سیب‌زمینی با سس دیپ چدار',price:350,category:'side',tag:'پیش‌غذا',image:'assets/burger-cheese.jpg',desc:'سیب‌زمینی سرخ‌کرده با سس دیپ چدار.'},
  {id:'special-fries',name:'اسپشیال فرایز دو نفره',price:550,category:'side',tag:'دو نفره',image:'assets/burger-special.jpg',desc:'سیب‌زمینی سرخ‌شده، سس آلفردو، سس باربیکیو، پنیر چدار و ژامبون گریل‌شده.'}
];

const CASHBACK_DEFAULT = 0.05;
const CASHBACK_BOOST_IDS = new Set(['sugar','special','special-fries','zinger-royal']);
const WALLET_KEY = 'sugar_cashback_wallet';
const REWARD_GOAL = 50000;

const DISCOUNT_TIERS = [
  { min: 8, rate: 0.10, label: '۱۰٪ تخفیف' },
  { min: 6, rate: 0.07, label: '۷٪ تخفیف'  },
  { min: 4, rate: 0.05, label: '۵٪ تخفیف'  },
];

PRODUCTS.forEach(p => {
  p.cashback = CASHBACK_BOOST_IDS.has(p.id) ? 0.10 : CASHBACK_DEFAULT;
});

const $  = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const money = v => new Intl.NumberFormat('fa-IR').format(Math.round(v || 0));
const CATEGORY_NAMES = { all:'همه محصولات', charcoal:'برگرهای ذغالی', zinger:'زینگرها', side:'پیش‌غذا' };

let activeCategory = 'all';
let currentProduct = null;
let modalQty = 1;
let toastTimer;
let cart = loadCart();
let wallet = loadWallet();
let combo = {};
let addresses = loadAddresses();
let selectedAddressIcon = '🏠';
let editingAddressIndex = -1;

function escapeHtml(s){
  return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

/* ---------- Storage ---------- */
function loadCart(){ try { return JSON.parse(localStorage.getItem('sugar_demo_cart') || '{}'); } catch { return {}; } }
function saveCart(){ try { localStorage.setItem('sugar_demo_cart', JSON.stringify(cart)); } catch {} updateCartBadges(); }
function loadWallet(){
  try{
    const p = JSON.parse(localStorage.getItem(WALLET_KEY) || 'null');
    if(p && typeof p === 'object'){
      return { balance: Number(p.balance) || 0, history: Array.isArray(p.history) ? p.history : [] };
    }
  }catch{}
  return { balance: 0, history: [] };
}
function saveWallet(){ try { localStorage.setItem(WALLET_KEY, JSON.stringify(wallet)); } catch {} }
function loadAddresses(){
  try{ const a = JSON.parse(localStorage.getItem('sugar_addresses') || '[]'); return Array.isArray(a) ? a : []; }
  catch{ return []; }
}
function saveAddresses(){ try { localStorage.setItem('sugar_addresses', JSON.stringify(addresses)); } catch {} }

/* ---------- Money math ---------- */
function cartEntries(){ return Object.entries(cart).map(([id,qty]) => ({ product: PRODUCTS.find(p => p.id === id), qty: Number(qty) })).filter(x => x.product && x.qty > 0); }
function cartCount(){ return cartEntries().reduce((s, x) => s + x.qty, 0); }
function cartSubtotal(){ return cartEntries().reduce((s, x) => s + x.product.price * x.qty, 0); }
function cartDiscountRate(){
  const q = cartCount();
  for(const t of DISCOUNT_TIERS) if(q >= t.min) return t.rate;
  return 0;
}
function cartDiscountAmount(){ return Math.round(cartSubtotal() * cartDiscountRate()); }
function cartGrandTotal(){ return cartSubtotal() - cartDiscountAmount(); }
function itemCashback(product, qty=1){ return Math.round(product.price * qty * (product.cashback ?? CASHBACK_DEFAULT)); }
function cartCashback(){
  const sub = cartSubtotal();
  if(!sub) return 0;
  const factor = cartGrandTotal() / sub;
  return Math.round(cartEntries().reduce((s, x) => s + itemCashback(x.product, x.qty), 0) * factor);
}
function cashbackPercent(product){ return money(Math.round((product.cashback ?? CASHBACK_DEFAULT) * 100)); }

/* ---------- Cart badges ---------- */
function updateCartBadges(){
  const count = cartCount(), total = cartGrandTotal();
  ['#headerCartCount','#navCartCount','#dockCount'].forEach(sel => { const el = $(sel); if(el) el.textContent = money(count); });
  const dock = $('#cartDock');
  if(dock){
    const activeHome = $('#view-home').classList.contains('active');
    const activeMenu = $('#view-menu').classList.contains('active');
    dock.hidden = !(count > 0 && (activeHome || activeMenu));
  }
  const dockTotal = $('#dockTotal'); if(dockTotal) dockTotal.textContent = money(total);
}

/* ---------- Wallet UI ---------- */
function updateWalletUI(){
  const balance = Number(wallet.balance) || 0;
  const amount = $('#walletBalance');
  if(amount) amount.innerHTML = `${money(balance)} <small>تومان</small>`;
  const bar = $('#walletBar');
  if(bar) bar.style.width = `${Math.min(100, (balance / REWARD_GOAL) * 100)}%`;
  const hint = $('#walletHint');
  if(hint){
    hint.textContent = balance >= REWARD_GOAL
      ? 'جایزه فعال شد! در خرید بعدی قابل استفاده است.'
      : `تا جایزه بعدی ${money(Math.max(0, REWARD_GOAL - balance))} تومان مانده`;
  }
  const demoWallet = $('#demoWalletBalance');
  if(demoWallet) demoWallet.textContent = money(balance);
}

/* ---------- Toast ---------- */
function showToast(message){
  const toast = $('#toast'); if(!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2100);
}

/* ---------- Dock indicator ---------- */
function syncDockPill(){
  const nav = $('.bottom-nav');
  const pill = $('#dockPill');
  if(!nav || !pill) return;
  const active = $('.nav-item.active', nav);
  if(!active){ pill.style.opacity = '0'; return; }
  pill.style.opacity = '1';
  pill.style.width = `${active.offsetWidth - 6}px`;
  pill.style.transform = `translateX(${active.offsetLeft + 3}px)`;
}

/* ---------- Navigate ---------- */
function navigate(view){
  const valid = ['home','menu','combo','cart','profile','about','confirmation'];
  if(!valid.includes(view)) view = 'home';

  $$('.view').forEach(s => s.classList.toggle('active', s.dataset.view === view));
  $$('.nav-item').forEach(b => {
    const target = b.dataset.go;
    b.classList.toggle('active', target === view || (view === 'confirmation' && target === 'cart'));
  });
  $('#backButton').hidden = ['home','menu','about'].includes(view);

  const dock = $('#cartDock');
  if(dock) dock.hidden = !(cartCount() > 0 && ['home','menu'].includes(view));

  if(view === 'cart') renderCart();
  if(view === 'combo') renderCombo();
  if(view === 'profile'){ renderAddresses(); loadProfileName(); }

  window.scrollTo({ top: 0, behavior: 'smooth' });
  history.replaceState(null, '', `#${view}`);
  updateCartBadges();
  updateWalletUI();
  requestAnimationFrame(syncDockPill);
}

/* ---------- Product cards ---------- */
function productCard(product, featured=false){
  const wrapper = document.createElement('article');
  wrapper.className = featured ? 'featured-card' : 'product-card';
  if(featured){
    wrapper.innerHTML = `
      <div class="featured-photo"><img src="${product.image}" alt="${product.name}" loading="lazy"></div>
      <div class="featured-body">
        <b>${product.name}</b>
        <small class="featured-cashback">${cashbackPercent(product)}٪ کش‌بک</small>
        <div class="featured-bottom">
          <span class="price">${money(product.price)} <small>تومان</small></span>
          <button class="tiny-add" data-add="${product.id}" aria-label="افزودن ${product.name}">+</button>
        </div>
      </div>`;
    return wrapper;
  }
  wrapper.innerHTML = `
    <div class="product-image">
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <span class="product-tag">${product.tag}</span>
      <span class="cashback-chip">${cashbackPercent(product)}٪ کش‌بک</span>
    </div>
    <div class="product-info">
      <h3>${product.name}</h3>
      <p>${product.desc}</p>
      <div class="product-action">
        <span class="product-price">${money(product.price)}<small>تومان</small></span>
        <button class="add-btn" data-details="${product.id}">انتخاب +</button>
      </div>
    </div>`;
  return wrapper;
}

function renderFeatured(){
  const host = $('#featuredProducts'); if(!host) return;
  host.innerHTML = '';
  ['sugar','classic','zinger-cheese','jalapeno'].forEach(id => {
    const p = PRODUCTS.find(x => x.id === id);
    if(p) host.append(productCard(p, true));
  });
}

function renderMenu(){
  const query = ($('#searchInput').value || '').trim().toLocaleLowerCase('fa');
  const filtered = PRODUCTS.filter(p =>
    (activeCategory === 'all' || p.category === activeCategory) &&
    (!query || `${p.name} ${p.desc} ${p.tag}`.toLocaleLowerCase('fa').includes(query))
  );
  $('#resultsTitle').textContent = query ? 'نتایج جست‌وجو' : CATEGORY_NAMES[activeCategory];
  $('#resultsCount').textContent = `${money(filtered.length)} مورد`;

  const grid = $('#productGrid');
  grid.innerHTML = '';
  if(!filtered.length){
    grid.innerHTML = '<div class="empty-results">محصولی با این مشخصات پیدا نشد.</div>';
    return;
  }
  filtered.forEach(p => grid.append(productCard(p)));
}

/* ---------- Add to cart ---------- */
function addToCart(id, qty=1, silent=false){
  const product = PRODUCTS.find(p => p.id === id); if(!product) return;
  cart[id] = (Number(cart[id]) || 0) + qty;
  saveCart();
  if(!silent) showToast(`${product.name} به سبد اضافه شد · ${money(itemCashback(product, qty))} تومان کش‌بک`);
}

/* ---------- Product modal ---------- */
function updateModalCashback(){
  const el = $('#modalCashback'); if(!el || !currentProduct) return;
  el.textContent = `${cashbackPercent(currentProduct)}٪ کش‌بک · ${money(itemCashback(currentProduct, modalQty))} تومان به کیف پول`;
}
function openProduct(id){
  currentProduct = PRODUCTS.find(p => p.id === id); if(!currentProduct) return;
  modalQty = 1;
  $('#modalProductImage').src = currentProduct.image;
  $('#modalProductImage').alt = currentProduct.name;
  $('#modalProductTitle').textContent = currentProduct.name;
  $('#modalProductDescription').textContent = currentProduct.desc;
  $('#modalProductPrice').textContent = `${money(currentProduct.price)} · تومان`;
  $('#modalQuantity').textContent = money(modalQty);
  updateModalCashback();
  $('#productModal').hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeProduct(){
  $('#productModal').hidden = true;
  document.body.style.overflow = '';
  currentProduct = null;
}

/* ---------- Cart render ---------- */
function renderCart(){
  const host = $('#cartContent');
  const entries = cartEntries();
  host.innerHTML = '';

  if(!entries.length){
    host.innerHTML = `
      <div class="cart-empty">
        <div class="empty-bag">🛍️</div>
        <h2>سبدت هنوز خالیه</h2>
        <p>از منوی سوگر چند انتخاب خوش‌مزه به سبد اضافه کن. با هر خرید کش‌بک می‌گیری و از ۴ قلم به بعد تخفیف کمبو فعال می‌شه.</p>
        <button class="primary-btn" data-go="menu">رفتن به منو ←</button>
      </div>`;
    return;
  }

  const list = document.createElement('div');
  list.className = 'cart-list';
  entries.forEach(({product, qty}) => {
    const row = document.createElement('div');
    row.className = 'cart-row';
    row.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="cart-row-main">
        <b>${product.name}</b>
        <small>${money(product.price * qty)} · تومان · ${money(itemCashback(product, qty))} کش‌بک</small>
      </div>
      <div class="cart-row-controls">
        <button data-qty="-" data-id="${product.id}" aria-label="کم کردن">−</button>
        <span>${money(qty)}</span>
        <button data-qty="+" data-id="${product.id}" aria-label="زیاد کردن">+</button>
      </div>`;
    list.append(row);
  });
  host.append(list);

  const discount = cartDiscountAmount();
  const earned = cartCashback();
  const subtotal = cartSubtotal();
  const rate = cartDiscountRate();
  const nextTier = (() => {
    const c = cartCount();
    for(const t of DISCOUNT_TIERS){
      if(c < t.min) return { qty: t.min, label: t.label };
    }
    return null;
  })();

  const summary = document.createElement('div');
  summary.className = 'cart-summary';
  summary.innerHTML = `
    <div class="summary-line"><span>تعداد اقلام</span><b>${money(cartCount())}</b></div>
    <div class="summary-line"><span>مبلغ بدون تخفیف</span><b>${money(subtotal)}</b></div>
    <div class="summary-line discount"><span>تخفیف کمبو${rate ? ` (${money(rate * 100)}٪)` : ''}</span><b>${money(discount)}</b></div>
    <div class="summary-line total"><span>قابل پرداخت</span><b>${money(cartGrandTotal())}</b></div>
    ${nextTier ? `<div class="combo-tier-preview">با افزودن ${money(nextTier.qty - cartCount())} قلم دیگه، <b>${nextTier.label}</b> فعال می‌شه.</div>` : `<div class="combo-tier-preview">🎉 حداکثر تخفیف کمبو فعاله!</div>`}

    <div class="cashback-box">
      <div class="cashback-box-head">
        <span class="cashback-box-icon">💎</span>
        <div>
          <b>کش‌بک این خرید</b>
          <small>بعد از ثبت سفارش به کیف پول اضافه می‌شود</small>
        </div>
        <strong>${money(earned)}<small>تومان</small></strong>
      </div>
      <div class="cashback-box-foot">موجودی فعلی کیف پول: <b>${money(wallet.balance)}</b> تومان</div>
    </div>

    <div class="demo-alert">هیچ پرداختی انجام نمی‌شود و این فرم سفارشی را برای رستوران ارسال نمی‌کند.</div>
    <button id="showDemoCheckout" class="primary-btn checkout-btn">ادامه · ثبت نمایشی</button>
    <div id="checkoutArea"></div>`;
  host.append(summary);

  $('#showDemoCheckout').addEventListener('click', showCheckout);
}

/* ---------- Checkout ---------- */
function showCheckout(){
  const area = $('#checkoutArea');
  area.innerHTML = `
    <form class="checkout-form" id="demoCheckoutForm">
      <div class="form-row">
        <label>نام و نام خانوادگی<input name="name" required maxlength="60" placeholder="نام شما"></label>
        <label>شماره تماس<input name="phone" required inputmode="tel" maxlength="15" placeholder="۰۹۱۲..." pattern="[0-9۰-۹+\\- ]{8,15}"></label>
      </div>
      <label>نوع دریافت
        <select name="delivery">
          <option value="pickup">دریافت حضوری 🏠</option>
          <option value="courier">ارسال با پیک 🛵 (نمایشی)</option>
          <option value="drone">ارسال با پهپاد 🚚 (نمایشی)</option>
        </select>
      </label>
      <label>توضیحات<textarea name="note" maxlength="250" placeholder="توضیح سفارش (اختیاری)"></textarea></label>
      <div class="demo-alert">هیچ پرداختی انجام نمی‌شود و این فرم سفارشی را برای رستوران ارسال نمی‌کند.</div>
      <div class="form-actions">
        <button class="primary-btn" type="submit" style="flex:1">ثبت سفارش آزمایشی</button>
        <button class="outline-btn" type="button" id="cancelCheckout">انصراف</button>
      </div>
    </form>`;

  $('#cancelCheckout').addEventListener('click', () => { area.innerHTML = ''; });

  $('#demoCheckoutForm').addEventListener('submit', event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const earned = cartCashback();
    const order = {
      id: `SUGAR-${Date.now().toString().slice(-6)}`,
      name: data.name, phone: data.phone, delivery: data.delivery, note: data.note,
      items: cartEntries().map(({product, qty}) => ({ id: product.id, name: product.name, qty, price: product.price, cashback: itemCashback(product, qty) })),
      subtotal: cartSubtotal(),
      discount: cartDiscountAmount(),
      total: cartGrandTotal(),
      cashback: earned,
      createdAt: new Date().toISOString()
    };
    try { localStorage.setItem('sugar_last_demo_order', JSON.stringify(order)); } catch {}

    wallet.balance = Number(wallet.balance || 0) + earned;
    wallet.history = [{ orderId: order.id, amount: earned, at: order.createdAt }, ...wallet.history].slice(0, 30);
    saveWallet();

    const cbEl = $('#demoCashback'); if(cbEl) cbEl.textContent = `${money(earned)} تومان`;
    const demW = $('#demoWalletBalance'); if(demW) demW.textContent = money(wallet.balance);
    $('#demoOrderNumber').textContent = order.id;

    cart = {}; saveCart();
    navigate('confirmation');
  });

  area.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ---------- Combo page ---------- */
function comboQty(){
  return Object.values(combo).reduce((s, q) => s + Number(q || 0), 0);
}
function comboSubtotal(){
  return Object.entries(combo).reduce((s, [id, q]) => {
    const p = PRODUCTS.find(x => x.id === id);
    return p ? s + p.price * Number(q || 0) : s;
  }, 0);
}
function comboRate(){
  const q = comboQty();
  for(const t of DISCOUNT_TIERS) if(q >= t.min) return t.rate;
  return 0;
}

function renderCombo(){
  const list = $('#comboList');
  if(!list) return;
  list.innerHTML = '';
  PRODUCTS.forEach(p => {
    const qty = Number(combo[p.id] || 0);
    const row = document.createElement('div');
    row.className = 'combo-row';
    row.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div class="combo-info">
        <b>${p.name}</b>
        <small>${money(p.price)} تومان</small>
      </div>
      <div class="combo-controls">
        <button data-cqty="-" data-id="${p.id}" aria-label="کم کردن">−</button>
        <span>${money(qty)}</span>
        <button data-cqty="+" data-id="${p.id}" aria-label="زیاد کردن">+</button>
      </div>`;
    list.append(row);
  });
  updateComboSummary();
}

function updateComboSummary(){
  const q = comboQty();
  const base = comboSubtotal();
  const rate = comboRate();
  const discount = Math.round(base * rate);
  const total = base - discount;

  const qEl = $('#comboQty'); if(qEl) qEl.textContent = money(q);
  const bEl = $('#comboBase'); if(bEl) bEl.textContent = money(base);
  const dEl = $('#comboDiscount'); if(dEl) dEl.textContent = money(discount);
  const tEl = $('#comboTotal'); if(tEl) tEl.textContent = money(total);
  const addBtn = $('#comboAddBtn');
  if(addBtn) addBtn.disabled = q === 0;

  $$('.tier-step').forEach(step => {
    const min = Number(step.dataset.min);
    step.classList.toggle('active', q >= min);
  });
}

function comboAdjust(id, delta){
  combo[id] = Math.max(0, Number(combo[id] || 0) + delta);
  if(combo[id] === 0) delete combo[id];
  renderCombo();
}

/* ---------- Profile / Registration ---------- */
function loadProfileName(){
  const el = $('#profileName'); if(!el) return;
  const saved = localStorage.getItem('sugar_profile_name') || '';
  if(saved) el.value = saved;
  if(!el.dataset.bound){
    el.dataset.bound = '1';
    el.addEventListener('input', () => {
      try { localStorage.setItem('sugar_profile_name', el.value.trim()); } catch {}
    });
  }
}

function showSmsNotice(){
  const el = $('#smsNotice'); if(!el) return;
  el.hidden = false;
  el.textContent = 'در حال حاضر اتصال به سامانه پیام رسان قطع می باشد، بعدا مجدداً تلاش کنید';
  el.style.animation = 'none';
  void el.offsetWidth;
  el.style.animation = '';
}

function renderAddresses(){
  const host = $('#addressList'); if(!host) return;
  host.innerHTML = '';
  if(!addresses.length){
    host.innerHTML = '<div class="address-empty"><span>📭</span><p>هنوز آدرسی ثبت نکردی</p></div>';
    return;
  }
  addresses.forEach((a, i) => {
    const el = document.createElement('div');
    el.className = 'address-item';
    el.innerHTML = `
      <span class="address-icon">${escapeHtml(a.icon || '📍')}</span>
      <div class="address-info">
        <b>${escapeHtml(a.title || 'آدرس')}</b>
        <small>${escapeHtml(a.text || '')}</small>
      </div>
      <button class="address-delete" data-idx="${i}" aria-label="حذف آدرس">×</button>`;
    host.append(el);
  });
}

/* ---------- Events ---------- */
document.addEventListener('click', event => {
  const goButton = event.target.closest('[data-go]');
  if(goButton) navigate(goButton.dataset.go);
});

$('.brand').addEventListener('click', event => { event.preventDefault(); navigate('home'); });
$('#backButton').addEventListener('click', () => navigate('menu'));

/* Combo banner keyboard */
document.addEventListener('keydown', e => {
  const b = document.activeElement;
  if(b && b.classList && b.classList.contains('combo-banner') && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault(); navigate('combo');
  }
  if(e.key === 'Escape') closeProduct();
});

$('#categoryTabs').addEventListener('click', event => {
  const tab = event.target.closest('[data-category]');
  if(!tab) return;
  activeCategory = tab.dataset.category;
  $$('.category-tab').forEach(x => x.classList.toggle('active', x === tab));
  renderMenu();
});

$('#searchInput').addEventListener('input', () => { $('#clearSearch').hidden = !$('#searchInput').value; renderMenu(); });
$('#clearSearch').addEventListener('click', () => { $('#searchInput').value = ''; $('#clearSearch').hidden = true; renderMenu(); });

$('#productGrid').addEventListener('click', event => {
  const btn = event.target.closest('[data-details]');
  if(btn) openProduct(btn.dataset.details);
});
$('#featuredProducts').addEventListener('click', event => {
  const btn = event.target.closest('[data-add]');
  if(btn) addToCart(btn.dataset.add);
});

$('#modalMinus').addEventListener('click', () => { modalQty = Math.max(1, modalQty - 1); $('#modalQuantity').textContent = money(modalQty); updateModalCashback(); });
$('#modalPlus').addEventListener('click',  () => { modalQty = Math.min(20, modalQty + 1); $('#modalQuantity').textContent = money(modalQty); updateModalCashback(); });
$('#modalAddButton').addEventListener('click', () => { if(currentProduct) addToCart(currentProduct.id, modalQty); closeProduct(); });
$$('[data-close-modal]').forEach(b => b.addEventListener('click', closeProduct));
$('#productModal').addEventListener('click', event => { if(event.target === $('#productModal')) closeProduct(); });

$('#cartContent').addEventListener('click', event => {
  const btn = event.target.closest('[data-qty]'); if(!btn) return;
  const id = btn.dataset.id;
  const next = (Number(cart[id]) || 0) + (btn.dataset.qty === '+' ? 1 : -1);
  if(next <= 0) delete cart[id]; else cart[id] = next;
  saveCart(); renderCart();
});

/* Combo list interactions */
$('#comboList').addEventListener('click', event => {
  const btn = event.target.closest('[data-cqty]'); if(!btn) return;
  comboAdjust(btn.dataset.id, btn.dataset.cqty === '+' ? 1 : -1);
});

$('#comboAddBtn').addEventListener('click', () => {
  const q = comboQty(); if(!q) return;
  Object.entries(combo).forEach(([id, qty]) => addToCart(id, Number(qty), true));
  combo = {};
  renderCombo();
  showToast(`کمبو با ${money(q)} قلم به سبد اضافه شد`);
  navigate('cart');
});

$('#comboClearBtn').addEventListener('click', () => {
  combo = {};
  renderCombo();
  showToast('انتخاب‌های کمبو پاک شد');
});

/* Profile interactions */
$('#sendCodeBtn').addEventListener('click', () => {
  const phone = ($('#phoneInput').value || '').trim();
  if(phone.length < 8){ showToast('شماره تماس را وارد کنید'); return; }
  showSmsNotice();
});
$('#verifyCodeBtn').addEventListener('click', () => {
  const code = ($('#codeInput').value || '').trim();
  if(!code){ showToast('کد تأیید را وارد کنید'); return; }
  showSmsNotice();
});

$('#addAddressBtn').addEventListener('click', () => {
  editingAddressIndex = -1;
  const form = $('#addressForm');
  form.hidden = false;
  $('#addressTitle').value = '';
  $('#addressText').value = '';
  selectedAddressIcon = '🏠';
  $$('#addressIconPicker button').forEach(b => b.classList.toggle('active', b.dataset.icon === selectedAddressIcon));
  form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

$('#addressIconPicker').addEventListener('click', event => {
  const btn = event.target.closest('[data-icon]'); if(!btn) return;
  selectedAddressIcon = btn.dataset.icon;
  $$('#addressIconPicker button').forEach(b => b.classList.toggle('active', b === btn));
});

$('#cancelAddressBtn').addEventListener('click', () => {
  $('#addressForm').hidden = true;
  editingAddressIndex = -1;
});

$('#saveAddressBtn').addEventListener('click', () => {
  const title = ($('#addressTitle').value || '').trim();
  const text  = ($('#addressText').value || '').trim();
  if(!title || !text){ showToast('عنوان و آدرس کامل را پر کنید'); return; }
  const entry = { title, text, icon: selectedAddressIcon };
  if(editingAddressIndex >= 0) addresses[editingAddressIndex] = entry;
  else addresses.push(entry);
  saveAddresses();
  $('#addressForm').hidden = true;
  editingAddressIndex = -1;
  renderAddresses();
  showToast('آدرس ذخیره شد');
});

$('#addressList').addEventListener('click', event => {
  const del = event.target.closest('.address-delete'); if(!del) return;
  const idx = Number(del.dataset.idx);
  if(Number.isNaN(idx)) return;
  addresses.splice(idx, 1);
  saveAddresses();
  renderAddresses();
});

window.addEventListener('resize', () => requestAnimationFrame(syncDockPill));
window.addEventListener('load',   () => requestAnimationFrame(syncDockPill));

/* ---------- Bale bridge ---------- */
function initBale(){
  const webApp = window.Bale && window.Bale.WebApp;
  if(!webApp) return;
  try{
    if(typeof webApp.setHeaderColor === 'function') webApp.setHeaderColor('#1b1817');
    if(typeof webApp.ready === 'function') webApp.ready();
    if(typeof webApp.expand === 'function') webApp.expand();
    document.documentElement.classList.add('in-bale');
  }catch(error){ console.info('Bale Mini App bridge was not available:', error); }
}

/* ---------- Boot ---------- */
renderFeatured();
renderMenu();
renderCombo();
renderAddresses();
updateCartBadges();
updateWalletUI();

const initialView = location.hash.replace('#', '');
navigate(['home','menu','combo','cart','profile','about'].includes(initialView) ? initialView : 'home');

initBale();
requestAnimationFrame(syncDockPill);