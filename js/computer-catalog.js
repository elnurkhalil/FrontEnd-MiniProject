(() => {
  'use strict';

  const page = document.querySelector('.computer-catalog');
  const grid = page.querySelector('.cc-grid');
  const sidebar = page.querySelector('.cc-sidebar');
  const openFilters = page.querySelector('[data-open-filters]');
  const closeFilters = page.querySelector('[data-close-filters]');
  const sortToggle = page.querySelector('[data-open-sort]');
  const sortOptions = page.querySelector('.cc-sort-options');
  const mobileLayout = matchMedia('(max-width: 1200px)');
  const imagePath = 'assets/images/computer-catalog/';
  const low = 1;
  const high = 18000;

  const categories = ['Notbuklar', 'Kompüterlər', 'Monitorlar', 'Periferiya qurğuları', 'Kompüter aksesuarları', 'Ofis avadanlığı', 'Şəbəkə avadanlığı', 'Aksesuarlar'];
  const attributes = {
    brand: ['Brendlər', '2E (65)|A4 Tech (1)|Acer (42)|AIWA (2)|ALESIS (1)|Apacer (6)|Apple (42)|ASUS (138)|BAIJIA (2)|BERING (1)|Canon (24)|CANYON (4)|CISCO (2)|Cougar (5)|Defender (12)|DELL (3)|Epson (3)|EVEREST (1)|Genius (1)|Gigabyte (1)|GOODRAM (1)|Green Lion (7)|Hama (1)|HP (110)|HUAWEI (8)|HYPERX (6)|Jlab (2)|Joyroom (1)|Keenetic (1)|KINGSTON (1)|KOLOR EXPERT (1)|KYOCERA (5)|LENOVO (79)|LG (5)|LOGITECH (110)|Mercury (1)|Mercusys (2)|MSI (9)|NINETYGO (2)|No Brand Name (1)|PANTUM (25)|POWEROLOGY (1)|Promate (1)|Rampage (1)|Razer (4)|RIVACASE (48)|Samsung (4)|SANDISK (7)|Seagate (2)|Sennheiser (8)|Soundsation (1)|SUNWOOD (1)|SVEN (5)|TECNO (3)|TENDA (1)|TESCOM (1)|TOSHIBA (2)|TP-LINK (22)|Trust (60)|TTEC (4)|VIEWSONIC (9)|VIVO (2)|WD (1)|X-Game (1)|Xerox (9)|XIAOMI (29)'],
    color: ['Rənglər', 'Ağ|Bej|Boz|Bənövşəyi|Göy|Gümüşü|Mavi|Qara|Qırmızı|Sarı|Yaşıl|Çəhrayı'],
    memory: ['Operativ yaddaş', '32 MB|128 MB|256 MB|512mb|512 MB|8 GB|8GB DDR4|16 GB|16 GB DDR4|16 GB DDR5|16GB DDR5X|16 GB DDR5X|18 GB|24 GB|32 GB|32 GB DDR5|32GB DDR5X|32GB DDR5|36 GB|48 GB|64 GB|DDR5 16 GB 5200 MHz|DDR5 16GB, 5600 MHz|DDR5 32GB, 5600 MHz|LPDDR5 16GB, 6400 MHz|LPDDR5 8 GB 6400 MHz|LPDDR5X 32GB, 7467 MHz|LPDDR5X 32GB, 8400 MHz|LPDDR5X 32GB, 8448 MHz'],
    storage: ['Quraşdırılmış yaddaş', '256GB SSD|256 GB|512 GB|512 GB SSD|1 TB|1TB SSD|1 TB SSD|2 TB|2 TB SSD|4 TB|SSD 1TB|SSD 512 Gb|SSD 512GB'],
    screen: ['Ekranın ölçüsü', '13.3"|13.6"|14"|14.5"|15.1"|15.3"|15.6"|16"|16.1"|16.2"|17"|17.3"|18"|18.5"|21.5"|23.8"|24"|24"(61sm)|24"(60sm)|24.5"|27" (68 sm)|27"|28" ( 71 sm )|28"|29"|31.5"|32" (81sm)|32"|34"|55"(140sm)|14|27 "']
  };

  
  const products = [
    ['231892', 'Notbuk Dell Pro 15 Essential PV15250/CORE 3 100U/8GB/512GB/15.6" (PV15250-RPLU-004-P-UBU-AZ)', 1299.99, 1049.99, 18, 61.56, 0, 'DELL', 'Boz', '8 GB', '512 GB', '15.6"'],
    ['228611', 'Notbuk üçün çanta ASUS AP4600 15.6" (90XB08L0-BBP050)', 69.99, 49.99, 18, 2.78, 4, 'ASUS', 'Boz'],
    ['228610', 'Notbuk üçün çanta ASUS AP1602 15.6" (90XB0A20-BBP000)', 54.99, 49.99, 18, 2.78, 4, 'ASUS', 'Qara'],
    ['226403', 'Notbuk ASUS TUF Gaming F16 FX607VJB-RL103 /Core5 210H/16GB/512GB SSD/16.0/RTX3050 6GB/Mecha Gray (90NR0MZ6-M005K0)', 2499.99, 2099.99, 18, 116.67, 0, 'ASUS', 'Boz', '16 GB', '512 GB SSD', '16"'],
    ['225608', 'Notbuk üçün çanta HP Travel 18 Liter 15.6 (6H2D9AA)', 49.99, 44.99, 18, 2.5, 4, 'HP', 'Boz'],
    ['190441', 'Simsiz kompüter siçanı ASUS Marshmallow Mouse MD100/BL', 69.99, 49.99, 18, 2.78, 3, 'ASUS', 'Göy'],
    ['237735', 'Printer Canon Mono Laser SFP i-SENSYS LBP243DW II', null, 549.99, 12, 50.95, 5, 'Canon', 'Ağ'],
    ['237426', 'Oyun üçün simli klaviatura 2E KG315 110key, USB-A, EN/RU, RGB, Black (2E-KG315UBK_AK)', 34.99, 29.99, 18, 1.67, 3, '2E', 'Qara'],
    ['237425', 'Simsiz klaviatura və kompüter siçanı seti 2E MK390 WL, EN/UK, Black (2E-MK390MWB_UA)', 24.99, 21.99, 12, 1.83, 3, '2E', 'Qara'],
    ['237413', 'Fotoplyonka Fujifilm İnstax Wide Glossy 10X2', 64.99, 59.99, 18, 3.61, 7, 'Fujifilm'],
    ['237409', 'Notbuk çantası 2E TopLoad Classic 17″, Black (2E-CBT6817BK)', 39.99, 34.99, 12, 2.92, 4, '2E', 'Qara'],
    ['237408', 'Notbuk çantası 2E Slim keeper 15.6/16″, Grey (2E-CBT2385GR)', 19.99, 16.99, 18, 0.94, 4, '2E', 'Boz'],
    ['237407', 'Notbuk çantası 2E Slim Business 15.6/16″, Black (2E-CBP2486BK)', 29.99, 25.99, 12, 2.17, 4, '2E', 'Qara'],
    ['237406', 'Notbuk üçün çanta 2E Slim Keeper Plus 15.6/16″, Grey (2E-CBT2396GR)', 22.99, 19.99, 12, 1.67, 4, '2E', 'Boz'],
    ['237405', 'Notbuk üçün çanta 2E Slim Keeper Plus 15.6/16″, Black (2E-CBT2396BK)', 22.99, 19.99, 18, 1.11, 4, '2E', 'Qara'],
    ['237377', 'Notbuk ASUS VivoBook X1504MA-BQ813W/CORE 5 320/16GB/512 SSD (90NB17I1-M01M00)', 2299.99, 1999.99, 18, 111.11, 0, 'ASUS', 'Gümüşü', '16 GB', '512 GB SSD', '15.6"'],
    ['237376', 'Notbuk HP AI 14-HC0005CI/ULTRA 5-225U/8GB/512 GB SSD/14.0 FHD (1920X1080) (C0EE6EA)', 1949.99, 1699.99, 18, 94.44, 0, 'HP', 'Gümüşü', '8 GB', '512 GB SSD', '14"'],
    ['237375', 'Notbuk HP OmniBook 3/16-BU0046CI/ULTRA 5-225U/12GB DDR5/512GB/INTEL GRAPHICS/16.0 2K (DU8V3EA)', 2299.99, 1999.99, 18, 111.11, 0, 'HP', 'Gümüşü', '12 GB DDR5', '512 GB', '16"']
  ].map(([id, title, oldPrice, price, months, monthly, category, brand, color, memory, storage, screen]) =>
    ({id, title, oldPrice, price, months, monthly, category, brand, color, memory, storage, screen}));

  const badgeById = {'190441': 'Onlayn üçün xüsusi qiymət', '237735': 'Yalnız onlayn sifariş'};
  const campaignIds = new Set(['231892', '237377']);
  const cardControls = {
    cart: '.ProductCard_ProductButtonsAddBtn__cey36',
    compare: '.ProductCard_ComparisorButton__UazQD button',
    wishlist: '.ProductCard_ProductButtonsAddToFavsBtn__uG_dr'
  };
  const selectedCards = {cart: new Set(), compare: new Set(), wishlist: new Set()};
  const cards = new Map();
  const priceFields = {
    min: [...page.querySelectorAll('[data-price-input="min"],[data-price-range="min"]')],
    max: [...page.querySelectorAll('[data-price-input="max"],[data-price-range="max"]')]
  };
  let bounds = {min: low, max: high};
  let sort = 'popular';
  let category = null;

  const normalize = (value) => value.trim().toLocaleLowerCase('az');
  const money = (value) => `${value.toFixed(2)} ₼`;
  const difference = (item) => item.oldPrice ? item.oldPrice - item.price : 0;
  const searchIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg>';
  const chevron = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>';

  categories.forEach((label, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.category = index;
    button.setAttribute('aria-pressed', 'false');
    button.textContent = label;
    page.querySelector('#cc-categories').append(button);
  });
  Object.entries(attributes).forEach(([key, [title, values]]) => {
    const group = document.createElement('section');
    group.className = 'cc-filter-group';
    group.innerHTML = `<h2>${title}</h2>
      <label class="cc-search"><input type="search" placeholder="Axtar..." aria-label="${title} üzrə axtar">${searchIcon}</label>
      <div class="cc-options" id="cc-${key}"></div>
      <button type="button" class="cc-more" aria-controls="cc-${key}" aria-expanded="false"><span>Daha çox</span>${chevron}</button>`;
    const options = group.querySelector('.cc-options');
    for (const label of values.split('|')) {
      const row = document.createElement('label');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.name = key;
      checkbox.value = label.replace(/ \(\d+\)$/, '');
      row.append(checkbox, label);
      options.append(row);
    }
    page.querySelector('.cc-attributes').append(group);
  });

  function updateOptions(group) {
    const list = group.querySelector('.cc-options');
    const more = group.querySelector('.cc-more');
    const query = normalize(group.querySelector('input[type="search"]')?.value || '');
    const expanded = more.getAttribute('aria-expanded') === 'true';
    let matches = 0;
    for (const option of list.children) {
      const match = normalize(option.textContent).includes(query);
      if (match) matches++;
      option.hidden = !match || (!expanded && !query && matches > 6);
    }
    more.hidden = Boolean(query) || matches <= 6;
    more.querySelector('span').textContent = expanded ? 'Daha az' : 'Daha çox';
    list.classList.toggle('is-expanded', expanded || Boolean(query));
    list.scrollTop = 0;
  }

  page.querySelectorAll('.cc-filter-group').forEach((group) => {
    const more = group.querySelector('.cc-more');
    more.addEventListener('click', () => {
      more.setAttribute('aria-expanded', String(more.getAttribute('aria-expanded') !== 'true'));
      updateOptions(group);
    });
    group.querySelector('input[type="search"]')?.addEventListener('input', () => updateOptions(group));
    updateOptions(group);
  });

  for (const item of products) {
    const template = document.createElement('template');
    const title = item.title.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
    template.innerHTML = renderProductCardHtml({
      id: item.id, title,
      localImage: imagePath + item.id + (item.id === '190441' ? '.jpg' : '.webp'),
      discount: item.oldPrice ? `- ${Math.round(difference(item))} ₼` : '',
      oldPrice: item.oldPrice ? money(item.oldPrice) : '',
      currentPrice: money(item.price), month: `${item.months} ay`, monthlyPrice: `${item.monthly} ₼`
    }).trim();
    const card = template.content.firstElementChild;
    const code = document.createElement('p');
    code.className = 'cc-card-code';
    code.textContent = `Məhsul kodu: ${item.id}`;
    card.querySelector('.ProductCard_ProductCenter__V4YXl').append(code);
    if (badgeById[item.id]) {
      const badge = document.createElement('span');
      badge.className = 'cc-badge';
      badge.textContent = badgeById[item.id];
      card.querySelector('.ProductCard_Comments_Favoutite__ZavFl').append(badge);
    }
    if (campaignIds.has(item.id)) {
      const campaign = document.createElement('img');
      campaign.src = 'assets/images/product-details/soz-qirmizida.png';
      campaign.alt = 'Söz qırmızıda';
      campaign.className = 'cc-campaign';
      card.querySelector('.ProductCard_ProductImg__tI3TV').append(campaign);
    }
    for (const [action, selector] of Object.entries(cardControls)) {
      const button = card.querySelector(selector);
      button.dataset.cardAction = action;
      button.setAttribute('aria-pressed', 'false');
    }
    cards.set(item.id, card);
  }

  function render() {
    const checked = {};
    for (const checkbox of page.querySelectorAll('.cc-options input:checked')) {
      (checked[checkbox.name] ??= new Set()).add(checkbox.value);
    }
    const selected = products.filter((item) =>
      (category === null || category === item.category) &&
      item.price >= bounds.min && item.price <= bounds.max &&
      Object.entries(checked).every(([key, choices]) => choices.has(item[key]))
    );
    if (sort === 'ascending') selected.sort((a, b) => a.price - b.price);
    if (sort === 'descending') selected.sort((a, b) => b.price - a.price);
    if (sort === 'discount') selected.sort((a, b) => difference(b) - difference(a));
    const filtered = category !== null || Object.keys(checked).length > 0 || bounds.min !== low || bounds.max !== high;
    grid.replaceChildren(...selected.map((item) => cards.get(item.id)));
    page.querySelector('.cc-empty').hidden = selected.length > 0;
    page.querySelector('.cc-pagination').hidden = filtered;
    page.querySelector('.cc-count').textContent = `${filtered ? selected.length : 833} Məhsul`;
    page.querySelectorAll('[data-reset]').forEach((button) => { button.hidden = !filtered; });
  }

  function updatePriceDisplay() {
    for (const [key, fields] of Object.entries(priceFields)) {
      fields.forEach((field) => { field.value = bounds[key]; });
    }
    const track = page.querySelector('.cc-price-track');
    track.style.setProperty('--cc-min', `${100 * (bounds.min - low) / (high - low)}%`);
    track.style.setProperty('--cc-max', `${100 * (bounds.max - low) / (high - low)}%`);
  }
  function changePrice(field) {
    const key = field.dataset.priceInput || field.dataset.priceRange;
    const value = field.value.trim() === '' ? bounds[key] : Number(field.value);
    if (Number.isFinite(value)) {
      bounds[key] = key === 'min' ? Math.max(low, Math.min(value, bounds.max)) : Math.max(bounds.min, Math.min(value, high));
    }
    updatePriceDisplay();
    render();
  }
  page.querySelectorAll('[data-price-range]').forEach((input) => input.addEventListener('input', () => changePrice(input)));
  page.querySelectorAll('[data-price-input]').forEach((input) => {
    input.addEventListener('change', () => changePrice(input));
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') input.blur();
    });
  });
  page.querySelector('.cc-attributes').addEventListener('change', (event) => {
    if (event.target.type === 'checkbox') render();
  });

  function toggleSort(open) {
    sortOptions.hidden = !open;
    sortToggle.setAttribute('aria-expanded', String(open));
  }
  function toggleFilters(open) {
    document.body.classList.toggle('cc-filter-open', open);
    openFilters.setAttribute('aria-expanded', String(open));
    sidebar.inert = mobileLayout.matches && !open;
    if (mobileLayout.matches) {
      sidebar.setAttribute('role', 'dialog');
      if (open) sidebar.setAttribute('aria-modal', 'true');
      else sidebar.removeAttribute('aria-modal');
    } else {
      sidebar.removeAttribute('role');
      sidebar.removeAttribute('aria-modal');
    }
    if (open) closeFilters.focus();
  }
  openFilters.addEventListener('click', () => { toggleSort(false); toggleFilters(true); });
  closeFilters.addEventListener('click', () => { toggleFilters(false); openFilters.focus(); });
  sortToggle.addEventListener('click', () => toggleSort(sortOptions.hidden));
  mobileLayout.addEventListener('change', () => {
    toggleFilters(false);
    toggleSort(false);
    grid.classList.remove('is-list');
    page.querySelector('[data-view="grid"]').setAttribute('aria-pressed', 'true');
    page.querySelector('[data-view="list"]').setAttribute('aria-pressed', 'false');
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.cc-sort-menu')) toggleSort(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (document.body.classList.contains('cc-filter-open')) closeFilters.click();
      else if (!sortOptions.hidden) { toggleSort(false); sortToggle.focus(); }
    }
    if (event.key === 'Tab' && document.body.classList.contains('cc-filter-open')) {
      const options = [...sidebar.querySelectorAll('button,input')].filter((element) => element.getClientRects().length);
      const first = options[0];
      const last = options.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  page.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-category')) {
      const next = Number(button.dataset.category);
      category = category === next ? null : next;
      page.querySelectorAll('[data-category]').forEach((control) => control.setAttribute('aria-pressed', String(Number(control.dataset.category) === category)));
      render();
    } else if (button.hasAttribute('data-reset')) {
      category = null;
      bounds = {min: low, max: high};
      page.querySelectorAll('[data-category]').forEach((control) => control.setAttribute('aria-pressed', 'false'));
      page.querySelectorAll('.cc-options input').forEach((input) => { input.checked = false; });
      page.querySelectorAll('.cc-search input').forEach((input) => { input.value = ''; });
      page.querySelectorAll('.cc-filter-group').forEach(updateOptions);
      updatePriceDisplay();
      render();
    } else if (button.dataset.sort) {
      sort = button.dataset.sort;
      page.querySelectorAll('[data-sort]').forEach((control) => control.setAttribute('aria-pressed', String(control.dataset.sort === sort)));
      if (!sortOptions.hidden) sortToggle.focus();
      toggleSort(false);
      render();
    } else if (button.dataset.view) {
      grid.classList.toggle('is-list', button.dataset.view === 'list');
      page.querySelectorAll('[data-view]').forEach((control) => control.setAttribute('aria-pressed', String(control === button)));
    } else if (button.dataset.cardAction) {
      const action = button.dataset.cardAction;
      const id = button.dataset.productId;
      const collection = selectedCards[action];
      const active = !collection.has(id);
      if (active) collection.add(id);
      else collection.delete(id);
      button.setAttribute('aria-pressed', String(active));
      button.classList.toggle(action === 'cart' ? 'is-added' : 'is-active', active);
      if (action === 'cart') {
        button.querySelector('.ProductCard_desk__NuLZV').textContent = active ? 'Səbətdədir' : 'Səbətə əlavə et';
        button.querySelector('.ProductCard_mob__oLy9i').textContent = active ? 'Səbətdədir' : 'Səbətə at';
      }
      window.beUpdateCounter?.(action, collection.size);
    }
  });

  document.querySelector('#mobileAppCloseBtn')?.addEventListener('click', () => document.body.classList.add('app-banner-closed'));
  toggleFilters(false);
  updatePriceDisplay();
  render();
})();
