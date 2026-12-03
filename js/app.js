/* Laiyal storefront core: i18n, data layer, cart, layout, cookie consent, pixel, chat widget */
(function () {
  const C = window.TZ_CONFIG || {};
  const LY = (window.LY = {});
  const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const SS = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  LY.esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  LY.qs = (k) => new URLSearchParams(location.search).get(k);
  LY.$ = (s, r) => (r || document).querySelector(s);
  LY.$$ = (s, r) => [...(r || document).querySelectorAll(s)];
  LY.db = window.supabase && C.SUPABASE_URL && C.SUPABASE_ANON_KEY ? window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY) : null;
  LY.demo = !LY.db;

  /* ---------- i18n ---------- */
  const D = {
    ar: { home: 'الرئيسية', shop: 'المتجر', about: 'من نحن', contact: 'تواصل معنا', faq: 'الأسئلة الشائعة', privacy: 'سياسة الخصوصية', terms: 'الشروط والأحكام', shipping: 'سياسة الشحن', search: 'ابحث عن منتج', account: 'حسابي', wishlist: 'المفضلة', cart: 'السلة', all: 'كل المنتجات', sort: 'ترتيب', newest: 'الأحدث', priceAsc: 'السعر: الأقل', priceDesc: 'السعر: الأعلى', best: 'الأكثر مبيعاً', cats: 'التصنيفات', latest: 'أحدث المنتجات', bestSellers: 'الأكثر مبيعاً', featured: 'منتجات مميزة', offers: 'العروض والخصومات', viewAll: 'عرض الكل', addCart: 'أضف للسلة', buyNow: 'اشتري الآن', color: 'اللون', size: 'المقاس', qty: 'الكمية', inStock: 'متوفر', outStock: 'نفد المخزون', onlyLeft: 'متبقي {n} فقط', pickOpts: 'اختار اللون والمقاس', added: 'تمت الإضافة للسلة', empty: 'السلة فاضية', subtotal: 'إجمالي المنتجات', discount: 'الخصم', shippingFee: 'الشحن', total: 'الإجمالي', coupon: 'كود الخصم', apply: 'تطبيق', checkout: 'إتمام الطلب', name: 'الاسم', phone: 'رقم الموبايل', phone2: 'رقم موبايل تاني (اختياري)', gov: 'المحافظة', city: 'المدينة / المنطقة', address: 'العنوان بالتفصيل', notes: 'ملاحظات للتوصيل (اختياري)', payment: 'طريقة الدفع', cod: 'الدفع عند الاستلام', placeOrder: 'تأكيد الطلب', orderDone: 'تم استلام طلبك بنجاح', orderNo: 'رقم الطلب', willContact: 'هنتواصل معاك لتأكيد الطلب.', related: 'منتجات مشابهة', reviews: 'التقييمات', noReviews: 'لا توجد تقييمات بعد', writeReview: 'اكتب تقييمك', reviewNote: 'التقييم يظهر بعد موافقة الإدارة', send: 'إرسال', login: 'تسجيل الدخول', signup: 'إنشاء حساب', logout: 'خروج', email: 'البريد الإلكتروني', password: 'كلمة المرور', myOrders: 'طلباتي', addresses: 'عناويني', profile: 'بياناتي', save: 'حفظ', delete: 'حذف', status_pending: 'في انتظار التأكيد', status_confirmed: 'تم التأكيد', status_processing: 'قيد التجهيز', status_shipped: 'تم الشحن', status_delivered: 'تم التسليم', status_cancelled: 'ملغي', status_returned: 'مرتجع', track: 'تتبع طلب', trackHint: 'ادخل رقم الطلب ورقم الموبايل', notFound: 'مفيش طلب بالبيانات دي', demo: 'وضع تجريبي: المتجر مش متوصل بقاعدة البيانات لسه. البيانات المعروضة أمثلة فقط.', needLogin: 'سجل دخول الأول', noProducts: 'مفيش منتجات', cookieTxt: 'بنستخدم ملفات تعريف الارتباط لتحسين التجربة وقياس الإعلانات. تقدر ترفض الاختياري.', accept: 'موافق', reject: 'رفض الاختياري', followUs: 'تابعنا', contactNote: 'تقدري تتواصلي معانا في أي وقت:', chatTitle: 'مساعد Laiyal', chatHi: 'أهلاً! اسألني عن المنتجات أو الطلبات.', chatPh: 'اكتب رسالتك...', chatOff: 'الشات مش متاح قبل ربط المتجر بقاعدة البيانات.', rights: 'جميع الحقوق محفوظة', loading: 'جاري التحميل...', err: 'حصل خطأ، حاول تاني', soon: 'قريباً', addFav: 'أضف للمفضلة', cur: 'ج.م', pcs: 'قطعة', free: 'مجاني', shipUnavail: 'الشحن لهذه المحافظة غير متاح حالياً', fromPrice: 'يبدأ من', share: 'مشاركة', msgSent: 'تم الإرسال', ordersEmpty: 'مفيش طلبات لسه', fav_empty: 'المفضلة فاضية', features: 'المميزات', choose: 'اختار', cities: 'المدينة', tapTrack: 'تتبع', chatNew: 'محادثة جديدة', chatHist: 'محادثاتي الأخيرة', chatNoHist: 'مفيش محادثات في آخر 48 ساعة', chatExpired: 'المحادثة السابقة اختفت (المحادثة بتفضل متاحة 48 ساعة بس). دي محادثة جديدة.' },
    en: { home: 'Home', shop: 'Shop', about: 'About', contact: 'Contact', faq: 'FAQ', privacy: 'Privacy Policy', terms: 'Terms & Conditions', shipping: 'Shipping Policy', search: 'Search products', account: 'Account', wishlist: 'Wishlist', cart: 'Cart', all: 'All products', sort: 'Sort', newest: 'Newest', priceAsc: 'Price: low to high', priceDesc: 'Price: high to low', best: 'Best sellers', cats: 'Categories', latest: 'New arrivals', bestSellers: 'Best sellers', featured: 'Featured', offers: 'Offers & deals', viewAll: 'View all', addCart: 'Add to cart', buyNow: 'Buy now', color: 'Color', size: 'Size', qty: 'Quantity', inStock: 'In stock', outStock: 'Out of stock', onlyLeft: 'Only {n} left', pickOpts: 'Choose color and size', added: 'Added to cart', empty: 'Your cart is empty', subtotal: 'Subtotal', discount: 'Discount', shippingFee: 'Shipping', total: 'Total', coupon: 'Coupon code', apply: 'Apply', checkout: 'Checkout', name: 'Full name', phone: 'Mobile number', phone2: 'Second mobile number (optional)', gov: 'Governorate', city: 'City / area', address: 'Detailed address', notes: 'Delivery notes (optional)', payment: 'Payment method', cod: 'Cash on delivery', placeOrder: 'Place order', orderDone: 'Your order was received', orderNo: 'Order number', willContact: 'We will contact you to confirm your order.', related: 'You may also like', reviews: 'Reviews', noReviews: 'No reviews yet', writeReview: 'Write a review', reviewNote: 'Reviews appear after admin approval', send: 'Send', login: 'Log in', signup: 'Sign up', logout: 'Log out', email: 'Email', password: 'Password', myOrders: 'My orders', addresses: 'My addresses', profile: 'Profile', save: 'Save', delete: 'Delete', status_pending: 'Pending', status_confirmed: 'Confirmed', status_processing: 'Processing', status_shipped: 'Shipped', status_delivered: 'Delivered', status_cancelled: 'Cancelled', status_returned: 'Returned', track: 'Track an order', trackHint: 'Enter order number and mobile', notFound: 'No order matches these details', demo: 'Demo mode: the store is not connected to a database yet. Data shown is sample only.', needLogin: 'Please log in first', noProducts: 'No products', cookieTxt: 'We use cookies to improve your experience and measure ads. You can reject the optional ones.', accept: 'Accept', reject: 'Reject optional', followUs: 'Follow us', contactNote: 'You can reach us anytime on:', chatTitle: 'Laiyal assistant', chatHi: 'Hi! Ask me about products or orders.', chatPh: 'Type your message...', chatOff: 'Chat is unavailable until the store is connected to its database.', rights: 'All rights reserved', loading: 'Loading...', err: 'Something went wrong, try again', soon: 'Soon', addFav: 'Add to wishlist', cur: 'EGP', pcs: 'pcs', free: 'Free', shipUnavail: 'Shipping to this governorate is not available right now', fromPrice: 'From', share: 'Share', msgSent: 'Sent', ordersEmpty: 'No orders yet', fav_empty: 'Wishlist is empty', features: 'Features', choose: 'Choose', cities: 'City', tapTrack: 'Track', chatNew: 'New chat', chatHist: 'Recent chats', chatNoHist: 'No chats from the last 48 hours', chatExpired: 'Your previous chat disappeared (chats stay available for 48 hours only). This is a new chat.' }
  };
  LY.lang = LS('ly_lang', 'ar');
  LY.texts = {};
  LY.t = (k, v) => { let s = (LY.texts[k] && LY.texts[k][LY.lang]) || (D[LY.lang] && D[LY.lang][k]) || D.en[k] || k; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s; };
  LY.L = (o, f) => (o ? (LY.lang === 'ar' ? o[f + '_ar'] || o[f + '_en'] : o[f + '_en'] || o[f + '_ar']) : '');
  LY.money = (n) => Number(n || 0).toLocaleString(LY.lang === 'ar' ? 'ar-EG' : 'en-US', { maximumFractionDigits: 2 }) + ' ' + LY.t('cur');
  const langHooks = [];
  LY.onLang = (fn) => langHooks.push(fn);
  LY.setLang = (l) => { LY.lang = l; SS('ly_lang', l); applyDir(); LY.layout(); langHooks.forEach((f) => f()); };
  function applyDir() { document.documentElement.lang = LY.lang; document.documentElement.dir = LY.lang === 'ar' ? 'rtl' : 'ltr'; LY.$$('[data-i18n]').forEach((e) => (e.textContent = LY.t(e.dataset.i18n))); LY.$$('[data-i18n-ph]').forEach((e) => (e.placeholder = LY.t(e.dataset.i18nPh))); }
  LY.applyDir = applyDir;

  /* ---------- demo data (only used while Supabase is not configured; read-only) ---------- */
  const svg = (t, c) => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='600' height='750'><rect width='600' height='750' fill='${c}'/><text x='50%' y='50%' fill='#fff' font-size='44' font-family='sans-serif' text-anchor='middle'>${t}</text></svg>`);
  const DEMO = {
    categories: [
      { id: 'c1', parent_id: null, slug: 'dresses', name_ar: 'فساتين', name_en: 'Dresses' }, { id: 'c2', parent_id: null, slug: 'abayas', name_ar: 'عبايات', name_en: 'Abayas' }, { id: 'c3', parent_id: null, slug: 'blouses', name_ar: 'بلوزات', name_en: 'Blouses' },
      { id: 'c4', parent_id: null, slug: 'hijab', name_ar: 'طرح وحجاب', name_en: 'Hijabs' }, { id: 'c5', parent_id: null, slug: 'sets', name_ar: 'أطقم', name_en: 'Sets' }
    ],
    products: [1, 2, 3, 4, 5, 6].map((i) => ({ id: 'p' + i, slug: 'demo-' + i, sku: 'DEMO-' + i, name_ar: 'منتج تجريبي ' + i, name_en: 'Demo product ' + i, desc_ar: 'وصف تجريبي', desc_en: 'Sample description', features_ar: 'قطن 100%\nمريح', features_en: '100% cotton\nComfortable', category_id: 'c' + (i % 5 + 1), price: 300 + i * 50, old_price: i % 3 === 0 ? 600 : null, status: 'active', badges: i === 1 ? ['new'] : i === 3 ? ['sale'] : [], featured: i < 3, sold_count: 10 - i, created_at: new Date(Date.now() - i * 864e5).toISOString(), product_images: [{ url: svg('Laiyal ' + i, i % 2 ? '#6f1328' : '#d9958f'), is_main: true, sort: 0 }], product_variants: [{ id: 'v' + i + 'a', color: 'Black', size: 'M' }, { id: 'v' + i + 'b', color: 'Black', size: 'L' }], categories: null }))
  };
  const DEMO_SET = { store: { name_ar: 'ليال', name_en: 'Laiyal', tagline_ar: 'أزياء لكل نسخة منك', tagline_en: 'Fashion for every you', email: '', whatsapp: '201132564430', facebook: '', instagram: 'https://www.instagram.com/laiyal_fashion' }, home: { hero: { title_ar: 'أزياء لكل نسخة منك', title_en: 'Fashion for every you', sub_ar: 'أزياء حريمي مصرية بتصميمات أنيقة', sub_en: 'Egyptian women\'s fashion, made for every you', btn_ar: 'تسوق الآن', btn_en: 'Shop now', link: 'shop.html', image: '' }, sections: ['categories', 'new', 'best', 'featured', 'sale', 'about', 'social'].map((id) => ({ id, on: true })), about_ar: 'Laiyal براند أزياء حريمي مصري.', about_en: 'Laiyal is an Egyptian women\'s fashion brand.' }, meta: {}, automation: {}, whatsapp: {} };

  /* ---------- data layer ---------- */
  let _set, _cats;
  LY.settings = async () => {
    if (_set) return _set;
    if (LY.demo) return (_set = DEMO_SET);
    const { data } = await LY.db.from('settings').select('key,value');
    _set = Object.assign({}, DEMO_SET); (data || []).forEach((r) => (_set[r.key] = r.value)); LY.settingsCache = _set; return _set;
  };
  LY.categories = async () => {
    if (_cats) return _cats;
    if (LY.demo) return (_cats = DEMO.categories);
    const { data } = await LY.db.from('categories').select('*').eq('active', true).order('sort'); return (_cats = data || []);
  };
  const SEL = '*, product_images(url,is_main,sort,color), product_variants(id,color,size,color_hex,price,old_price)';
  LY.products = async (o = {}) => {
    let rows;
    if (LY.demo) rows = DEMO.products.slice();
    else {
      let q = LY.db.from('products').select(SEL).in('status', ['active', 'out_of_stock']);
      if (o.slug) q = q.eq('slug', o.slug);
      if (o.limit) q = q.limit(o.limit);
      const { data, error } = await q; if (error) throw error; rows = data || [];
    }
    if (o.slug) rows = rows.filter((p) => p.slug === o.slug);
    if (o.cats) rows = rows.filter((p) => o.cats.includes(p.category_id));
    if (o.q) { const s = o.q.toLowerCase(); rows = rows.filter((p) => [p.name_ar, p.name_en, p.sku, p.desc_ar, p.desc_en].join(' ').toLowerCase().includes(s)); }
    if (o.flag === 'featured') rows = rows.filter((p) => p.featured);
    if (o.flag === 'sale') rows = rows.filter((p) => p.old_price && p.old_price > p.price);
    const so = { new: (a, b) => new Date(b.created_at) - new Date(a.created_at), best: (a, b) => b.sold_count - a.sold_count, asc: (a, b) => a.price - b.price, desc: (a, b) => b.price - a.price }[o.sort || 'new'];
    rows.sort(so);
    return rows;
  };
  LY.availability = async (ids) => {
    if (LY.demo) return Object.fromEntries(DEMO.products.flatMap((p) => p.product_variants.map((v) => [v.id, 5])));
    if (!ids.length) return {};
    const { data } = await LY.db.from('variant_availability').select('variant_id,available').in('product_id', ids);
    return Object.fromEntries((data || []).map((r) => [r.variant_id, r.available]));
  };
  LY.img = (p) => { const all = p.product_images || [], gen = all.filter((i) => !i.color); const im = (gen.length ? gen : all).slice().sort((a, b) => (b.is_main - a.is_main) || (a.sort - b.sort)); return im[0] ? im[0].url : LY.cfg('LOGO'); };
  LY.imgs = (p) => { const all = p.product_images || [], gen = all.filter((i) => !i.color); return (gen.length ? gen : all).slice().sort((a, b) => (b.is_main - a.is_main) || (a.sort - b.sort)).map((i) => i.url); };
  LY.cfg = (k) => C[k];
  const HEXN = { 'أسود': '#111111', 'اسود': '#111111', 'أبيض': '#ffffff', 'ابيض': '#ffffff', 'أحمر': '#dc2626', 'احمر': '#dc2626', 'أزرق': '#2563eb', 'ازرق': '#2563eb', 'أخضر': '#16a34a', 'اخضر': '#16a34a', 'رمادي': '#6b7280', 'بيج': '#d6c3a1', 'بني': '#7c4a2d', 'كحلي': '#1e2a4a', 'أصفر': '#facc15', 'اصفر': '#facc15', 'وردي': '#f472b6', 'بنفسجي': '#7c3aed', 'برتقالي': '#f97316', 'ذهبي': '#d4a017', 'فضي': '#c0c0c0', 'زيتي': '#556b2f', 'سماوي': '#38bdf8', 'عنابي': '#7f1d1d', 'كاكي': '#8a7f55', black: '#111111', white: '#ffffff', red: '#dc2626', blue: '#2563eb', green: '#16a34a', grey: '#6b7280', gray: '#6b7280', beige: '#d6c3a1', brown: '#7c4a2d', navy: '#1e2a4a', yellow: '#facc15', pink: '#f472b6' };
  LY.colorList = (p) => { const out = []; (p.product_variants || []).forEach((v) => { if (!v.color || v.color === '-') return; let c = out.find((x) => x.name === v.color); if (!c) { c = { name: v.color, hex: null, price: null }; out.push(c); } if (v.color_hex && !c.hex) c.hex = v.color_hex; if (v.old_price !== null && v.old_price !== undefined && (c.old === undefined || c.old === null)) c.old = +v.old_price; const pr = v.price !== null && v.price !== undefined ? +v.price : +p.price; c.price = c.price === null ? pr : Math.min(c.price, pr); });
    out.forEach((c) => { c.hex = c.hex || HEXN[c.name.trim().toLowerCase()] || HEXN[c.name.trim()] || '#999999'; c.imgs = (p.product_images || []).filter((i) => i.color === c.name).sort((a, b) => a.sort - b.sort).map((i) => i.url); }); return out; };
  LY._cl = {};
  LY.pct = (p) => (p.old_price && p.old_price > p.price ? Math.round((1 - p.price / p.old_price) * 100) : 0);

  /* ---------- favourites (local + synced to account when logged in) ---------- */
  LY.favs = () => LS('ly_favs', []);
  LY.toggleFav = async (id) => {
    let f = LY.favs(); const on = !f.includes(id); f = on ? [...f, id] : f.filter((x) => x !== id); SS('ly_favs', f);
    if (LY.db) { const { data } = await LY.db.auth.getSession(); const u = data.session && data.session.user; if (u) { if (on) await LY.db.from('favourites').upsert({ user_id: u.id, product_id: id }); else await LY.db.from('favourites').delete().eq('user_id', u.id).eq('product_id', id); } }
    return on;
  };

  /* ---------- product card ---------- */
  LY.card = (p) => {
    const cl = LY.colorList(p); LY._cl[p.id] = { p, cl }; const d = LY.pct(p), fav = LY.favs().includes(p.id);
    const bd = (p.badges || []).map((b) => `<i>${{ new: LY.lang === 'ar' ? 'جديد' : 'New', sale: LY.lang === 'ar' ? 'خصم' : 'Sale', best_seller: LY.lang === 'ar' ? 'الأكثر مبيعاً' : 'Best Seller' }[b] || LY.esc(b)}</i>`).join('');
    return `<a class="card reveal" href="product.html?p=${encodeURIComponent(p.slug)}"><div class="im">${d ? `<span class="disc">\u200e-${d}%</span>` : ''}<button class="fav ${fav ? 'on' : ''}" data-fav="${p.id}" aria-label="fav">${fav ? '♥' : '♡'}</button><img loading="lazy" src="${LY.esc(LY.img(p))}" alt="${LY.esc(LY.L(p, 'name'))}"><div class="bdg">${p.status === 'out_of_stock' ? `<i>${LY.t('outStock')}</i>` : ''}${bd}</div></div><div class="bd"><div class="nm">${LY.esc(LY.L(p, 'name'))}</div><div class="pr"><b>${LY.money(p.price)}</b>${d ? `<s>${LY.money(p.old_price)}</s>` : ''}</div>${cl.length ? `<div class="sws">${cl.map((c, n) => `<button type="button" class="swc" data-sw="${p.id}|${n}" title="${LY.esc(c.name)}" aria-label="${LY.esc(c.name)}" style="--c:${c.hex}"></button>`).join('')}</div>` : ''}</div></a>`;
  };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-sw]'); if (!b) return; e.preventDefault(); e.stopPropagation(); const [id, n] = b.dataset.sw.split('|'), o = LY._cl[id]; if (!o) return; const c = o.cl[+n], card = b.closest('.card'); card.querySelectorAll('.swc').forEach((x) => x.classList.toggle('on', x === b)); if (c.imgs[0]) card.querySelector('.im img').src = c.imgs[0]; const pr = card.querySelector('.pr'); const old = c.old !== undefined && c.old !== null ? c.old : o.p.old_price; const d = old && old > c.price ? Math.round((1 - c.price / old) * 100) : 0; pr.innerHTML = `<b>${LY.money(c.price)}</b>${d ? `<s>${LY.money(old)}</s>` : ''}`; const im = card.querySelector('.im'); let dg = im.querySelector('.disc'); if (d) { if (!dg) { dg = document.createElement('span'); dg.className = 'disc'; im.prepend(dg); } dg.textContent = '-' + d + '%'; } else if (dg) dg.remove(); });
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-fav]'); if (!b) return; e.preventDefault(); e.stopPropagation();
    const on = await LY.toggleFav(b.dataset.fav); b.classList.toggle('on', on); b.textContent = on ? '♥' : '♡'; LY.badges();
  });
  LY.reveal = () => { const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.08 }); LY.$$('.reveal:not(.in)').forEach((e) => io.observe(e)); setTimeout(() => LY.$$('.reveal:not(.in)').forEach((e) => e.getBoundingClientRect().top < innerHeight && e.classList.add('in')), 150); };

  /* ---------- cart ---------- */
  LY.cart = { get: () => LS('ly_cart', []), set: (c) => { SS('ly_cart', c); LY.badges(); },
    add(item) { const c = this.get(); const f = c.find((x) => x.variant_id === item.variant_id); if (f) f.qty = Math.min(f.qty + item.qty, item.max || 99); else c.push(item); this.set(c); },
    count() { return this.get().reduce((a, b) => a + b.qty, 0); }, clear() { this.set([]); } };
  LY.badges = () => { const a = LY.$('#cartN'), b = LY.$('#favN'); if (a) { a.textContent = LY.cart.count(); a.classList.toggle('hide', !LY.cart.count()); } if (b) { b.textContent = LY.favs().length; b.classList.toggle('hide', !LY.favs().length); } };

  /* ---------- analytics + Meta Pixel (only after consent) ---------- */
  LY.consent = () => LS('ly_consent', null);
  const utm = () => { const u = LS('ly_utm', null); const q = new URLSearchParams(location.search); const n = {}; ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'].forEach((k) => q.get(k) && (n[k] = q.get(k))); if (Object.keys(n).length) { SS('ly_utm', n); return n; } return u; };
  LY.utm = utm; utm();
  const sid = () => { let s = localStorage.getItem('ly_sid'); if (!s) { s = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('ly_sid', s); } return s; };
  let pixelReady = false;
  async function loadPixel() {
    const s = await LY.settings(); const m = s.meta || {};
    if (pixelReady || !m.pixel_enabled || !m.pixel_id) return; pixelReady = true;
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', m.pixel_id); fbq('track', 'PageView');
  }
  LY.track = async (name, o = {}) => {
    const c = LY.consent(); if (!c || !c.analytics) return;
    const eid = name + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
    if (LY.db) LY.db.rpc('track_event', { p_name: name, p_session: sid(), p_product: o.product_id || null, p_value: o.value || null, p_utm: utm() }).then(() => {}, () => {});
    await loadPixel();
    if (window.fbq && name !== 'PageView' && name !== 'BuyNowClick') fbq('track', name, o.fb || {}, { eventID: eid });
    return eid;
  };
  function cookieBar() {
    if (LY.consent()) { if (LY.consent().analytics) { loadPixel(); } return; }
    const el = document.createElement('div'); el.className = 'cookie open';
    el.innerHTML = `<div class="wrap"><span>${LY.t('cookieTxt')}</span><span><button class="btn sm o" id="ckN">${LY.t('reject')}</button> <button class="btn sm" id="ckY">${LY.t('accept')}</button></span></div>`;
    document.body.appendChild(el);
    const set = (a) => { SS('ly_consent', { analytics: a, at: Date.now() }); el.remove(); if (a) { LY.track('PageView'); } };
    LY.$('#ckY', el).onclick = () => set(true); LY.$('#ckN', el).onclick = () => set(false);
  }

  /* ---------- theme (colors + font from admin) ---------- */
  function applyTheme(th) {
    th = th || {};
    const hx = (h) => { h = String(h || '').trim(); if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(h)) return null; if (h.length === 4) h = '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; return h.toLowerCase(); };
    const rg = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const mx = (a, b, t) => { const A = rg(a), B = rg(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
    const accent = hx(th.accent) || '#6f1328', dark = hx(th.dark) || '#3a1f27', bg = hx(th.bg) || '#f7e9e3';
    const accent2 = hx(th.accent2) || mx(accent, '#000000', 0.18), red = hx(th.red) || '#e11d2e';
    const lum = (h) => { const c = rg(h).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4))); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
    const r = document.documentElement.style;
    r.setProperty('--lime', accent); r.setProperty('--lime-d', accent2); r.setProperty('--fg', dark); r.setProperty('--bg', bg); r.setProperty('--red', red);
    r.setProperty('--on-lime', lum(accent) > 0.45 ? dark : bg);
    r.setProperty('--lime-soft', mx(bg, accent, 0.12));
    r.setProperty('--line', mx(bg, dark, 0.10)); r.setProperty('--soft', mx(bg, dark, 0.03)); r.setProperty('--mut', mx(bg, dark, 0.60));
    r.setProperty('--bg-rgb', rg(bg).join(',')); r.setProperty('--fg-rgb', rg(dark).join(','));
    if (th.font) {
      if (!document.getElementById('lyfont')) { const l = document.createElement('link'); l.id = 'lyfont'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(th.font).replace(/%20/g, '+') + ':wght@400;600;700;800&display=swap'; document.head.appendChild(l); }
      document.body.style.fontFamily = "'" + th.font + "','Cairo','Inter',system-ui,sans-serif";
    }
  }

  /* ---------- layout ---------- */
  LY.layout = async () => {
    const s = await LY.settings(), st = s.store || {}; LY.texts = s.texts || {};
    applyTheme(s.theme);
    const logo = st.logo || 'assets/logo.jpg';
    { let ic = document.querySelector('link[rel=icon]'); if (ic && st.logo) ic.href = st.logo; }
    document.documentElement.style.setProperty('--logo', `url("${new URL(logo, document.baseURI).href}")`);
    if (!LY.$('.wm')) { const w = document.createElement('div'); w.className = 'wm'; document.body.prepend(w); }
    const page = document.body.dataset.page, a = (id, k) => `<a href="${id}" class="${page === id.split('.')[0] ? 'on' : ''}">${LY.t(k)}</a>`;
    const LK = s.links || {}, lbl = (o) => LY.esc(LY.lang === 'ar' ? (o.ar || o.en || '') : (o.en || o.ar || ''));
    const navList = Array.isArray(LK.nav) && LK.nav.length ? LK.nav : null;
    const navHtml = navList ? navList.filter((x) => x && x.url).map((x) => `<a href="${LY.esc(x.url)}" class="${page === x.url.split('.')[0] ? 'on' : ''}">${lbl(x)}</a>`).join('') : a('index.html', 'home') + a('shop.html', 'shop') + a('about.html', 'about') + a('contact.html', 'contact') + a('track.html', 'track');
    const colList = Array.isArray(LK.cols) && LK.cols.length ? LK.cols : null;
    const ftCols = colList ? colList.map((c) => `<div><h4>${lbl(c)}</h4>${(c.items || []).filter((x) => x && x.url).map((x) => `<a href="${LY.esc(x.url)}">${lbl(x)}</a>`).join('')}</div>`).join('') : `<div><h4>${LY.t('shop')}</h4><a href="shop.html">${LY.t('all')}</a><a href="track.html">${LY.t('track')}</a><a href="account.html">${LY.t('account')}</a></div><div><h4>${LY.t('about')}</h4><a href="about.html">${LY.t('about')}</a><a href="shipping.html">${LY.t('shipping')}</a><a href="faq.html">${LY.t('faq')}</a><a href="privacy.html">${LY.t('privacy')}</a><a href="terms.html">${LY.t('terms')}</a><a href="contact.html">${LY.t('contact')}</a></div>`;
    const ann = LY.lang === 'ar' ? st.announcement_ar : st.announcement_en;
    const top = (LY.demo ? `<div class="demo">${LY.t('demo')}</div>` : '') + (ann ? `<div class="topbar">${LY.esc(ann)}</div>` : '');
    const h = LY.$('#hdr'); if (h) h.innerHTML = top + `<header class="hd"><div class="wrap row"><button class="ic burger" id="bg"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button><a class="logo" href="index.html"><img src="${logo}" alt="logo"><span>${LY.esc(LY.L(st, 'name'))}</span></a><nav class="nav" id="nav">${navHtml}</nav><span class="sp"></span><form class="sbox" action="shop.html"><input name="q" placeholder="${LY.t('search')}" value="${LY.esc(LY.qs('q') || '')}"><button aria-label="search"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5"/></svg></button></form><button class="ic" id="lg" title="Language">${LY.lang === 'ar' ? 'EN' : 'ع'}</button><a class="ic" href="wishlist.html" title="${LY.t('wishlist')}">♡<span class="n hide" id="favN"></span></a><a class="ic" href="account.html" title="${LY.t('account')}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg></a><a class="ic" href="cart.html" title="${LY.t('cart')}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l3 12h11l2-8H6"/></svg><span class="n hide" id="cartN"></span></a></div></header>`;
    const f = LY.$('#ftr'); if (f) f.innerHTML = `<footer class="ft"><div class="wrap"><div class="cols"><div><h4>${LY.esc(LY.L(st, 'name'))}</h4><p>${LY.esc(LY.L(st, 'tagline'))}</p></div>${ftCols}<div><h4>${LY.t('followUs')}</h4>${LY.soc(st, 'col')}</div></div><div class="cp">© ${new Date().getFullYear()} Laiyal. ${LY.t('rights')}</div><div class="cr" dir="ltr">Designed by Eng. Hassan Elgrgawye</div></div></footer>`;
    const lg = LY.$('#lg'); if (lg) lg.onclick = () => LY.setLang(LY.lang === 'ar' ? 'en' : 'ar');
    const bg = LY.$('#bg'); if (bg) bg.onclick = () => LY.$('#nav').classList.toggle('open');
    fab(st); mbar(page); LY.badges(); applyDir();
  };

  /* ---------- mobile bottom tab bar (Laiyal) ---------- */
  function mbar(page) {
    let m = LY.$('.mbar'); if (!m) { m = document.createElement('nav'); m.className = 'mbar'; m.setAttribute('aria-label', 'tabs'); document.body.appendChild(m); }
    const it = (href, k, ic) => `<a href="${href}" class="${page === href.split('.')[0] ? 'on' : ''}">${ic}<span>${LY.t(k)}</span></a>`;
    const I = {
      home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>',
      shop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>',
      wishlist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/></svg>',
      cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l3 12h11l2-8H6"/></svg>'
    };
    m.innerHTML = it('index.html', 'home', I.home) + it('shop.html', 'shop', I.shop) + it('wishlist.html', 'wishlist', I.wishlist) + it('cart.html', 'cart', I.cart);
  }

  /* ---------- floating buttons + AI chat ---------- */
  let chatLoaded = false;
  function fab(st) {
    let el = LY.$('#fab'); if (!el) { el = document.createElement('div'); el.id = 'fab'; el.className = 'fab'; document.body.appendChild(el); }
    el.innerHTML = `<a class="wa" target="_blank" rel="noopener" href="https://wa.me/${LY.esc(st.whatsapp || '')}" aria-label="WhatsApp"><svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg></a><button class="ai" id="aiBtn" aria-label="chat"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4"/><circle cx="12" cy="3.500" r="1"/><circle cx="9" cy="14" r="1.200" fill="currentColor"/><circle cx="15" cy="14" r="1.200" fill="currentColor"/><path d="M2 13v3M22 13v3M9.500 17.500h5"/></svg><span class="badge" id="aiBadge" hidden></span></button>`;
    LY.$('#aiBtn').onclick = () => { const w = chatBox(); w.classList.toggle('open'); if (w.classList.contains('open')) startChat(); };
    setInterval(bgCheck, 20000);
  }
  function chatBox() {
    let w = LY.$('#chat'); if (w) { LY.$('.h span', w).textContent = LY.t('chatTitle'); return w; }
    w = document.createElement('div'); w.id = 'chat'; w.className = 'chat';
    w.innerHTML = `<div class="h"><span>${LY.t('chatTitle')}</span><span class="hbtns"><button class="ic" style="color:#fff;width:28px;height:28px" id="chHist" title="${LY.t('chatHist')}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg></button><button class="ic" style="color:#fff;width:28px;height:28px" id="chNew" title="${LY.t('chatNew')}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg></button><button class="ic" style="color:#fff;width:28px;height:28px" id="chX"><svg width="14" height="14" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path d="M5 5l14 14M19 5L5 19"/></svg></button></span></div><div class="b" id="chB"></div><form id="chF"><input id="chI" autocomplete="off" placeholder="${LY.t('chatPh')}"><button class="btn sm">${LY.t('send')}</button></form>`;
    document.body.appendChild(w); LY.$('#chX').onclick = () => w.classList.remove('open');
    LY.$('#chNew').onclick = () => { lastId = 0; chatCall('new', {}); };
    LY.$('#chHist').onclick = () => showHist();
    LY.$('#chF').onsubmit = async (e) => {
      e.preventDefault(); const i = LY.$('#chI'), v = i.value.trim(); if (!v || chBusy) return;
      i.value = ''; push('c', v); chBusy = true; const btn = LY.$('#chF button'); if (btn) btn.disabled = true; typing(true);
      const got = await chatCall('send', { text: v });
      chBusy = false; if (btn) btn.disabled = false;
      if (got) typing(false); else armWait();
    };
    return w;
  }
  let chBusy = false, waitT = null;
  const push = (r, t) => { const b = LY.$('#chB'); const d = document.createElement('div'); d.className = 'm ' + (r === 'c' ? 'c' : 'a'); d.textContent = t; b.appendChild(d); b.scrollTop = 1e6; if (r === 'a') { typing(false); if (waitT) { clearTimeout(waitT); waitT = null; } } };
  const TYP = () => (LY.lang === 'ar' ? 'بيكتب…' : 'Typing…');
  const SLOW = () => (LY.lang === 'ar' ? 'معلش، الرد متأخر. لو مردتش عليك في دقيقة جرّب تبعت الرسالة تاني أو كلمنا على واتساب.' : 'Sorry, this is taking too long. If I do not reply within a minute, please send it again or message us on WhatsApp.');
  function typing(on) {
    const b = LY.$('#chB'); if (!b) return; let t = LY.$('#chT');
    if (!on) { if (t) t.remove(); return; }
    if (t) return;
    t = document.createElement('div'); t.id = 'chT'; t.className = 'm a';
    t.style.cssText = 'display:inline-flex;align-items:center;gap:5px;opacity:.7;font-size:13px';
    t.innerHTML = '<span style="width:6px;height:6px;border-radius:50%;background:currentColor"></span><span style="width:6px;height:6px;border-radius:50%;background:currentColor"></span><span style="width:6px;height:6px;border-radius:50%;background:currentColor"></span><em style="font-style:normal;margin-inline-start:5px">' + TYP() + '</em>';
    b.appendChild(t); b.scrollTop = 1e6;
  }
  function armWait() { typing(true); if (waitT) clearTimeout(waitT); waitT = setTimeout(() => { waitT = null; typing(false); push('a', SLOW()); }, 45000); }
  let chatSess = LS('ly_chat', null), lastId = 0, poll;
  if (chatSess && Date.now() - (+LS('ly_chat_at', 0) || 0) > 48 * 3600 * 1000) { chatSess = null; localStorage.removeItem('ly_chat'); }
  let chatUid = null, uidTried = false;
  async function chatWho() {
    if (!uidTried) { uidTried = true; try { const { data } = await LY.db.auth.getSession(); chatUid = (data.session && data.session.user && data.session.user.id) || null; } catch (e) {} }
    let ck = LS('ly_ck', null);
    if (!ck) { ck = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'k' + Date.now() + Math.random().toString(36).slice(2); SS('ly_ck', ck); }
    return { ck, uid: chatUid };
  }
  function saveSess(s) { chatSess = s; SS('ly_chat', s); SS('ly_chat_at', Date.now()); }
  function dropSess() { chatSess = null; lastId = 0; localStorage.removeItem('ly_chat'); localStorage.removeItem('ly_chat_at'); }
  function badge(n) { const b = LY.$('#aiBadge'); if (!b) return; b.hidden = !n; b.textContent = n > 9 ? '9+' : String(n); }
  async function bgCheck() {
    if (!chatSess || LY.demo) return;
    const w = LY.$('#chat'); if (w && w.classList.contains('open')) return;
    try {
      const who = await chatWho();
      const r = await fetch(C.SUPABASE_URL + '/functions/v1/support-chat', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: C.SUPABASE_ANON_KEY, Authorization: 'Bearer ' + C.SUPABASE_ANON_KEY }, body: JSON.stringify(Object.assign({ action: 'poll', session: chatSess, lang: LY.lang }, who)) });
      const j = await r.json();
      if (j.expired) { dropSess(); badge(0); return; }
      badge((j.messages || []).filter((m) => m.id > lastId && m.role !== 'customer').length);
    } catch (e) {}
  }
  async function chatCall(action, body) {
    if (LY.demo) { push('a', LY.t('chatOff')); return false; }
    try {
      const who = await chatWho();
      const r = await fetch(C.SUPABASE_URL + '/functions/v1/support-chat', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: C.SUPABASE_ANON_KEY, Authorization: 'Bearer ' + C.SUPABASE_ANON_KEY }, body: JSON.stringify(Object.assign({ action, session: chatSess, lang: LY.lang }, who, body)) });
      const j = await r.json();
      if (j.expired) { dropSess(); const bb = LY.$('#chB'); if (bb) bb.innerHTML = ''; push('a', LY.t('chatExpired')); return false; }
      if (j.session) saveSess(j.session);
      const all = !!j.fresh;
      if (all) { lastId = 0; const bb = LY.$('#chB'); if (bb) bb.innerHTML = ''; if (!(j.messages || []).length) push('a', LY.t('chatHi')); }
      let got = false;
      (j.messages || []).forEach((m) => { if (all || m.id > lastId) { if (m.id > lastId) lastId = m.id; push(m.role === 'customer' ? 'c' : 'a', m.content); if (m.role !== 'customer') got = true; } });
      if (!got && j.error) push('a', SLOW());
      badge(0);
      return got;
    } catch (e) { push('a', LY.t('err')); return false; }
  }
  async function showHist() {
    const b = LY.$('#chB'); b.innerHTML = `<p class="mut" style="text-align:center">${LY.t('loading')}</p>`;
    if (LY.demo) { b.innerHTML = ''; push('a', LY.t('chatOff')); return; }
    try {
      const who = await chatWho();
      const r = await fetch(C.SUPABASE_URL + '/functions/v1/support-chat', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: C.SUPABASE_ANON_KEY, Authorization: 'Bearer ' + C.SUPABASE_ANON_KEY }, body: JSON.stringify(Object.assign({ action: 'list', lang: LY.lang }, who)) });
      const j = await r.json(); const items = j.sessions || [];
      b.innerHTML = items.length ? '' : `<p class="mut" style="text-align:center">${LY.t('chatNoHist')}</p>`;
      items.forEach((s) => {
        const d = document.createElement('button'); d.type = 'button'; d.className = 'ch-item';
        const dt = new Date(s.created_at), loc = LY.lang === 'ar' ? 'ar-EG' : 'en-GB';
        d.innerHTML = `<small class="mut">${dt.toLocaleDateString(loc)} · ${dt.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' })}</small><span>${LY.esc(s.preview || '…')}</span>`;
        d.onclick = () => { saveSess(s.session); lastId = 0; b.innerHTML = ''; chatCall('poll', {}); };
        b.appendChild(d);
      });
    } catch (e) { b.innerHTML = ''; push('a', LY.t('err')); }
  }
  async function startChat() {
    badge(0);
    if (chatLoaded) return; chatLoaded = true; push('a', LY.t('chatHi'));
    if (LY.demo) { push('a', LY.t('chatOff')); return; }
    if (chatSess) await chatCall('poll', {});
    poll = setInterval(() => LY.$('#chat').classList.contains('open') && chatSess && chatCall('poll', {}), 4000);
  }

  const SOC_P = { facebook: 'M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8z', instagram: null, whatsapp: 'M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3zm4.6 12.3c-.2.5-1.1 1-1.6 1-.4.1-.9.1-1.5-.1-2.600-.9-4.300-3.600-4.400-3.700-.1-.2-1-1.300-1-2.500s.600-1.800.900-2c.2-.2.500-.2.600-.2h.5c.2 0 .4 0 .600.500l.800 1.900c.1.100.1.300 0 .500l-.3.400-.4.400c-.1.100-.2.300-.1.500.3.500.9 1.400 1.900 2 .8.500 1.300.6 1.500.5.200-.1.600-.7.800-.9.200-.2.400-.2.600-.1l1.800.9c.2.100.4.200.4.300.1.200.1.700-.1 1.200z' };
  LY.soc = (st, cls) => {
    const svg = (inner, fill) => '<svg width="18" height="18" viewBox="0 0 24 24" ' + (fill ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"') + '>' + inner + '</svg>';
    const I = {
      facebook: svg('<path d="' + SOC_P.facebook + '"/>', true),
      instagram: svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r="1" fill="currentColor"/>'),
      whatsapp: svg('<path d="' + SOC_P.whatsapp + '"/>', true),
      tiktok: svg('<path d="M16 3c.3 2.500 1.800 4 4 4.200v3.300c-1.500 0-2.900-.5-4-1.300v6.300a6 6 0 1 1-6-6c.3 0 .6 0 1 .1v3.400a2.700 2.700 0 1 0 1.700 2.500V3H16z"/>', true),
      youtube: svg('<path d="M22 8.500a3 3 0 0 0-2.100-2.100C18 6 12 6 12 6s-6 0-7.900.4A3 3 0 0 0 2 8.500C1.600 10.300 1.600 12 1.600 12s0 1.700.4 3.500a3 3 0 0 0 2.100 2.100C6 18 12 18 12 18s6 0 7.900-.4a3 3 0 0 0 2.100-2.100c.4-1.800.4-3.500.4-3.500s0-1.700-.4-3.500z"/><path d="M10 15l5-3-5-3z" fill="currentColor"/>'),
      email: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>')
    };
    const L = [['facebook', st.facebook, 'Facebook'], ['instagram', st.instagram, 'Instagram'], ['whatsapp', st.whatsapp && 'https://wa.me/' + st.whatsapp, 'WhatsApp'], ['tiktok', st.tiktok, 'TikTok'], ['youtube', st.youtube, 'YouTube'], ['email', st.email && 'mailto:' + st.email, st.email || 'Email']];
    return '<div class="soc ' + (cls || '') + '">' + L.filter((x) => x[1]).map((x) => '<a class="sl" target="_blank" rel="noopener" aria-label="' + x[2] + '" href="' + LY.esc(x[1]) + '">' + I[x[0]] + '<span>' + LY.esc(x[2]) + '</span></a>').join('') + '</div>';
  };

  /* ---------- governorates ---------- */
  LY.govs = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القليوبية', 'الشرقية', 'الدقهلية', 'البحيرة', 'المنوفية', 'الغربية', 'كفر الشيخ', 'دمياط', 'بورسعيد', 'الإسماعيلية', 'السويس', 'شمال سيناء', 'جنوب سيناء', 'الفيوم', 'بني سويف', 'المنيا', 'أسيوط', 'سوهاج', 'قنا', 'الأقصر', 'أسوان', 'البحر الأحمر', 'الوادي الجديد', 'مطروح'];

  /* ---------- boot ---------- */
  LY.boot = async (init) => {
    applyDir(); await LY.layout(); cookieBar();
    LY.onLang(() => init()); await init(); LY.reveal();
    const c = LY.consent(); if (c && c.analytics) LY.track('PageView');
  };
})();

/* ===== motion layer ===== */
(function () {
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches, q = location.search, d = document.documentElement;
  // 1) splash: once per session, skippable, ~1.4s
  var spl = document.getElementById('spl'), seen = false; try { seen = sessionStorage.getItem('ly_spl') === '1'; } catch (e) {}
  if (q.indexOf('splash=1') > -1) seen = false;
  if (!spl || RM || seen) { d.classList.add('nospl'); } else {
    var hide = function () { var sp = spl; if (!sp) return; spl = null; sp.classList.add('out'); try { sessionStorage.setItem('ly_spl', '1'); } catch (e) {} setTimeout(function () { sp.remove(); }, 450); };
    spl.addEventListener('click', hide); setTimeout(hide, 1400);
  }
  // 2) marquee strip after hero (text editable in admin: settings.store.marquee_ar / marquee_en)
  var DEF = { ar: ['شحن لكل مصر', 'الدفع عند الاستلام', 'أزياء لكل نسخة منك', 'Laiyal'], en: ['Shipping across Egypt', 'Cash on delivery', 'Fashion for every you', 'Laiyal'] };
  function addMq() {
    var hero = document.querySelector('.hero'); if (!hero || document.querySelector('.mq')) return;
    if (!hero.querySelector('.glow')) { var g = document.createElement('i'); g.className = 'glow'; hero.appendChild(g); }
    var st = {}; try { st = (window.LY && LY.settingsCache && LY.settingsCache.store) || {}; } catch (e) {}
    var go = function (st2) { var lang = (window.LY && LY.lang) || 'ar', raw = st2 && (lang === 'ar' ? st2.marquee_ar : st2.marquee_en), items = raw ? String(raw).split(/[|\n]/).map(function (x) { return x.trim(); }).filter(Boolean) : DEF[lang === 'ar' ? 'ar' : 'en'];
      if (!items.length || document.querySelector('.mq')) return; var one = items.map(function (t) { var s = document.createElement('span'); s.textContent = t; return s.outerHTML; }).join(''), rep = one; while (rep.length < 600) rep += one;
      var el = document.createElement('div'); el.className = 'mq'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = '<div class="mt">' + rep + rep + '</div>'; hero.insertAdjacentElement('afterend', el); };
    if (window.LY && LY.settings) LY.settings().then(function (s) { go(s && s.store); }, function () { go(null); }); else go(null);
  }
  var app = document.getElementById('app'); if (app) { new MutationObserver(addMq).observe(app, { childList: true }); addMq(); }
})();

/* ===== cart reminder: floating mini-cart pill + gentle nudge ===== */
(function () {
  if (!window.LY || !LY.cart) return;
  const AR = () => LY.lang === 'ar';
  const SKIP = ['cart', 'checkout'];
  let pill = null, bubble = null, t = null, lastNudge = 0;

  function build() {
    pill = document.createElement('div');
    pill.className = 'pill';
    pill.id = 'pill';
    pill.innerHTML = `<span class="pi">🛍</span><span class="pt"><b id="pillC"></b><small id="pillT"></small></span><button class="pb" id="pillB">${AR() ? 'اعرض السلة' : 'View cart'}</button><div class="nb" id="pillN"></div>`;
    document.body.appendChild(pill);
    bubble = pill.querySelector('#pillN');
    const go = () => { location.href = 'cart.html'; };
    pill.querySelector('#pillB').onclick = (e) => { e.stopPropagation(); go(); };
    pill.addEventListener('click', go);
  }
  function data() {
    const c = LY.cart.get();
    return { n: c.reduce((a, b) => a + b.qty, 0), v: c.reduce((a, b) => a + b.price * b.qty, 0) };
  }
  function sync() {
    if (!pill) build();
    const page = document.body.dataset.page || '';
    const d = data();
    if (!d.n || SKIP.includes(page)) { pill.classList.remove('on'); clearTimeout(t); return; }
    pill.querySelector('#pillC').textContent = AR() ? `${d.n} ${d.n === 1 ? 'قطعة' : 'قطع'} في سلتك` : `${d.n} item${d.n > 1 ? 's' : ''} in your cart`;
    pill.querySelector('#pillT').textContent = LY.money(d.v);
    pill.classList.add('on');
    if (!t) t = setTimeout(nudge, 45000);
  }
  function nudge() {
    t = null;
    if (!pill || !pill.classList.contains('on')) return;
    const now = Date.now();
    if (now - lastNudge < 600000) return;
    lastNudge = now;
    bubble.textContent = AR() ? 'المنتج لسه مستنيك في السلة 👌' : 'Your item is still waiting in the cart 👌';
    pill.classList.add('nudge');
    bubble.classList.add('on');
    setTimeout(() => { bubble.classList.remove('on'); pill.classList.remove('nudge'); }, 7000);
  }
  LY.pillNudge = nudge; LY.pillSync = sync;
  const b = LY.badges;
  LY.badges = function () { b.apply(null, arguments); try { sync(); } catch (e) {} };
  document.addEventListener('DOMContentLoaded', () => setTimeout(sync, 400));
  window.addEventListener('load', () => setTimeout(sync, 600));
  setInterval(sync, 4000);
})();

/* ===== offers bubble: floating circle with the live discount ===== */
(function () {
  if (!window.LY) return;
  const AR = () => LY.lang === 'ar';
  const SKIP = ['cart', 'checkout'];
  let bub = null, pop = null, label = null, t1 = null;

  async function build() {
    if (bub) return;
    let list = [];
    try { list = (await LY.products({ flag: 'sale' })).filter((x) => x.old_price && +x.old_price > +x.price); } catch (e) { list = []; }
    if (!list.length) { try { list = (await LY.products({ sort: 'new', limit: 40 })).filter((x) => x.old_price && +x.old_price > +x.price); } catch (e) { list = []; } }
    if (!list.length) return;
    let on = true;
    try { const st = await LY.settings(); on = !(st.links && st.links.offers === false); } catch (e) {}
    if (!on) return;
    const best = list.slice().sort((a, b) => (a.price / a.old_price) - (b.price / b.old_price))[0];
    const off = Math.round((1 - best.price / best.old_price) * 100);

    bub = document.createElement('button');
    bub.type = 'button';
    bub.className = 'off-bub';
    bub.id = 'offBub';
    bub.setAttribute('aria-label', AR() ? 'عروض' : 'Offers');
    bub.innerHTML = `<span>${off}%</span><i>${AR() ? 'خصم' : 'off'}</i><em class="lbl">${AR() ? `خصم حتى ${off}%` : `Up to ${off}% off`}</em>`;

    pop = document.createElement('div');
    pop.className = 'off-pop';
    pop.id = 'offPop';
    pop.innerHTML = `<a class="mega-promo" href="shop.html?flag=sale"><span>${AR() ? 'خصم حتى' : 'Up to'} ${off}%</span><b>${LY.esc(LY.L(best, 'name'))}</b><i>${AR() ? `خصومات على ${list.length} ${list.length === 1 ? 'منتج' : 'منتجات'} · شوف العروض` : `Offers on ${list.length} item${list.length > 1 ? 's' : ''} · see deals`}</i></a>`;

    document.body.appendChild(bub);
    document.body.appendChild(pop);
    label = bub.querySelector('.lbl');

    const close = () => { pop.classList.remove('on'); };
    bub.onclick = (e) => { e.stopPropagation(); pop.classList.toggle('on'); };
    document.addEventListener('click', (e) => { if (!pop.contains(e.target) && e.target !== bub) close(); });

    const page = document.body.dataset.page || '';
    if (!SKIP.includes(page)) {
      setTimeout(() => { bub.classList.add('on'); label.classList.add('on'); setTimeout(() => label.classList.remove('on'), 6000); }, 2500);
    }
  }
  const boot = () => setTimeout(() => { build().catch(() => {}); }, 800);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* TZ_THEME: day (existing look) / night (black + lime) toggle. Choice saved in localStorage ly_theme; default follows device. Accent colours still come from the admin. */
(function(){
  try{
    var NIGHT=`:root{--bg:#1a0f16!important;--fg:#f6e6e1!important;--mut:#c4a2a8!important;--line:#3a2230!important;--soft:#241520!important;--lime:#e8a193!important;--lime-d:#b4566a!important;--on-lime:#1a0f16!important;--lime-soft:#2a1522!important;--bg-rgb:26,15,22!important;--fg-rgb:246,230,225!important;--sh:0 18px 50px -20px rgba(0,0,0,.8)!important}
body{background:linear-gradient(160deg,#1a0f16,#2a1522);background-attachment:fixed;color:#f6e6e1} .wm{opacity:.05}
header.hd{background:rgba(26,15,22,.78);border-color:#3a2230} .sbox{background:#22131d;border-color:#3a2230} .ic:hover{background:#2a1522}
.nav a:hover:not(.on){background:rgba(255,255,255,.08)}
.card .im{background:#241520} .card .bd{background:rgba(26,15,22,.85);border-color:#3a2230} .tbl th{background:#241520}
input,select,textarea{background:#22131d;color:#f6e6e1;border-color:#3a2230}
.btn{color:#1a0f16;border-color:var(--lime)} .btn.o{background:transparent;color:#f6e6e1;border-color:#4a2a3a} .btn.red{color:#fff}
.ic .n,.disc{color:#fff}
.topbar{color:#1a0f16}
.hero{background-color:#22131d;color:#f6e6e1;border:1px solid #3a2230} .hero .btn{background:var(--lime);color:#1a0f16;border-color:var(--lime)}
.mq,.mega-promo{background:#22131d;color:#f6e6e1;border:1px solid #3a2230}
.cats a{background:#22131d;border-color:#b4566a;color:#f6e6e1} .cats a:hover{background:var(--lime);color:#1a0f16;border-color:var(--lime)}
.sec h2 a{background:rgba(255,255,255,.08)!important;border-color:#3a2230!important;color:#c4a2a8!important}
.opt button{background:#22131d;color:#f6e6e1;border-color:#3a2230} .opt button.on{background:var(--lime);color:#1a0f16;border-color:var(--lime)}
footer.ft{background:#150a11;color:#c4a2a8;border-top:1px solid #2e1a24} .ft h4,.ft a:hover{color:#fff}
.chat{background:#1a0f16;border-color:#3a2230} .chat .h{background:#22131d;color:#f6e6e1} .chat .m.c{background:var(--lime);color:#1a0f16} .chat .m.a{background:#2a1522;color:#f6e6e1} .chat .b{background:#1a0f16}
.fab button,.fab a{color:#fff} .fab button,.fab .ai{background:#2a1522!important;color:#f6e6e1!important;border:1px solid #4a2a3a!important} .hero::before{background:linear-gradient(90deg,rgba(0,0,0,.6),rgba(0,0,0,.12))!important} [dir=rtl] .hero::before{background:linear-gradient(270deg,rgba(0,0,0,.6),rgba(0,0,0,.12))!important} .pill{background:#2a1522;color:#f6e6e1;border:1px solid #3a2230}
.off-bub{background:#1a0f16;color:#f6e6e1} .off-pop{background:#22131d;color:#f6e6e1;border:1px solid #3a2230}
.sticky-buy{background:#1a0f16} .cookie{background:#22131d;border-top-color:#3a2230;color:#f6e6e1}
.mbar{background:rgba(26,15,22,.88);border-color:#3a2230} .mbar a{color:#c4a2a8} .mbar a.on{background:var(--lime);color:#1a0f16}
.trk .s i{background:#3a2230}
img{transition:filter .3s}
@media(max-width:820px){header.hd .nav{background:rgba(34,19,29,.97)!important;border-color:#3a2230!important}header.hd .nav a{color:#f6e6e1}}`;
    var TG=`.ly-tg{width:40px;height:40px;border-radius:50%;border:0;background:transparent;color:var(--fg);cursor:pointer;display:grid;place-items:center;font-size:18px;line-height:1;transition:transform .35s cubic-bezier(.19,1,.22,1),background .2s;flex:none;padding:0} .ly-tg:hover{transform:rotate(25deg) scale(1.08);background:var(--soft)} .ly-tg:active{transform:scale(.92)} @media(max-width:820px){.ly-tg{width:34px;height:34px;font-size:17px}}`;
    var MOON='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>'; var SUN='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    var saved=null; try{saved=localStorage.getItem('ly_theme')}catch(e){}
    var mode=(saved==='day'||saved==='night')?saved:(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'night':'day');
    var st=document.createElement('style'); st.id='ly-theme-style'; document.head.appendChild(st);
    var tgs=document.createElement('style'); tgs.textContent=TG; document.head.appendChild(tgs);
    function apply(m){ mode=m; st.textContent=m==='night'?NIGHT:''; document.documentElement.setAttribute('data-theme',m);
      var b=document.getElementById('lyTg'); if(b){ b.innerHTML=m==='night'?SUN:MOON; b.setAttribute('aria-label',m==='night'?'day mode':'night mode'); } }
    apply(mode);
    function mount(){
      if(document.getElementById('lyTg')) return true;
      var row=document.querySelector('header.hd .row'); if(!row) return false;
      var b=document.createElement('button'); b.id='lyTg'; b.className='ly-tg'; b.type='button';
      b.onclick=function(){ var n=mode==='night'?'day':'night'; try{localStorage.setItem('ly_theme',n)}catch(e){} apply(n); };
      var sp=row.querySelector('.sp'); if(sp&&sp.nextSibling) row.insertBefore(b,sp.nextSibling); else row.appendChild(b);
      apply(mode); return true;
    }
    if(!mount()){ var mo=new MutationObserver(function(){ if(mount()) mo.disconnect(); }); mo.observe(document.documentElement,{childList:true,subtree:true}); setTimeout(function(){mo.disconnect()},15000); }
    if(window.matchMedia){ try{ matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(e){ var s=null; try{s=localStorage.getItem('ly_theme')}catch(x){} if(!s) apply(e.matches?'night':'day'); }); }catch(e){} }
  }catch(e){}
})();

/* ============ Laiyal pampering motion (sparkles, hearts, petals, gallery fade) ============ */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function bits(x, y, cls, glyph, n, spread) {
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span'); s.className = cls; s.textContent = glyph;
      const a = (Math.PI * 2 * i) / n + Math.random() * .6;
      s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.setProperty('--dx', Math.cos(a) * spread * (0.6 + Math.random() * .6) + 'px');
      s.style.setProperty('--dy', (Math.sin(a) * spread * (0.6 + Math.random() * .6) - 26) + 'px');
      s.style.fontSize = 10 + Math.random() * 9 + 'px';
      document.body.appendChild(s); setTimeout(() => s.remove(), 950);
    }
  }
  // hearts on wishlist add
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-fav]'); if (!b) return;
    setTimeout(() => { if (b.classList.contains('on')) { const r = b.getBoundingClientRect(); bits(r.left + r.width / 2, r.top + r.height / 2, 'hburst', '♥', 6, 46); } }, 30);
  }, true);
  // sparkles when something actually lands in the cart
  let lastCount = null;
  document.addEventListener('click', (e) => {
    const b = e.target.closest('#add,#buy,#buy2'); if (!b) return;
    lastCount = (window.LY && LY.cart) ? LY.cart.count() : null;
    setTimeout(() => {
      if (lastCount === null || !window.LY) return;
      if (LY.cart.count() > lastCount) { const r = b.getBoundingClientRect(); bits(r.left + r.width / 2, r.top, 'spark', '✦', 9, 60); }
      lastCount = null;
    }, 350);
  }, true);
  // petals on the order-success screen
  function petals() {
    for (let i = 0; i < 22; i++) {
      setTimeout(() => {
        const s = document.createElement('span'); s.className = 'petal';
        s.textContent = ['❀', '♥', '✿'][i % 3];
        s.style.left = Math.random() * 100 + 'vw'; s.style.top = '-4vh';
        s.style.setProperty('--drift', (Math.random() * 140 - 70) + 'px');
        s.style.setProperty('--spin', (Math.random() * 500 - 250) + 'deg');
        s.style.fontSize = 12 + Math.random() * 12 + 'px';
        if (i % 4 === 0) s.style.color = '#6f1328';
        document.body.appendChild(s); setTimeout(() => s.remove(), 3400);
      }, i * 130);
    }
  }
  const mo = new MutationObserver(() => {
    const h = document.querySelector('h1');
    if (h && h.textContent.indexOf('✓') === 0 && !document.body.dataset.petals) { document.body.dataset.petals = '1'; petals(); mo.disconnect(); }
  });
  mo.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(() => mo.disconnect(), 20000);
})();
