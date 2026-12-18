/* =========================================================
   KUSTA COFFEE & BURGERS — логика электронного QR-меню
   Чистый JavaScript, без библиотек и фреймворков
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Категории ---------- */

  const CATEGORIES = [
    { id: 'all', title: 'Всё', chip: 'Всё', emoji: '🔥' },
    { id: 'grill', title: 'Бургеры и Гриль', chip: 'Бургеры и Гриль', emoji: '🍔' },
    { id: 'snacks', title: 'Закуски', chip: 'Закуски', emoji: '🍟' },
    { id: 'coffee', title: 'Авторский кофе', chip: 'Кофе', emoji: '☕' },
    { id: 'drinks', title: 'Лимонады и Чай', chip: 'Лимонады и Чай', emoji: '🍋' },
    { id: 'dessert', title: 'Десерты', chip: 'Десерты', emoji: '🍰' }
  ];

  const CATEGORY_TITLE = new Map(CATEGORIES.map(function (c) { return [c.id, c.title]; }));

  const BADGE_LABELS = {
    hit: '🔥 Хит',
    hot: '🌶️ Острое',
    new: '✨ Новинка',
    light: '🌿 Лёгкое'
  };

  /* ---------- Меню: 16 позиций с ценами в тенге ---------- */

  const ITEMS = [
    {
      id: 'grill-1', cat: 'grill', name: 'Чизбургер «Кустанайский»', weight: '320 г', price: 2490, badge: 'hit',
      time: 10, sticker: 'st-burger-cheese',
      desc: 'Мраморная говядина на гриле, чеддер, маринованные огурцы и соус на карамелизированном луке.'
    },
    {
      id: 'grill-2', cat: 'grill', name: 'Дабл-бургер с беконом', weight: '420 г', price: 3490,
      time: 12, sticker: 'st-burger-double',
      desc: 'Две котлеты из говядины, копчёный бекон, двойной чеддер, свежий томат и дымный соус барбекю.'
    },
    {
      id: 'grill-3', cat: 'grill', name: 'Острый бургер «Жалап»', weight: '340 г', price: 2790, badge: 'hot',
      time: 10, sticker: 'st-burger-hot',
      desc: 'Котлета на гриле, халапеньо, острый перечный соус и хрустящий лук фри. Для тех, кто любит поострее.'
    },
    {
      id: 'grill-4', cat: 'grill', name: 'Куриный бургер с хрустящим филе', weight: '310 г', price: 2390,
      time: 9, sticker: 'st-burger-chicken',
      desc: 'Филе в золотистой панировке, свежий салат айсберг, томат и чесночный соус на булочке бриошь.'
    },
    {
      id: 'snacks-1', cat: 'snacks', name: 'Картофель фри с сыром', weight: '180 г', price: 1190,
      time: 6, sticker: 'st-fries',
      desc: 'Тонкий картофель фри под соусом из чеддера, с зелёным луком и щепоткой паприки.'
    },
    {
      id: 'snacks-2', cat: 'snacks', name: 'Луковые кольца с соусом ранч', weight: '160 г', price: 1290,
      time: 7, sticker: 'st-onion',
      desc: 'Хрустящие кольца лука в панировке, подаём с нежным соусом ранч и свежей зеленью.'
    },
    {
      id: 'snacks-3', cat: 'snacks', name: 'Куриные стрипсы «Чили-манго»', weight: '220 г', price: 1890, badge: 'hot',
      time: 8, sticker: 'st-strips',
      desc: 'Сочные куриные стрипсы в панировке, соус чили-манго и кунжут. Остро и сладко одновременно.'
    },
    {
      id: 'coffee-1', cat: 'coffee', name: 'Раф «Солёная карамель»', weight: '350 мл', price: 1590, badge: 'hit',
      time: 4, sticker: 'st-raf',
      desc: 'Эспрессо, сливки 11% и домашняя солёная карамель с щепоткой морской соли.'
    },
    {
      id: 'coffee-2', cat: 'coffee', name: 'Капучино на овсяном молоке', weight: '300 мл', price: 1290, badge: 'light',
      time: 3, sticker: 'st-cappuccino',
      desc: 'Двойной эспрессо и овсяное молоко с плотной бархатной пеной. Классика без компромиссов.'
    },
    {
      id: 'coffee-3', cat: 'coffee', name: 'Латте «Банановый хлеб»', weight: '350 мл', price: 1590, badge: 'new',
      time: 4, sticker: 'st-latte-banana',
      desc: 'Эспрессо, поджаренное молоко, банановый сироп и корица. Как свежий банановый хлеб из печи.'
    },
    {
      id: 'coffee-4', cat: 'coffee', name: 'Эспрессо-тоник', weight: '400 мл', price: 1690, badge: 'new',
      time: 4, sticker: 'st-espresso-tonic',
      desc: 'Освежающий тоник, двойной эспрессо, апельсиновая цедра и много льда. Идеален в жару.'
    },
    {
      id: 'drinks-1', cat: 'drinks', name: 'Облепиховый лимонад', weight: '450 мл', price: 1390, badge: 'hit',
      time: 5, sticker: 'st-lemonade-sea',
      desc: 'Облепиховое пюре, свежий лимон, мёд и газированная вода. Яркий, кисло-сладкий, согревающий.'
    },
    {
      id: 'drinks-2', cat: 'drinks', name: 'Малиновый лимонад с базиликом', weight: '450 мл', price: 1490, badge: 'light',
      time: 5, sticker: 'st-lemonade-rasp',
      desc: 'Малиновое пюре, свежий базилик, лайм и содовая. Ароматный и совсем не приторный.'
    },
    {
      id: 'drinks-3', cat: 'drinks', name: 'Облепиховый чай в чайнике', weight: '600 мл', price: 1590, badge: 'light',
      time: 7, sticker: 'st-tea',
      desc: 'Облепиха, апельсин, имбирь и мёд — большой чайник на двоих, заваривается при вас.'
    },
    {
      id: 'dessert-1', cat: 'dessert', name: 'Чизкейк «Нью-Йорк»', weight: '150 г', price: 1890, badge: 'hit',
      time: 2, sticker: 'st-cheesecake',
      desc: 'Плотный сливочный чизкейк на песочной основе с солёной карамелью и свежей ягодой.'
    },
    {
      id: 'dessert-2', cat: 'dessert', name: 'Тёплый брауни с грецким орехом', weight: '120 г', price: 1490,
      time: 5, sticker: 'st-brownie',
      desc: 'Шоколадный брауни с грецким орехом и шариком ванильного мороженого. Подаём тёплым.'
    }
  ];

  /* ---------- Комбо-позиции из блока «Акции и промо» ---------- */

  const PROMO_ITEMS = [
    {
      id: 'combo-lunch', cat: 'promo', name: 'Комбо обед −20%', weight: 'Комбо', price: 3290,
      desc: 'Бургер + картофель фри + лимонад. Действует с 12:00 до 16:00.'
    },
    {
      id: 'combo-morning', cat: 'promo', name: 'Утреннее комбо: кофе + круассан', weight: 'Комбо', price: 1490,
      desc: 'Капучино и тёплый круассан. Действует до 12:00.'
    }
  ];

  const CATALOG = PROMO_ITEMS.concat(ITEMS);
  const ITEMS_BY_ID = new Map(CATALOG.map(function (item) { return [item.id, item]; }));

  /* ---------- Хранилище и состояние ---------- */

  const STORAGE_KEY = 'kusta_qr_menu_v1';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = {
    category: 'all',
    query: '',
    cart: {},         // { id: qty }
    comment: '',
    takeaway: false   // акция «Скидка 15% с собой»
  };

  /* ---------- Вспомогательные функции ---------- */

  function formatPrice(value) {
    return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₸';
  }

  function plural(n, one, few, many) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  function positions(n) {
    return n + ' ' + plural(n, 'позиция', 'позиции', 'позиций');
  }

  function norm(text) {
    return String(text).toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim();
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function currentTime() {
    const d = new Date();
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function currentDateTime() {
    const d = new Date();
    return pad2(d.getDate()) + '.' + pad2(d.getMonth() + 1) + '.' + d.getFullYear() +
      ', ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function resolveTable() {
    try {
      const raw = new URLSearchParams(window.location.search).get('table');
      const num = parseInt(raw, 10);
      if (Number.isFinite(num) && num >= 1 && num <= 999) return num;
    } catch (err) { /* игнорируем некорректный параметр */ }
    return 4;
  }

  const tableNumber = resolveTable();

  /* ---------- Ссылки на DOM ---------- */

  function $(id) {
    return document.getElementById(id);
  }

  const els = {
    tableNumber: $('tableNumber'),
    promos: $('promos'),
    promoNote: $('promoNote'),
    searchInput: $('searchInput'),
    searchClear: $('searchClear'),
    navSentinel: $('navSentinel'),
    cats: $('cats'),
    menu: $('menu'),
    menuSummary: $('menuSummary'),
    menuSections: $('menuSections'),
    emptyState: $('emptyState'),
    emptyText: $('emptyText'),
    emptyReset: $('emptyReset'),
    cartBarWrap: $('cartBarWrap'),
    cartBar: $('cartBar'),
    cartBarLabel: $('cartBarLabel'),
    cartBarTotal: $('cartBarTotal'),
    cartOverlay: $('cartOverlay'),
    cartSheet: $('cartSheet'),
    sheetSub: $('sheetSub'),
    sheetBody: $('sheetBody'),
    cartList: $('cartList'),
    sheetCount: $('sheetCount'),
    sheetTotal: $('sheetTotal'),
    clearCart: $('clearCart'),
    commentInput: $('commentInput'),
    commentChips: $('commentChips'),
    showWaiter: $('showWaiter'),
    showBill: $('showBill'),
    waiterScreen: $('waiterScreen'),
    waiterBack: $('waiterBack'),
    waiterBackBtn: $('waiterBackBtn'),
    waiterTable: $('waiterTable'),
    waiterTime: $('waiterTime'),
    waiterList: $('waiterList'),
    waiterComment: $('waiterComment'),
    waiterCommentText: $('waiterCommentText'),
    waiterPromo: $('waiterPromo'),
    waiterTotal: $('waiterTotal'),
    billScreen: $('billScreen'),
    billBack: $('billBack'),
    billDone: $('billDone'),
    billTable: $('billTable'),
    billDate: $('billDate'),
    billList: $('billList'),
    billQty: $('billQty'),
    billTotal: $('billTotal'),
    billPromo: $('billPromo')
  };

  /* ---------- Рендер категорий и меню ---------- */

  function prepareItems() {
    ITEMS.forEach(function (item) {
      item.search = norm([item.name, item.desc, CATEGORY_TITLE.get(item.cat)].join(' '));
    });
  }

  function buildCategories() {
    els.cats.innerHTML = CATEGORIES.map(function (cat) {
      const active = cat.id === state.category;
      return '<button class="cat' + (active ? ' is-active' : '') + '" type="button" ' +
        'data-cat="' + cat.id + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
        '<span class="cat__emoji" aria-hidden="true">' + cat.emoji + '</span>' +
        (cat.chip || cat.title) + '</button>';
    }).join('');
  }

  function cardHtml(item) {
    const badge = item.badge
      ? '<span class="badge badge--' + item.badge + '">' + BADGE_LABELS[item.badge] + '</span>'
      : '';
    const name = item.name;

    return '<article class="dish" data-id="' + item.id + '" data-category="' + item.cat +
      '" data-search="' + item.search + '">' +
        '<div class="dish__head">' +
          '<div class="dish__tile" aria-hidden="true">' +
            '<svg class="sticker" viewBox="0 0 48 48"><use href="#' + item.sticker + '"/></svg>' +
          '</div>' +
          '<div class="dish__heading">' +
            '<div class="dish__title-row">' +
              '<h3 class="dish__name">' + name + '</h3>' + badge +
            '</div>' +
            '<p class="dish__meta">' + item.weight + '</p>' +
          '</div>' +
        '</div>' +
        '<p class="dish__desc">' + item.desc + '</p>' +
        '<div class="dish__foot">' +
          '<div class="dish__price-wrap">' +
            '<span class="dish__price">' + formatPrice(item.price) + '</span>' +
            '<span class="dish__time"><svg class="icon" aria-hidden="true"><use href="#ic-clock"/></svg>' +
              item.time + ' мин</span>' +
          '</div>' +
          '<div class="dish__controls">' +
            '<button class="add-btn" type="button" data-action="add" aria-label="Добавить в заказ: ' + name + '">' +
              '<svg class="icon" aria-hidden="true"><use href="#ic-plus"/></svg>Добавить' +
            '</button>' +
            '<div class="stepper" role="group" aria-label="Количество: ' + name + '">' +
              '<button class="stepper__btn" type="button" data-action="dec" aria-label="Убрать одну порцию: ' + name + '">' +
                '<svg class="icon" aria-hidden="true"><use href="#ic-minus"/></svg>' +
              '</button>' +
              '<span class="stepper__qty" aria-live="polite">1</span>' +
              '<button class="stepper__btn" type="button" data-action="inc" aria-label="Добавить ещё порцию: ' + name + '">' +
                '<svg class="icon" aria-hidden="true"><use href="#ic-plus"/></svg>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function buildMenu() {
    const sections = [];

    CATEGORIES.forEach(function (cat) {
      if (cat.id === 'all') return;
      const items = ITEMS.filter(function (item) { return item.cat === cat.id; });
      if (!items.length) return;

      sections.push(
        '<section class="menu-section" data-section="' + cat.id + '">' +
          '<div class="menu-section__head">' +
            '<h2 class="menu-section__title"><span class="emoji" aria-hidden="true">' + cat.emoji +
              '</span> ' + cat.title + '</h2>' +
            '<span class="menu-section__count">' + items.length + '</span>' +
          '</div>' +
          '<div class="menu-list">' + items.map(cardHtml).join('') + '</div>' +
        '</section>'
      );
    });

    els.menuSections.innerHTML = sections.join('');
  }

  /* ---------- Фильтрация: категории и поиск ---------- */

  let menuOffsetTop = 0;

  function measureMenu() {
    menuOffsetTop = els.menu.getBoundingClientRect().top + window.scrollY;
  }

  function centerChip(chip) {
    const target = chip.offsetLeft - (els.cats.clientWidth - chip.offsetWidth) / 2;
    if (typeof els.cats.scrollTo === 'function') {
      els.cats.scrollTo({ left: Math.max(0, target), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    } else {
      els.cats.scrollLeft = Math.max(0, target);
    }
  }

  function setActiveChip(catId) {
    const chips = els.cats.querySelectorAll('.cat');
    for (let i = 0; i < chips.length; i++) {
      const chip = chips[i];
      const active = chip.dataset.cat === catId;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
    const activeChip = els.cats.querySelector('.cat.is-active');
    if (activeChip) centerChip(activeChip);
  }

  function applyFilters() {
    const q = norm(state.query);
    const sections = els.menuSections.querySelectorAll('.menu-section');
    let visibleTotal = 0;

    for (let s = 0; s < sections.length; s++) {
      const section = sections[s];
      const catOk = state.category === 'all' || state.category === section.dataset.section;
      const cards = section.querySelectorAll('.dish');
      let visibleInSection = 0;

      for (let c = 0; c < cards.length; c++) {
        const card = cards[c];
        const ok = catOk && (!q || card.dataset.search.indexOf(q) !== -1);
        card.hidden = !ok;
        if (ok) visibleInSection++;
      }

      section.querySelector('.menu-section__count').textContent = String(visibleInSection);
      section.hidden = visibleInSection === 0;
      visibleTotal += visibleInSection;
    }

    if (q) {
      const queryText = state.query.trim();
      els.menuSummary.textContent = 'Поиск: «' + queryText + '» — ' + positions(visibleTotal);
      els.emptyText.textContent = 'По запросу «' + queryText + '» ничего не нашлось. Попробуйте изменить запрос или посмотреть всё меню.';
    } else if (state.category !== 'all') {
      els.menuSummary.textContent = CATEGORY_TITLE.get(state.category) + ' · ' + positions(visibleTotal);
      els.emptyText.textContent = 'В этой категории пока ничего нет. Посмотрите всё меню.';
    } else {
      els.menuSummary.textContent = 'Всё меню · ' + positions(visibleTotal);
    }

    els.emptyState.hidden = visibleTotal !== 0;
  }

  function scrollToMenuIfNeeded() {
    const target = Math.max(0, menuOffsetTop - els.cats.offsetHeight - 8);
    if (window.scrollY > target + 4) {
      window.scrollTo({ top: target, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  }

  function setCategory(catId, options) {
    const opts = options || {};
    if (!CATEGORY_TITLE.has(catId)) catId = 'all';
    state.category = catId;
    setActiveChip(catId);
    applyFilters();
    if (opts.scroll !== false) scrollToMenuIfNeeded();
  }

  function onSearchInput() {
    state.query = els.searchInput.value;
    els.searchClear.hidden = state.query.length === 0;

    if (state.query.trim() && state.category !== 'all') {
      state.category = 'all';
      setActiveChip('all');
    }
    applyFilters();
  }

  function resetFilters() {
    state.query = '';
    state.category = 'all';
    els.searchInput.value = '';
    els.searchClear.hidden = true;
    setActiveChip('all');
    applyFilters();
  }

  function initStickyNav() {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(function (entries) {
      els.cats.classList.toggle('is-stuck', !entries[0].isIntersecting);
    }, { threshold: 0 });
    observer.observe(els.navSentinel);
  }

  /* ---------- Корзина: сохранение и расчёты ---------- */

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        cart: state.cart,
        comment: state.comment,
        takeaway: state.takeaway
      }));
    } catch (err) { /* приватный режим или переполнение хранилища */ }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (!data || typeof data !== 'object') return;

      if (data.cart && typeof data.cart === 'object') {
        Object.keys(data.cart).forEach(function (id) {
          const qty = Math.floor(Number(data.cart[id]));
          if (ITEMS_BY_ID.has(id) && Number.isFinite(qty) && qty > 0) {
            state.cart[id] = Math.min(99, qty);
          }
        });
      }
      if (typeof data.comment === 'string') {
        state.comment = data.comment.slice(0, 200);
      }
      if (typeof data.takeaway === 'boolean') {
        state.takeaway = data.takeaway;
      }
    } catch (err) { /* повреждённые данные игнорируем */ }
  }

  function getQty(id) {
    return state.cart[id] || 0;
  }

  function getEntries() {
    const entries = [];
    for (let i = 0; i < CATALOG.length; i++) {
      const item = CATALOG[i];
      const qty = state.cart[item.id];
      if (qty > 0) entries.push({ item: item, qty: qty, sum: qty * item.price });
    }
    return entries;
  }

  function getTotals() {
    const entries = getEntries();
    let count = 0;
    let total = 0;
    for (let i = 0; i < entries.length; i++) {
      count += entries[i].qty;
      total += entries[i].sum;
    }
    return { entries: entries, count: count, total: total };
  }

  function syncCard(id, animate) {
    const card = els.menuSections.querySelector('.dish[data-id="' + id + '"]');
    if (!card) return;
    const qty = getQty(id);
    card.classList.toggle('is-added', qty > 0);
    const qtyEl = card.querySelector('.stepper__qty');
    qtyEl.textContent = String(qty || 1);

    if (animate && qty > 0) {
      qtyEl.classList.remove('bump');
      void qtyEl.offsetWidth; // перезапуск анимации счётчика
      qtyEl.classList.add('bump');
    }
  }

  function setQty(id, qty) {
    if (!ITEMS_BY_ID.has(id)) return;
    const prev = getQty(id);
    const next = Math.max(0, Math.min(99, Math.floor(qty)));
    if (next === prev) return;

    if (next === 0) delete state.cart[id];
    else state.cart[id] = next;

    persist();
    syncCard(id, true);
    syncPromos();
    syncCart();
    if (next > prev) bumpCartBar();
  }

  function syncCart() {
    const t = getTotals();
    const hasItems = t.count > 0;

    // Плавающая панель
    els.cartBar.disabled = !hasItems;
    els.cartBarWrap.classList.toggle('is-visible', hasItems);
    els.cartBarWrap.setAttribute('aria-hidden', hasItems ? 'false' : 'true');
    els.cartBarLabel.textContent = 'Мой заказ · ' + positions(t.count);
    els.cartBarTotal.textContent = formatPrice(t.total);
    document.body.classList.toggle('has-cart', hasItems);

    // Шторка
    els.sheetSub.textContent = 'Столик № ' + tableNumber + ' · ' + positions(t.count);
    els.sheetCount.textContent = ' · ' + positions(t.count);
    els.sheetTotal.textContent = formatPrice(t.total);
    els.clearCart.disabled = !hasItems;

    if (isSheetOpen()) {
      if (hasItems) renderCartList(t.entries);
      else closeSheet();
    }
  }

  /* ---------- Промо: состояние кнопок и подсветка ---------- */

  function syncPromos() {
    const cards = els.promos.querySelectorAll('.promo');

    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const id = card.dataset.promo;
      const btn = card.querySelector('.promo__btn');
      if (!btn) continue;

      let applied;
      let label;

      if (id === 'takeaway') {
        applied = state.takeaway;
        label = applied ? 'Применено ✓' : 'Применить';
      } else {
        const qty = getQty(id);
        applied = qty > 0;
        label = applied ? 'В заказе: ' + qty + ' ✓' : 'Выбрать';
      }

      card.classList.toggle('is-applied', applied);
      btn.classList.toggle('is-applied', applied);
      btn.setAttribute('aria-pressed', applied ? 'true' : 'false');
      btn.textContent = label;
    }

    // Заметка о скидке навынос: в шторке, у официанта и в счёте
    els.promoNote.hidden = !state.takeaway;
    els.waiterPromo.hidden = !state.takeaway;
    els.billPromo.hidden = !state.takeaway;
  }

  function bumpCartBar() {
    if (prefersReducedMotion) return;
    const el = els.cartBarTotal;
    el.classList.remove('is-bump');
    void el.offsetWidth; // перезапуск анимации подпрыгивания
    el.classList.add('is-bump');
  }

  function handlePromoClick(event) {
    const addBtn = event.target.closest('[data-promo-add]');
    if (addBtn) {
      const id = addBtn.dataset.promoAdd;
      if (getQty(id) === 0) setQty(id, 1);
      else openSheet(); // комбо уже в заказе — показываем заказ
      return;
    }

    const toggleBtn = event.target.closest('[data-promo-toggle]');
    if (toggleBtn) {
      state.takeaway = !state.takeaway;
      persist();
      syncPromos();
    }
  }

  function cartItemHtml(entry) {
    const item = entry.item;
    const name = item.name;

    return '<li class="cart-item" data-id="' + item.id + '">' +
      '<div>' +
        '<p class="cart-item__name">' + name + '</p>' +
        '<p class="cart-item__meta">' + item.weight + ' · ' + formatPrice(item.price) + '</p>' +
      '</div>' +
      '<div class="cart-item__right">' +
        '<span class="cart-item__sum">' + formatPrice(entry.sum) + '</span>' +
        '<div class="stepper stepper--cart" role="group" aria-label="Количество: ' + name + '">' +
          '<button class="stepper__btn" type="button" data-cart-action="dec" aria-label="Убрать одну порцию: ' + name + '">' +
            '<svg class="icon" aria-hidden="true"><use href="#ic-minus"/></svg>' +
          '</button>' +
          '<span class="stepper__qty">' + entry.qty + '</span>' +
          '<button class="stepper__btn" type="button" data-cart-action="inc" aria-label="Добавить ещё порцию: ' + name + '">' +
            '<svg class="icon" aria-hidden="true"><use href="#ic-plus"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +
    '</li>';
  }

  function renderCartList(entries) {
    els.cartList.innerHTML = entries.map(cartItemHtml).join('');
  }

  /* ---------- Шторка «Мой заказ» ---------- */

  function isSheetOpen() {
    return els.cartOverlay.classList.contains('is-open');
  }

  function updateScrollLock() {
    const anyOpen = isSheetOpen() ||
      els.waiterScreen.classList.contains('is-open') ||
      els.billScreen.classList.contains('is-open');
    document.body.classList.toggle('no-scroll', anyOpen);
  }

  function openSheet() {
    const t = getTotals();
    if (t.count === 0) return;

    renderCartList(t.entries);
    els.cartOverlay.classList.add('is-open');
    els.cartOverlay.setAttribute('aria-hidden', 'false');
    updateScrollLock();
    els.sheetBody.scrollTop = 0;
    els.cartSheet.focus({ preventScroll: true });
  }

  function closeSheet() {
    if (!isSheetOpen()) return;
    els.cartOverlay.classList.remove('is-open');
    els.cartOverlay.setAttribute('aria-hidden', 'true');
    disarmClear();
    updateScrollLock();
  }

  /* ---------- Комментарий к заказу ---------- */

  function getPhrases() {
    return state.comment.split(',').map(function (part) {
      return part.trim();
    }).filter(Boolean);
  }

  function syncCommentChips() {
    const phrases = getPhrases().map(function (p) { return p.toLowerCase(); });
    const chips = els.commentChips.querySelectorAll('.chip');
    for (let i = 0; i < chips.length; i++) {
      const on = phrases.indexOf(chips[i].dataset.phrase.toLowerCase()) !== -1;
      chips[i].classList.toggle('is-on', on);
      chips[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function onCommentInput() {
    state.comment = els.commentInput.value.slice(0, 200);
    syncCommentChips();
    persist();
  }

  function togglePhrase(phrase) {
    const parts = getPhrases();
    const idx = parts.findIndex(function (p) {
      return p.toLowerCase() === phrase.toLowerCase();
    });

    if (idx >= 0) parts.splice(idx, 1);
    else parts.push(phrase);

    state.comment = parts.join(', ').slice(0, 200);
    els.commentInput.value = state.comment;
    syncCommentChips();
    persist();
  }

  /* ---------- Экран для официанта ---------- */

  function openWaiter() {
    const t = getTotals();
    if (t.count === 0) return;

    els.waiterTable.textContent = 'Столик № ' + tableNumber;
    els.waiterTime.textContent = 'Сегодня, ' + currentTime();
    els.waiterList.innerHTML = t.entries.map(function (entry) {
      return '<li class="waiter__item">' +
        '<span class="waiter__qty">×' + entry.qty + '</span>' +
        '<span class="waiter__name">' + entry.item.name + '</span>' +
        '<span class="waiter__sum">' + formatPrice(entry.sum) + '</span>' +
      '</li>';
    }).join('');
    els.waiterTotal.textContent = formatPrice(t.total);

    const comment = state.comment.trim();
    els.waiterComment.hidden = comment.length === 0;
    els.waiterCommentText.textContent = comment;

    els.waiterScreen.classList.add('is-open');
    els.waiterScreen.setAttribute('aria-hidden', 'false');
    updateScrollLock();
  }

  function closeWaiter() {
    if (!els.waiterScreen.classList.contains('is-open')) return;
    els.waiterScreen.classList.remove('is-open');
    els.waiterScreen.setAttribute('aria-hidden', 'true');
    updateScrollLock();
  }

  /* ---------- Экран счёта ---------- */

  function openBill() {
    const t = getTotals();
    if (t.count === 0) return;

    els.billTable.textContent = 'Столик № ' + tableNumber;
    els.billDate.textContent = currentDateTime();
    els.billList.innerHTML = t.entries.map(function (entry) {
      return '<li class="bill__item">' +
        '<span class="bill__item-name">' + entry.item.name +
          ' <span class="bill__item-qty">× ' + entry.qty + '</span></span>' +
        '<span class="bill__item-sum">' + formatPrice(entry.sum) + '</span>' +
      '</li>';
    }).join('');
    els.billQty.textContent = String(t.count);
    els.billTotal.textContent = formatPrice(t.total);

    els.billScreen.classList.add('is-open');
    els.billScreen.setAttribute('aria-hidden', 'false');
    updateScrollLock();
  }

  function closeBill() {
    if (!els.billScreen.classList.contains('is-open')) return;
    els.billScreen.classList.remove('is-open');
    els.billScreen.setAttribute('aria-hidden', 'true');
    updateScrollLock();
  }

  /* ---------- Очистка заказа (с защитой от случайного нажатия) ---------- */

  let clearArmed = false;
  let clearTimer = 0;

  function disarmClear() {
    clearArmed = false;
    if (clearTimer) {
      window.clearTimeout(clearTimer);
      clearTimer = 0;
    }
    els.clearCart.textContent = 'Очистить';
  }

  function clearCart() {
    if (!clearArmed) {
      clearArmed = true;
      els.clearCart.textContent = 'Точно очистить?';
      clearTimer = window.setTimeout(disarmClear, 2600);
      return;
    }

    disarmClear();
    state.cart = {};
    persist();
    ITEMS.forEach(function (item) { syncCard(item.id, false); });
    syncPromos();
    syncCart();
  }

  /* ---------- Обработчики ---------- */

  function handleMenuClick(event) {
    const btn = event.target.closest('[data-action]');
    if (!btn) return;
    const card = btn.closest('.dish');
    if (!card) return;

    const id = card.dataset.id;
    const action = btn.dataset.action;
    const qty = getQty(id);

    if (action === 'add' || action === 'inc') setQty(id, qty + 1);
    else if (action === 'dec') setQty(id, qty - 1);
  }

  function handleCartClick(event) {
    const btn = event.target.closest('[data-cart-action]');
    if (!btn) return;
    const row = btn.closest('.cart-item');
    if (!row) return;

    const id = row.dataset.id;
    const qty = getQty(id);
    if (btn.dataset.cartAction === 'inc') setQty(id, qty + 1);
    else setQty(id, qty - 1);
  }

  function bindEvents() {
    // Категории
    els.cats.addEventListener('click', function (event) {
      const chip = event.target.closest('.cat');
      if (chip) setCategory(chip.dataset.cat);
    });

    // Поиск
    els.searchInput.addEventListener('input', onSearchInput);
    els.searchClear.addEventListener('click', function () {
      els.searchInput.value = '';
      onSearchInput();
      els.searchInput.focus();
    });
    els.emptyReset.addEventListener('click', function () {
      resetFilters();
      scrollToMenuIfNeeded();
    });

    // Меню: добавление и счётчики
    els.menuSections.addEventListener('click', handleMenuClick);

    // Акции и промо
    els.promos.addEventListener('click', handlePromoClick);

    // Плавающая панель и шторка
    els.cartBar.addEventListener('click', openSheet);
    els.cartOverlay.addEventListener('click', function (event) {
      if (event.target.closest('[data-close="cart"]')) closeSheet();
    });
    els.cartList.addEventListener('click', handleCartClick);
    els.clearCart.addEventListener('click', clearCart);
    els.commentInput.addEventListener('input', onCommentInput);
    els.commentChips.addEventListener('click', function (event) {
      const chip = event.target.closest('.chip');
      if (chip) togglePhrase(chip.dataset.phrase);
    });

    // Экраны официанта и счёта
    els.showWaiter.addEventListener('click', openWaiter);
    els.showBill.addEventListener('click', openBill);
    els.waiterBack.addEventListener('click', closeWaiter);
    els.waiterBackBtn.addEventListener('click', closeWaiter);
    els.billBack.addEventListener('click', closeBill);
    els.billDone.addEventListener('click', closeBill);

    // Клавиатура
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' && event.key !== 'Esc') return;
      if (els.billScreen.classList.contains('is-open')) closeBill();
      else if (els.waiterScreen.classList.contains('is-open')) closeWaiter();
      else if (isSheetOpen()) closeSheet();
    });

    // Пересчёт позиций меню при изменении размеров окна
    window.addEventListener('resize', measureMenu);
    window.addEventListener('load', measureMenu);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureMenu);
    }
  }

  /* ---------- Запуск ---------- */

  function init() {
    // Номер столика (можно передать в QR-ссылке: ?table=7)
    els.tableNumber.textContent = String(tableNumber);
    els.sheetSub.textContent = 'Столик № ' + tableNumber;
    els.waiterTable.textContent = 'Столик № ' + tableNumber;
    els.billTable.textContent = 'Столик № ' + tableNumber;

    // Данные и разметка
    loadState();
    prepareItems();
    buildCategories();
    buildMenu();

    // Восстановление комментария и корзины
    els.commentInput.value = state.comment;
    syncCommentChips();
    ITEMS.forEach(function (item) { syncCard(item.id, false); });

    bindEvents();
    initStickyNav();
    applyFilters();
    syncCart();
    syncPromos();
    measureMenu();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
