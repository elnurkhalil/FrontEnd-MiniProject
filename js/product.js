'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const page = document.querySelector('.product-page-main');
  if (!page) return;

  setupProductGallery(page);
  setupProductCalculator(page);
  setupProductPurchasePanels(page);
  setupProductCards(page);
  setupProductActions(page);
});

function setupProductGallery(page) {
  const photo = page.querySelector('.pd-photo');
  const thumbs = page.querySelector('.pd-thumbs');
  const lightbox = page.querySelector('.pd-lightbox');
  const lightboxPhoto = lightbox.querySelector('.pd-lightbox-photo');
  const lightboxThumbs = lightbox.querySelector('.pd-lightbox-thumbs');
  const count = lightbox.querySelector('.pd-lightbox-count');
  const prevButtons = page.querySelectorAll('.pd-gallery-prev, .pd-lightbox-prev');
  const nextButtons = page.querySelectorAll('.pd-gallery-next, .pd-lightbox-next');
  const zoom = lightbox.querySelector('[data-gallery-tool="zoom"]');
  const play = lightbox.querySelector('[data-gallery-tool="play"]');
  const showThumbs = lightbox.querySelector('[data-gallery-tool="thumbs"]');
  const images = [...thumbs.querySelectorAll('img')].map(img => img.getAttribute('src'));
  let selected = 0;
  let slideshow;

  [...thumbs.children].forEach(button => lightboxThumbs.append(button.cloneNode(true)));
  const selectors = [thumbs, lightboxThumbs];
  selectors.forEach(list => [...list.children].forEach((button, i) => {
    button.addEventListener('click', () => select(i));
  }));

  function select(i) {
    selected = Math.min(images.length - 1, Math.max(0, i));
    photo.querySelector('img').src = images[selected];
    lightboxPhoto.src = images[selected];
    count.textContent = `${selected + 1} / ${images.length}`;
    setZoom(false);
    prevButtons.forEach(button => { button.disabled = selected === 0; });
    nextButtons.forEach(button => { button.disabled = selected === images.length - 1; });
    selectors.forEach(list => [...list.children].forEach((button, index) => {
      button.setAttribute('aria-pressed', String(index === selected));
    }));
    if (thumbs.clientWidth) {
      const active = thumbs.children[selected];
      const shift = active.getBoundingClientRect().left - thumbs.getBoundingClientRect().left;
      if (shift < 0 || shift + active.offsetWidth > thumbs.clientWidth + 1) {
        thumbs.scrollBy({left: shift, behavior: 'smooth'});
      }
    }
  }

  function setZoom(active) {
    lightboxPhoto.classList.toggle('is-zoomed', active);
    zoom.setAttribute('aria-pressed', String(active));
  }

  function setSlideshow(active) {
    clearInterval(slideshow);
    play.setAttribute('aria-pressed', String(active));
    play.textContent = active ? 'Ⅱ' : '▷';
    if (active) slideshow = setInterval(() => select((selected + 1) % images.length), 2500);
  }

  function enableSwipe(surface) {
    let start;
    let swiped = false;
    surface.addEventListener('pointerdown', event => {
      if (event.pointerType === 'mouse') return;
      start = {x: event.clientX, y: event.clientY};
      swiped = false;
    });
    surface.addEventListener('pointercancel', () => { start = undefined; });
    surface.addEventListener('pointerup', event => {
      if (!start) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      start = undefined;
      if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) {
        swiped = true;
        select(selected + (dx < 0 ? 1 : -1));
      }
    });
    surface.addEventListener('click', event => {
      if (swiped && event.detail) {
        event.stopImmediatePropagation();
        swiped = false;
      }
    }, true);
  }

  enableSwipe(photo);
  enableSwipe(lightboxPhoto);
  photo.addEventListener('click', () => lightbox.showModal());
  prevButtons.forEach(button => button.addEventListener('click', () => select(selected - 1)));
  nextButtons.forEach(button => button.addEventListener('click', () => select(selected + 1)));
  zoom.addEventListener('click', () => setZoom(!lightboxPhoto.classList.contains('is-zoomed')));
  lightboxPhoto.addEventListener('dblclick', () => zoom.click());
  play.addEventListener('click', () => setSlideshow(play.getAttribute('aria-pressed') !== 'true'));
  showThumbs.addEventListener('click', () => {
    lightboxThumbs.hidden = !lightboxThumbs.hidden;
    showThumbs.setAttribute('aria-expanded', String(!lightboxThumbs.hidden));
  });
  lightbox.querySelector('[data-gallery-tool="fullscreen"]').addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await lightbox.requestFullscreen();
    } catch {
      lightbox.classList.toggle('pd-full-size');
    }
  });
  lightbox.querySelector('[data-gallery-tool="close"]').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      select(selected + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  lightbox.addEventListener('close', () => {
    setSlideshow(false);
    if (document.fullscreenElement === lightbox) document.exitFullscreen().catch(() => {});
  });
  select(0);
}

function setupProductCalculator(page) {
  const calculator = page.querySelector('.pd-calculator');
  const tabs = [...calculator.querySelectorAll('[role="tab"]')];
  const periods = calculator.querySelector('.pd-periods');
  const depositBox = calculator.querySelector('.pd-deposit');
  const input = calculator.querySelector('#pd-deposit');
  const panel = calculator.querySelector('#plan-panel');
  const monthly = calculator.querySelector('#pd-monthly');
  const total = calculator.querySelector('#pd-total');
  const note = calculator.querySelector('.pd-calc-note');
  const steps = [...depositBox.querySelectorAll('[data-step]')];
  const basePrice = 669.99;
  const cap = Number(input.max);
  const plans = {
    credit: [3, 6, 9, 12, 15, 18, 21, 24],
    birbank: [3, 6, 9, 12],
    bolkart: [3, 6, 9, 12, 18],
    tamkart: [3, 6, 9, 12]
  };
  const surcharge = {15: .028, 18: .056, 21: .084, 24: .112};
  const selected = {credit: 18, birbank: 12, bolkart: 18, tamkart: 12};
  let plan = 'credit';

  function deposit() {
    return Math.max(0, Math.min(cap, Number(input.value) || 0));
  }

  function update() {
    const initial = plan === 'credit' ? deposit() : 0;
    const term = selected[plan];
    const fee = plan === 'credit' ? Math.round((basePrice - initial) * (surcharge[term] || 0)) : 0;
    monthly.textContent = `${((basePrice - initial + fee) / term).toFixed(2)} ₼`;
    total.textContent = `${(basePrice + fee).toFixed(2)} ₼`;
    input.parentElement.style.setProperty('--pd-progress', `${initial / cap * 100}%`);
    steps[0].disabled = initial === 0;
    steps[1].disabled = initial === cap;
    [...periods.children].forEach(button => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.months) === term));
    });
  }

  function setPlan(tab) {
    plan = tab.dataset.plan;
    tabs.forEach(button => {
      button.setAttribute('aria-selected', String(button === tab));
      button.tabIndex = button === tab ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tab.id);
    const hasDeposit = plan === 'credit';
    calculator.classList.toggle('has-deposit', hasDeposit);
    depositBox.hidden = note.hidden = !hasDeposit;
    periods.replaceChildren(...plans[plan].map(term => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.months = term;
      button.textContent = `${term} ay`;
      if (hasDeposit && term <= 12) button.dataset.zero = '';
      return button;
    }));
    update();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => setPlan(tab));
    tab.addEventListener('keydown', event => {
      const next = {ArrowLeft: (index + tabs.length - 1) % tabs.length, ArrowRight: (index + 1) % tabs.length, Home: 0, End: tabs.length - 1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      setPlan(tabs[next]);
      tabs[next].focus();
    });
  });
  periods.addEventListener('click', event => {
    const button = event.target.closest('button[data-months]');
    if (!button) return;
    selected[plan] = Number(button.dataset.months);
    update();
  });
  steps.forEach(button => button.addEventListener('click', () => {
    input.value = Math.max(0, Math.min(cap, deposit() + Number(button.dataset.step)));
    update();
  }));
  input.addEventListener('input', update);
  input.addEventListener('blur', () => { input.value = deposit(); });
  setPlan(tabs[0]);
}

function setupProductPurchasePanels(page) {
  const panels = page.querySelector('.pd-purchase-panels');
  const sheet = page.querySelector('.pd-purchase-sheet');
  const sheetContent = sheet.querySelector('.pd-sheet-content');
  const mobile = matchMedia('(max-width: 576px)');
  const tiles = [...page.querySelectorAll('.pd-purchase-options button')];
  const views = {order: page.querySelector('.pd-order'), credit: page.querySelector('.pd-calculator')};
  let active = 'credit';

  function render() {
    Object.entries(views).forEach(([name, view]) => { view.hidden = name !== active; });
    tiles.forEach(button => button.setAttribute('aria-expanded', String(button.dataset.purchase === active)));
  }

  page.querySelectorAll('[data-purchase]').forEach(button => button.addEventListener('click', () => {
    active = button.dataset.purchase;
    render();
    if (mobile.matches) {
      sheetContent.append(views[active]);
      sheet.showModal();
    }
  }));
  sheet.querySelector('.pd-sheet-close').addEventListener('click', () => sheet.close());
  sheet.addEventListener('click', event => { if (event.target === sheet) sheet.close(); });
  sheet.addEventListener('close', () => panels.append(...Object.values(views)));
  mobile.addEventListener('change', () => { if (sheet.open) sheet.close(); });
  render();
}

function setupProductCards(page) {
  const asset = 'assets/images/product-details/';
  const items = [
    ['Smartfon Vivo V80 Lite 5G 6GB/256GB Green', 1249.99, 1149.99, 63.89],
    ['Smartfon Vivo V80 Lite 5G 6GB/256GB Black', 1249.99, 1149.99, 63.89],
    ['Smartfon Vivo V80 Lite 5G 6GB/128GB Green', 1149.99, 1049.99, 58.33],
    ['Smartfon Vivo V50 Lite 5G 6GB/128GB Black', 1149.99, 1049.99, 58.33],
    ['Smartfon Tecno Camon 50 8GB/256GB Nebula Titanium', 1039.99, 899.99, 50],
    ['Smartfon Tecno Camon 50 8GB/256GB MoonShadow Black', 1039.99, 899.99, 50],
    ['Smartfon Tecno Camon 50 8GB/256GB Malachite Green', 1039.99, 899.99, 50],
    ['Smartfon Tecno Spark 50 Pro 8GB/256GB Titanium Gray', 969.99, 839.99, 46.67],
    ['Smartfon Tecno Spark 50 Pro 8GB/256GB İnky Black', 969.99, 839.99, 46.67],
    ['Smartfon Tecno Spark 50 Pro 8GB/128GB Titanium Gray', 899.99, 789.99, 43.89],
    ['Smart saat REDMI Watch 6 Lite, Black (BHR09CWGL)', 169.99, 149.99, 8.33],
    ['Smart saat REDMI Watch 6 Lite, Steel Gray (BHR09CVGL)', 169.99, 149.99, 8.33],
    ['Smart saat Xiaomi Smart Band 11 Active, Black (BHR09AEGL)', 99.99, 69.99, 4.1],
    ['Planşet Xiaomi Redmi Pad 2 8GB/256GB Wi-Fi Purple', 629.99, 569.99, 31.67],
    ['Smart saat Xiaomi Redmi Watch 6 Active Sunset Orange (BHR09CYGL)', 119.99, 99.99, 5.56],
    ['Smart saat Xiaomi Redmi Watch 6 Active Matte Silver (BHR09CXGL)', 119.99, 99.99, 5.56],
    ['Smart saat Xiaomi Redmi Watch 6 Active Midnight Black (BHR09CZGL)', 119.99, 99.99, 5.56],
    ['Power Bank Xiaomi PB1033MI 33W, 1000 mAh Integrated, Blue (BHR9341GL)', 64.99, 49.99, 2.78],
    ['Adapter Xiaomi 33W Nano USB-C EU (BHR087LEU)', 29.99, 26.99, 1.5],
    ['Soyuducu Xiaomi Mijia Cross Door MRC50ESSMPAEU', 1999.99, 1799.99, 100]
  ];
  const sharedIds = {10: 'accessory-3', 11: 'accessory-4', 15: 'accessory-1'};
  const rail = page.querySelector('.pd-card-rail');
  const prev = page.querySelector('.pd-rail-prev');
  const next = page.querySelector('.pd-rail-next');

  function card(title, old, price, monthly, localImage, id) {
    return renderProductCardHtml({
      title, localImage, id,
      discount: `- ${Math.round(old - price)} ₼`,
      oldPrice: `${old.toFixed(2)} ₼`,
      currentPrice: `${price.toFixed(2)} ₼`,
      monthlyPrice: `${monthly} ₼`
    });
  }

  items.forEach(([title, old, price, monthly], i) => {
    const slide = document.createElement('div');
    slide.innerHTML = card(title, old, price, monthly, `${asset}related-${i + 1}.webp`, sharedIds[i] || `related-${i + 1}`);
    if (i >= 4 && i <= 9) {
      const meta = slide.querySelector('.ProductCard_Comments_Favoutite__ZavFl');
      const online = document.createElement('span');
      online.className = 'pd-online';
      online.textContent = 'ⓘ Yalnız onlayn sifariş';
      meta.append(online);
    }
    rail.append(slide);
  });
  page.querySelector('.pd-recent-card').innerHTML = card(
    page.querySelector('h1').textContent, 749.99, 669.99, 39.28,
    `${asset}redmi_17_black_1.webp`, '234702'
  );

  function updateArrows() {
    prev.disabled = rail.scrollLeft < 2;
    next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  }
  function move(direction) {
    const step = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
    rail.scrollBy({left: direction * step, behavior: 'smooth'});
  }
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  rail.addEventListener('scroll', updateArrows, {passive: true});
  rail.addEventListener('keydown', event => {
    if (event.target !== rail || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  new ResizeObserver(updateArrows).observe(rail);
  updateArrows();
}

function setupProductActions(page) {
  const reviews = page.querySelector('#pd-reviews');
  const reviewList = page.querySelector('.pd-local-reviews');
  const reviewForm = page.querySelector('.pd-review-form');
  const specs = page.querySelector('.pd-spec-toggle');
  const share = page.querySelector('.pd-share');
  const shareInput = share.querySelector('input');
  const toast = page.querySelector('.pd-toast');
  const lists = {cart: new Set(), compare: new Set(), wishlist: new Set()};
  const cardActions = {
    cart: '.ProductCard_ProductButtonsAddBtn__cey36',
    compare: '.ProductCard_ComparisorButton__UazQD button',
    wishlist: '.ProductCard_ProductButtonsAddToFavsBtn__uG_dr'
  };
  const actionLabels = {
    cart: ['Məhsul səbətdən çıxarıldı', 'Məhsul səbətə əlavə olundu'],
    compare: ['Məhsul müqayisə siyahısından çıxarıldı', 'Məhsul müqayisə siyahısına əlavə olundu'],
    wishlist: ['Məhsul sevimlilərdən çıxarıldı', 'Məhsul sevimlilərə əlavə olundu']
  };
  let toastTimer;

  function notify(text) {
    toast.hidden = false;
    toast.textContent = text;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2800);
  }

  Object.entries(cardActions).forEach(([action, selector]) => {
    page.querySelectorAll(selector).forEach(button => {
      button.dataset.action = action;
      button.dataset.item = button.dataset.productId;
    });
  });
  page.querySelectorAll('[data-action][data-item]').forEach(button => button.setAttribute('aria-pressed', 'false'));

  specs.addEventListener('click', () => {
    const expanded = specs.getAttribute('aria-expanded') !== 'true';
    specs.setAttribute('aria-expanded', String(expanded));
    specs.querySelector('span').textContent = expanded ? 'Kiçiltmək üçün kliklə' : 'Hamısını göstər';
    page.querySelectorAll('[data-spec-extra]').forEach(row => { row.hidden = !expanded; });
  });

  share.querySelector('.pd-sheet-close').addEventListener('click', () => share.close());
  share.addEventListener('click', event => { if (event.target === share) share.close(); });
  page.addEventListener('click', async event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const {action, item} = button.dataset;

    if (action === 'reviews') {
      reviews.open = true;
      reviews.closest('.pd-info').classList.add('pd-info-visible');
      reviews.scrollIntoView({block: 'center', behavior: 'smooth'});
    } else if (action === 'call') {
      notify('Əlaqə nömrəsi 143');
    } else if (action === 'share' || action === 'copy') {
      shareInput.value = location.href;
      try {
        await navigator.clipboard.writeText(shareInput.value);
        if (share.open) share.close();
        window.alert('Link kopyalanıb və paylaşmağa hazırdır.');
      } catch {
        if (!share.open) share.showModal();
        shareInput.select();
        if (action === 'copy' && document.execCommand('copy')) {
          share.close();
          notify('Məhsulun linki kopyalandı');
        }
      }
    } else if (lists[action]) {
      const list = lists[action];
      const add = !list.has(item);
      if (add) list.add(item);
      else list.delete(item);
      page.querySelectorAll(`[data-action="${action}"][data-item="${item}"]`).forEach(control => {
        control.setAttribute('aria-pressed', String(add));
        if (action !== 'cart') return;
        const label = control.querySelector('.ProductCard_desk__NuLZV, .pd-cart span');
        if (label) label.textContent = add ? 'Səbətdədir' : 'Səbətə əlavə et';
        const mobileLabel = control.querySelector('.ProductCard_mob__oLy9i');
        if (mobileLabel) mobileLabel.textContent = add ? 'Səbətdədir' : 'Səbətə at';
        if (control.matches('.pd-accessory button')) control.firstElementChild.textContent = add ? '✓' : '+';
      });
      window.beUpdateCounter?.(action, list.size);
      notify(actionLabels[action][Number(add)]);
    }
  });

  page.querySelector('.pd-order form').addEventListener('submit', event => {
    event.preventDefault();
    page.querySelector('.pd-purchase-sheet').close();
    notify('Sifariş forması yoxlanıldı');
  });
  reviewForm.addEventListener('submit', event => {
    event.preventDefault();
    const rating = Number(new FormData(reviewForm).get('rating'));
    const body = reviewForm.querySelector('textarea').value.trim();
    if (!body) return;
    const review = document.createElement('p');
    review.textContent = `${'★'.repeat(rating)} ${body}`;
    review.dataset.rating = rating;
    reviewList.append(review);
    reviewForm.reset();
    const ratings = [...reviewList.children].map(entry => Number(entry.dataset.rating));
    const average = ratings.reduce((sum, value) => sum + value, 0) / ratings.length;
    const [comments, stars] = page.querySelectorAll('.pd-rating button');
    comments.querySelector('span').textContent = `${ratings.length} rəy`;
    stars.lastChild.textContent = ` (${ratings.length})`;
    stars.setAttribute('aria-label', `${average.toFixed(1)} ulduz, ${ratings.length} rəy`);
    notify('Rəy əlavə olundu');
  });
}
