




'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initThemeSwitcher();
  initLanguageSelector();
  initMobileDrawer();
  initUtilityDropdown();
  initSearchInteraction();
  initActionCounters();
  initMegaMenu();
  initHeroCarousel();
  initMobileAppBanner();
  initYoutubeModal();
});

function initMobileAppBanner() {
  const closeBtn = document.getElementById('mobileAppCloseBtn');
  const banner = document.getElementById('mobileAppBanner');
  if (closeBtn && banner) {
    closeBtn.addEventListener('click', () => {
      banner.style.display = 'none';
    });
  }
}




function initThemeSwitcher() {
  const themeCheckbox = document.getElementById('themeCheckbox');
  if (!themeCheckbox) return;

  
  const savedTheme = localStorage.getItem('be_theme') || localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.setAttribute('data-theme', 'dark');
    themeCheckbox.checked = true;
  }

  themeCheckbox.addEventListener('change', () => {
    if (themeCheckbox.checked) {
      document.body.setAttribute('data-theme', 'dark');
      localStorage.setItem('be_theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.removeAttribute('data-theme');
      localStorage.setItem('be_theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  });
}




function initLanguageSelector() {
  const langWrapper = document.getElementById('langWrapper');
  const langBtn = document.getElementById('langBtn');
  const currentLang = document.getElementById('currentLang');
  const langMenu = document.getElementById('langMenu');
  const options = langMenu ? langMenu.querySelectorAll('.lang-option-btn') : [];

  if (!langBtn || !langMenu) return;

  
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = langMenu.classList.toggle('show');
    langWrapper.classList.toggle('open', isOpen);
    langBtn.setAttribute('aria-expanded', String(isOpen));
  });

  
  options.forEach(opt => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      options.forEach(o => o.classList.remove('active'));
      opt.classList.add('active');

      const selected = opt.getAttribute('data-lang') || 'AZ';
      currentLang.textContent = selected;

      langMenu.classList.remove('show');
      langWrapper.classList.remove('open');
      langBtn.setAttribute('aria-expanded', 'false');
    });
  });

  
  document.addEventListener('click', (e) => {
    if (!langWrapper.contains(e.target)) {
      langMenu.classList.remove('show');
      langWrapper.classList.remove('open');
      langBtn.setAttribute('aria-expanded', 'false');
    }
  });
}




function initMobileDrawer() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const utilityNav = document.getElementById('utilityNav');
  const drawerCloseBtn = document.getElementById('mobileDrawerClose');
  const drawerOverlay = document.getElementById('drawerOverlay');

  if (!mobileMenuBtn || !utilityNav) return;

  function openDrawer() {
    
    const megaMenu = document.getElementById('megaMenu');
    if (megaMenu && megaMenu.classList.contains('show')) {
      const catalogBtn = document.getElementById('headerCatalogBtn');
      if (catalogBtn) catalogBtn.classList.remove('active');
      const catalogOverlay = document.getElementById('catalogOverlay');
      if (catalogOverlay) catalogOverlay.classList.remove('active');
      megaMenu.classList.remove('show');
    }

    utilityNav.classList.add('open');
    utilityNav.scrollTop = 0;
    if (drawerOverlay) drawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('mobile-drawer-open');
    document.body.classList.remove('mobile-catalog-open');
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
    const burgerIcon = mobileMenuBtn.querySelector('.icon-hamburger');
    const closeIcon = mobileMenuBtn.querySelector('.icon-close');
    if (burgerIcon) burgerIcon.classList.add('hidden');
    if (closeIcon) closeIcon.classList.remove('hidden');
  }

  function closeDrawer() {
    utilityNav.classList.remove('open');
    if (drawerOverlay) drawerOverlay.classList.remove('active');
    document.body.style.overflow = '';
    document.body.classList.remove('mobile-drawer-open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    const burgerIcon = mobileMenuBtn.querySelector('.icon-hamburger');
    const closeIcon = mobileMenuBtn.querySelector('.icon-close');
    if (burgerIcon) burgerIcon.classList.remove('hidden');
    if (closeIcon) closeIcon.classList.add('hidden');
  }

  function toggleDrawer() {
    if (utilityNav.classList.contains('open')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  }

  mobileMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleDrawer();
  });
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeDrawer();
  });
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && utilityNav.classList.contains('open')) {
      closeDrawer();
    }
  });
}




function initUtilityDropdown() {
  const moreItem = document.getElementById('moreDropdownItem');
  const moreBtn = document.getElementById('moreDropdownBtn');
  if (!moreItem || !moreBtn) return;

  moreBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = moreItem.classList.toggle('open');
    moreBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    if (!moreItem.contains(e.target)) {
      moreItem.classList.remove('open');
      moreBtn.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && moreItem.classList.contains('open')) {
      moreItem.classList.remove('open');
      moreBtn.setAttribute('aria-expanded', 'false');
      moreBtn.focus();
    }
  });
}




function initSearchInteraction() {
  const searchForm = document.getElementById('searchForm');
  const searchInput = document.getElementById('searchInput');

  if (!searchForm || !searchInput) return;

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
      console.log('Search initiated for:', query);
      
    }
  });
}




function initActionCounters() {
  const state = {
    compare: 0,
    cart: 0,
    wishlist: 0
  };

  window.beUpdateCounter = function(type, count) {
    if (state[type] !== undefined) {
      state[type] = count;
      const capitalized = type.charAt(0).toUpperCase() + type.slice(1);
      const ids = [
        `${type}Count`,
        `mobile${capitalized}Count`,
        `mobileDrawer${capitalized}Count`
      ];
      ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.textContent = String(count);
          if (count > 0) {
            el.classList.add('visible');
          } else {
            el.classList.remove('visible');
          }
        }
      });
    }
  };

  
  ['compare', 'cart', 'wishlist'].forEach(type => {
    window.beUpdateCounter(type, 0);
  });
}


function readCatalogCategories() {
  return [...document.querySelectorAll('#catalogSource .catalog-source-category')].map(section => ({
    id: Number(section.dataset.id),
    title: section.querySelector('h3').textContent.trim(),
    icon: section.dataset.icon,
    subcategories: [...section.querySelectorAll('.catalog-source-group')].map(group => ({
      title: group.querySelector('h4').textContent.trim(),
      items: [...group.querySelectorAll('li')].map(item => item.textContent.trim())
    }))
  }));
}




function initMegaMenu() {
  const catalogBtn = document.getElementById('catalogBtn');
  const megaMenu = document.getElementById('megaMenu');
  const megaMenuCategories = document.getElementById('megaMenuCategories');
  const megaMenuContent = document.getElementById('megaMenuContent');
  const megaMenuCloseBtn = document.getElementById('megaMenuCloseBtn');
  const catalogOverlay = document.getElementById('catalogOverlay');
  const megaMenuWrapper = document.getElementById('megaMenuWrapper') || megaMenu;

  if (!catalogBtn || !megaMenu || !megaMenuCategories || !megaMenuContent) return;
  const BAKU_CATEGORIES = readCatalogCategories();
  if (!BAKU_CATEGORIES.length) return;

  let activeCategoryIndex = 0;

  
  const PROMO_DATA = {
    1: [ 
      {
        badge: 'Endirimli qiyməti',
        title: '18 ayadək<br>faizsiz böl',
        image: 'assets/images/megamenu/ttec_Kidi_Pro_2KSW03.png',
        tagline: 'Almağın tam zamanıdır!',

      }
    ],
    3: [ 
      {
        badge: 'Endirimli qiyməti',
        title: '18 ayadək<br>faizsiz böl',
        image: 'assets/images/megamenu/Mouse_MF160.png',
        tagline: 'Kilikin çox olsun!',

      },
      {
        badge: 'Endirimli qiyməti',
        title: '18 ayadək<br>faizsiz böl',
        image: 'assets/images/megamenu/C0CL9UA.png',
        tagline: 'Hər işə hazır!',

      }
    ],
    5: [ 
      {
        badge: 'Endirimli qiyməti',
        title: '18 ayadək<br>faizsiz böl',
        image: 'assets/images/megamenu/YWM-FO6S302W.png',
        tagline: 'Paltarlar tər-təmiz!',

      },
      {
        badge: 'Endirimli qiyməti',
        title: '18 ayadək<br>faizsiz böl',
        image: 'assets/images/megamenu/YBO-G73F845BS.png',
        tagline: 'Sobada bişər bizə də düşər!',

      }
    ],
    6: [ 
      {
        badge: 'Endirimli qiyməti',
        title: '18 ayadək<br>faizsiz böl',
        image: 'assets/images/megamenu/7211005024.png',
        tagline: 'Təmizlikdə rahat seçim',

      }
    ]
  };

  
  function renderSubcategories(category) {
    if (!category || !category.subcategories || category.subcategories.length === 0) {
      megaMenuContent.innerHTML = '<p class="text-muted">Bu kateqoriyada alt bölmə tapılmadı.</p>';
      return;
    }

    const promos = PROMO_DATA[category.id] || null;
    const hasPromo = Array.isArray(promos) && promos.length > 0;
    const colCount = hasPromo ? 3 : 4;

    const cols = Array.from({ length: colCount }, () => []);
    category.subcategories.forEach((sub, idx) => {
      const itemsHtml = (sub.items || []).map(item => `
        <li>
          <span class="subcategory-link catalog-group-link">${item}</span>
        </li>
      `).join('');

      cols[idx % colCount].push(`
        <div class="subcategory-group">
          <h4 class="subcategory-title">
            <span class="catalog-group-heading">${sub.title}</span>
          </h4>
          <ul class="subcategory-items-list">
            ${itemsHtml}
          </ul>
        </div>
      `);
    });

    const colsHtml = cols.map(c => `
      <div class="subcategories-col">
        ${c.join('')}
      </div>
    `).join('');

    let promoHtml = '';
    if (hasPromo) {
      const cardsHtml = promos.map(p => `
        <div class="catalog-promo-card">
          <img src="${p.image}" alt="Kampaniya" class="promo-card-img" loading="lazy">
        </div>
      `).join('');
      promoHtml = `<div class="catalog-promo-col">${cardsHtml}</div>`;
    }

    megaMenuContent.innerHTML = `
      <div class="subcategories-grid ${hasPromo ? 'has-promo' : 'no-promo'}">
        ${colsHtml}
      </div>
      ${promoHtml}
    `;
  }

  
  const megaMenuMobileMain = document.getElementById('megaMenuMobileMain');
  const megaMenuMobileSubpanel = document.getElementById('megaMenuMobileSubpanel');
  const megaMenuSubpanelTitle = document.getElementById('megaMenuSubpanelTitle');
  const megaMenuSubpanelBody = document.getElementById('megaMenuSubpanelBody');
  const megaMenuBackBtn = document.getElementById('megaMenuBackBtn');
  const megaMenuSubpanelCloseBtn = document.getElementById('megaMenuSubpanelCloseBtn');

  function openMobileSubpanel(cat) {
    if (!megaMenuMobileSubpanel || !megaMenuSubpanelBody) return;
    if (megaMenuSubpanelTitle) {
      megaMenuSubpanelTitle.textContent = cat.title;
    }

    let html = '';
    (cat.subcategories || []).forEach(sub => {
      html += `
        <div class="mobile-sub-card">
          <span>${sub.title}</span>
          <svg class="mobile-sub-arrow" xmlns="http://www.w3.org/2000/svg" width="6" height="10" viewBox="0 0 6 10" fill="none">
            <path d="M1 1l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      `;
    });

    megaMenuSubpanelBody.innerHTML = html;
    megaMenuSubpanelBody.scrollTop = 0;
    if (megaMenuMobileMain) megaMenuMobileMain.classList.add('slide-out');
    megaMenuMobileSubpanel.classList.add('active');
    megaMenuMobileSubpanel.setAttribute('aria-hidden', 'false');
  }

  function closeMobileSubpanel() {
    if (megaMenuMobileSubpanel) {
      megaMenuMobileSubpanel.classList.remove('active');
      megaMenuMobileSubpanel.setAttribute('aria-hidden', 'true');
    }
    if (megaMenuMobileMain) {
      megaMenuMobileMain.classList.remove('slide-out');
    }
  }

  if (megaMenuBackBtn) {
    megaMenuBackBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeMobileSubpanel();
    });
  }

  if (megaMenuSubpanelCloseBtn) {
    megaMenuSubpanelCloseBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeMenu();
    });
  }

  
  function renderCategories() {
    megaMenuCategories.innerHTML = '';

    BAKU_CATEGORIES.forEach((cat, idx) => {
      const li = document.createElement('li');
      li.className = 'category-nav-item';
      li.setAttribute('data-id', cat.id);

      li.innerHTML = `
        <button class="category-nav-btn ${idx === 0 ? 'active' : ''}" type="button" aria-expanded="false">
          <span class="category-btn-left">
            <img src="${cat.icon}" alt="" class="category-btn-icon" loading="lazy">
            <span class="category-btn-text">${cat.title}</span>
          </span>
          <svg class="category-btn-arrow" xmlns="http://www.w3.org/2000/svg" width="6" height="9" viewBox="0 0 6 9" fill="none">
            <path fill="currentColor" fill-rule="evenodd" d="M.935 8.349a1 1 0 0 1-.03-1.414L3.241 4.5.905 2.065A1 1 0 1 1 2.35.68l3 3.127a1 1 0 0 1 0 1.385l-3 3.127a1 1 0 0 1-1.414.03Z" clip-rule="evenodd"/>
          </svg>
        </button>
      `;

      const btn = li.querySelector('.category-nav-btn');

      
      let hoverTimer = null;
      li.addEventListener('mouseenter', () => {
        if (window.innerWidth > 991) {
          clearTimeout(hoverTimer);
          hoverTimer = setTimeout(() => {
            document.querySelectorAll('.category-nav-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategoryIndex = idx;
            renderSubcategories(cat);
          }, 35);
        }
      });
      li.addEventListener('mouseleave', () => {
        clearTimeout(hoverTimer);
      });

      
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (window.innerWidth <= 991) {
          
          openMobileSubpanel(cat);
        } else {
          
          document.querySelectorAll('.category-nav-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          activeCategoryIndex = idx;
          renderSubcategories(cat);
        }
      });

      megaMenuCategories.appendChild(li);
    });

    
    if (BAKU_CATEGORIES.length > 0) {
      renderSubcategories(BAKU_CATEGORIES[0]);
    }
  }

  renderCategories();

  
  function isMenuOpen() {
    return megaMenu.classList.contains('show');
  }

  function openMenu() {
    cancelMenuClose();

    
    const utilityNav = document.getElementById('utilityNav');
    if (utilityNav && utilityNav.classList.contains('open')) {
      utilityNav.classList.remove('open');
      const mobileMenuBtn = document.getElementById('mobileMenuBtn');
      if (mobileMenuBtn) {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        const burgerIcon = mobileMenuBtn.querySelector('.icon-hamburger');
        const closeIcon = mobileMenuBtn.querySelector('.icon-close');
        if (burgerIcon) burgerIcon.classList.remove('hidden');
        if (closeIcon) closeIcon.classList.add('hidden');
      }
    }

    megaMenu.classList.add('show');
    catalogBtn.classList.add('active');
    if (catalogOverlay) catalogOverlay.classList.add('active');
    catalogBtn.setAttribute('aria-expanded', 'true');

    
    if (megaMenuMobileMain) megaMenuMobileMain.scrollTop = 0;
    if (megaMenuCategories) megaMenuCategories.scrollTop = 0;
    closeMobileSubpanel();

    
    const searchPanel = document.getElementById('searchSuggestions');
    const searchContainer = document.getElementById('searchContainer');
    if (searchPanel) searchPanel.hidden = true;
    if (searchContainer) searchContainer.classList.remove('suggestions-open');

    
    if (window.innerWidth <= 991) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('mobile-catalog-open');
      document.body.classList.remove('mobile-drawer-open');
    }
  }

  function closeMenu() {
    cancelMenuClose();
    megaMenu.classList.remove('show');
    catalogBtn.classList.remove('active');
    if (catalogOverlay) catalogOverlay.classList.remove('active');
    catalogBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    document.body.classList.remove('mobile-catalog-open');
    closeMobileSubpanel();
    if (megaMenuMobileMain) megaMenuMobileMain.scrollTop = 0;
  }

  function toggleMenu() {
    if (isMenuOpen()) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  
  catalogBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  
  const mobileBottomCatalogBtn = document.getElementById('mobileBottomCatalogBtn');
  if (mobileBottomCatalogBtn) {
    mobileBottomCatalogBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });
  }

  
  
  
  let menuCloseTimer = null;
  function cancelMenuClose() {
    clearTimeout(menuCloseTimer);
  }

  function scheduleMenuClose(delay = 120) {
    if (window.innerWidth <= 991 || !isMenuOpen()) return;
    clearTimeout(menuCloseTimer);
    menuCloseTimer = setTimeout(() => {
      if (window.innerWidth > 991 && isMenuOpen()) {
        closeMenu();
      }
    }, delay);
  }

  
  megaMenuWrapper.addEventListener('mouseenter', cancelMenuClose);
  catalogBtn.addEventListener('mouseenter', cancelMenuClose);

  
  megaMenuWrapper.addEventListener('mouseleave', (e) => {
    if (window.innerWidth <= 991 || !isMenuOpen()) return;
    
    if (e && e.relatedTarget && catalogBtn.contains(e.relatedTarget)) {
      return;
    }
    scheduleMenuClose(120);
  });

  
  catalogBtn.addEventListener('mouseleave', (e) => {
    if (window.innerWidth <= 991 || !isMenuOpen()) return;
    
    if (e && e.relatedTarget && (megaMenuWrapper.contains(e.relatedTarget) || megaMenu.contains(e.relatedTarget))) {
      return;
    }
    
    scheduleMenuClose(350);
  });

  
  if (megaMenuCloseBtn) {
    megaMenuCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMenu();
    });
  }

  
  if (catalogOverlay) {
    catalogOverlay.addEventListener('click', () => {
      closeMenu();
    });
  }

  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen()) {
      closeMenu();
    }
  });

  
  document.addEventListener('click', (e) => {
    if (isMenuOpen() && !megaMenu.contains(e.target) && !catalogBtn.contains(e.target) && (!mobileBottomCatalogBtn || !mobileBottomCatalogBtn.contains(e.target))) {
      closeMenu();
    }
  });
}



function initHeroCarousel() {
  const carousel = document.getElementById('heroCarousel');
  const track = document.getElementById('heroTrack');
  if (!carousel || !track) return;
  const originals = Array.from(track.querySelectorAll('.hero-item'));
  if (!originals.length) return;
  const count = originals.length;

  const before = originals[count - 1].cloneNode(true);
  const after = originals[0].cloneNode(true);
  before.setAttribute('aria-hidden', 'true');
  after.setAttribute('aria-hidden', 'true');
  track.prepend(before);
  track.append(after);

  let position = 1;
  let timer;
  let dragging = false;
  let downX = 0;
  let delta = 0;
  let isAnimating = false;
  let safetyTimeout = null;

  const windowEl = carousel.querySelector('.hero-window');
  const measure = () => {
    const firstItem = track.querySelector('.hero-item');
    if (!firstItem) return 0;
    return firstItem.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).gap) || 0);
  };

  function move(animate = true, offset = 0) {
    track.style.transition = animate ? 'transform 480ms ease' : 'none';
    track.style.transform = `translate3d(${-position * measure() + offset}px, 0, 0)`;
  }

  function checkBounds() {
    if (position >= count + 1) {
      position = 1;
      move(false);
    } else if (position <= 0) {
      position = count;
      move(false);
    }
  }

  function next(step) {
    if (dragging) return;
    if (isAnimating) return; 

    isAnimating = true;
    position += step;
    move(true);

    clearTimeout(safetyTimeout);
    safetyTimeout = setTimeout(() => {
      checkBounds();
      isAnimating = false;
    }, 520);
  }

  track.addEventListener('transitionend', e => {
    if (e.target !== track || e.propertyName !== 'transform') return;
    clearTimeout(safetyTimeout);
    checkBounds();
    isAnimating = false;
  });

  function stop() { clearInterval(timer); }
  function start() {
    stop();
    if (!document.hidden && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timer = setInterval(() => next(1), 5000);
    }
  }

  carousel.querySelector('#heroPrev')?.addEventListener('click', (e) => {
    e.preventDefault();
    next(-1);
    start();
  });
  carousel.querySelector('#heroNext')?.addEventListener('click', (e) => {
    e.preventDefault();
    next(1);
    start();
  });

  carousel.addEventListener('mouseenter', stop);
  carousel.addEventListener('mouseleave', () => { if (!dragging) start(); });
  carousel.addEventListener('focusin', stop);
  carousel.addEventListener('focusout', e => { if (!carousel.contains(e.relatedTarget)) start(); });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  window.addEventListener('resize', () => move(false));

  windowEl.addEventListener('dragstart', e => e.preventDefault());
  windowEl.addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.target.closest('button')) return;
    dragging = true;
    downX = e.clientX;
    delta = 0;
    stop();
    windowEl.classList.add('is-dragging');
    windowEl.setPointerCapture(e.pointerId);
    move(false);
  });

  windowEl.addEventListener('pointermove', e => {
    if (!dragging) return;
    delta = e.clientX - downX;
    move(false, delta);
  });

  function finishDrag() {
    if (!dragging) return;
    dragging = false;
    windowEl.classList.remove('is-dragging');
    const threshold = Math.min(80, measure() * 0.13);
    if (Math.abs(delta) > threshold) {
      position += delta < 0 ? 1 : -1;
    }
    move(true);
    delta = 0;
    start();
  }

  windowEl.addEventListener('pointerup', finishDrag);
  windowEl.addEventListener('pointercancel', finishDrag);

  track.querySelectorAll('.hero-item').forEach(slide => {
    const img = slide.querySelector('img');
    const fallback = slide.querySelector('.hero-image-fallback');
    if (!img) return;
    img.draggable = false;
    img.addEventListener('click', e => e.preventDefault());
    if (fallback) {
      img.addEventListener('error', () => { img.hidden = true; fallback.hidden = false; });
      if (img.complete && img.naturalWidth === 0) { img.hidden = true; fallback.hidden = false; }
    }
  });

  move(false);
  start();
}


(function initCompactHeaderOnScroll() {
  const header = document.getElementById('siteHeader') || document.getElementById('header');
  if (!header) return;
  let scheduled = false;
  let isScrolled = false;
  function update() {
    const y = window.scrollY || window.pageYOffset || 0;
    
    if (!isScrolled && y >= 60) {
      isScrolled = true;
      header.classList.add('is-scrolled');
    } else if (isScrolled && y < 45) {
      isScrolled = false;
      header.classList.remove('is-scrolled');
    }
    scheduled = false;
  }
  window.addEventListener('scroll', () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
})();


(function initSearchSuggestions() {
  const input = document.getElementById('searchInput');
  const panel = document.getElementById('searchSuggestions');
  const container = document.querySelector('.search-container');
  if (!input || !panel || !container) return;

  const initialHtml = panel.innerHTML;

  function renderForQuery(q) {
    const query = (q || '').trim().toLowerCase();
    if (!query) {
      panel.innerHTML = initialHtml;
      bindSuggestButtons();
      return;
    }
    if (query.includes('iphone') || query.includes('apple')) {
      const searchIconSvg = `<svg class="search-item-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 18 19"><circle cx="8.805" cy="8.806" r="7.49" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m14.015 14.404 2.937 2.93"/></svg>`;
      panel.innerHTML = `
        <div class="search-banner-content">
          <div class="search-banner-left">
            <div class="search-suggest-group">
              <h4 class="search-suggest-title">Ən çox axtarılan</h4>
              <div class="search-suggest-list">
                <button type="button" class="search-suggest-item" data-search="Smartfon Apple iPhone 17 Pro 256GB COSMIC ORANGE">${searchIconSvg}<span>Smartfon Apple iPhone 17 Pro 256GB...</span></button>
                <button type="button" class="search-suggest-item" data-search="Smartfon Apple iPhone 17 Pro 256GB DEEP BLUE">${searchIconSvg}<span>Smartfon Apple iPhone 17 Pro 256GB DEE...</span></button>
                <button type="button" class="search-suggest-item" data-search="Smartfon Apple iPhone 17 Pro Max 256GB DEEP BLUE">${searchIconSvg}<span>Smartfon Apple iPhone 17 Pro Max 256GB...</span></button>
                <button type="button" class="search-suggest-item" data-search="Smartfon Apple iPhone 15 128GB Black">${searchIconSvg}<span>Smartfon Apple iPhone 15 128GB Black</span></button>
              </div>
            </div>
            <div class="search-suggest-group">
              <h4 class="search-suggest-title">Kateqoriyalar</h4>
              <div class="search-suggest-list">
                <button type="button" class="search-suggest-item" data-search="Smartfonlar">${searchIconSvg}<span>Smartfonlar</span></button>
                <button type="button" class="search-suggest-item" data-search="Telefon üçün keyslər">${searchIconSvg}<span>Telefon üçün keyslər</span></button>
                <button type="button" class="search-suggest-item" data-search="Ekran qoruyucuları və plyonkalar">${searchIconSvg}<span>Ekran qoruyucuları və plyonkalar</span></button>
              </div>
            </div>
          </div>
          <div class="search-banner-right">
            <div class="search-products-card">
              <h4 class="search-suggest-title">Məhsullar</h4>
              <div class="search-products-list">
                <div class="search-product-item">
                  <div class="search-product-thumb"><img src="assets/images/search/pro_glacier2.webp" alt="Smartfon Apple iPhone Duo 2T"></div>
                  <div class="search-product-info">
                    <div class="search-product-meta">
                      <span class="search-product-cat">Smartfonlar</span>
                      <span class="search-product-name">Smartfon Apple iPhone Duo 2T...</span>
                    </div>
                    <div class="search-product-pricing">
                      <span class="search-product-oldprice">9699.99 ₼</span>
                      <span class="search-product-price">9199.99 ₼</span>
                    </div>
                  </div>
                </div>
                <div class="search-product-item">
                  <div class="search-product-thumb"><img src="assets/images/search/pro_glacier2.webp" alt="Smartfon Apple iPhone Duo 2T"></div>
                  <div class="search-product-info">
                    <div class="search-product-meta">
                      <span class="search-product-cat">Smartfonlar</span>
                      <span class="search-product-name">Smartfon Apple iPhone Duo 2T...</span>
                    </div>
                    <div class="search-product-pricing">
                      <span class="search-product-oldprice">9699.99 ₼</span>
                      <span class="search-product-price">9199.99 ₼</span>
                    </div>
                  </div>
                </div>
                <div class="search-product-item">
                  <div class="search-product-thumb"><img src="assets/images/products/product-5.webp" alt="Smartfon Apple iPhone 16e"></div>
                  <div class="search-product-info">
                    <div class="search-product-meta">
                      <span class="search-product-cat">Smartfonlar</span>
                      <span class="search-product-name">Smartfon Apple iPhone 16e...</span>
                    </div>
                    <div class="search-product-pricing">
                      <span class="search-product-oldprice">2299.99 ₼</span>
                      <span class="search-product-price">2099.99 ₼</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="search-banner-promo">
              <span aria-label="Dəli-dolu endirim kampaniyası">
                <img src="assets/images/search/411x164-deli-dolu.webp" alt="Dəli-dolu endirim kampaniyası">
              </span>
            </div>
          </div>
        </div>
      `;
      bindSuggestButtons();
    }
  }

  function bindSuggestButtons() {
    panel.querySelectorAll('[data-search]').forEach(btn => btn.addEventListener('click', (e) => {
      e.stopPropagation();
      input.value = btn.dataset.search;
      renderForQuery(input.value);
      input.focus();
    }));
  }

  const open = () => {
    panel.hidden = false;
    container.classList.add('suggestions-open');
    document.body.classList.add('search-suggestions-open');
    renderForQuery(input.value);
    const catBtn = document.getElementById('catalogBtn');
    if (catBtn && catBtn.classList.contains('active')) {
      catBtn.click();
    }
  };

  const close = () => {
    panel.hidden = true;
    container.classList.remove('suggestions-open');
    document.body.classList.remove('search-suggestions-open');
  };

  input.addEventListener('focus', open);
  input.addEventListener('click', open);
  input.addEventListener('input', () => {
    if (panel.hidden) open();
    else renderForQuery(input.value);
  });

  bindSuggestButtons();

  document.addEventListener('click', e => {
    if (!container.contains(e.target)) close();
  });

  document.addEventListener('pointerdown', e => {
    if (!container.contains(e.target)) close();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      close();
      input.blur();
    }
  });
})();





const BAKU_EVENT_PRODUCTS = {"Payızda fürsətlər əsir!":[{"id":"event-0","title":"Planşet Apple iPad Air 11-inch M4 128GB Wi-Fi Space Gray (2026)","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Plan%C5%9Fet_Apple_iPad_Air_11-inch_M4_128GB_Wi-Fi_Space_Gray_2026.webp","discount":"- 100 ₼","currentPrice":"2159.99 ₼","oldPrice":"2259.99 ₼","month":"18 ay","monthlyPrice":"120 ₼","localImage":"assets/images/event_products/Pay_zda_f_rs_tl_r__sir__1.webp"},{"id":"event-1","title":"Simsiz qulaqlıq Apple AirPods 4 with Active Noise Cancellation (MXP93ZE/A)","imgSrc":"https://media.bakuelectronics.az/media/inventImages/simsiz-qulaqlq-apple-airpods-4-with-active-noise-cancellation-mxp93zea_1.webp","discount":"- 150 ₼","currentPrice":"409.99 ₼","oldPrice":"559.99 ₼","month":"18 ay","monthlyPrice":"24.04 ₼","localImage":"assets/images/event_products/Pay_zda_f_rs_tl_r__sir__2.webp"},{"id":"event-2","title":"Planşet HONOR Pad X7 4GB/64GB Wi-Fi, Space Gray","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Plan%C5%9Fet_HONOR_Pad_X7_4GB64GB_Wi-Fi_Space_Gray_11.webp","discount":"- 20 ₼","currentPrice":"259.99 ₼","oldPrice":"279.99 ₼","month":"18 ay","monthlyPrice":"14.44 ₼","localImage":"assets/images/event_products/Pay_zda_f_rs_tl_r__sir__3.webp"},{"id":"event-3","title":"Notbuk ASUS TUF Gaming FA608UHI-TU156 /16-inch/Ryzen 7 260/16GB/1TB/RTX 5050 8GB (90NR0KS1-M00BK0)","imgSrc":"https://media.bakuelectronics.az/media/inventImages/ASUS_TUFFA608UHI-TU156_90NR0KS1-M00BK0_1.webp","discount":"- 600 ₼","currentPrice":"2899.99 ₼","oldPrice":"3499.99 ₼","month":"18 ay","monthlyPrice":"161.11 ₼","localImage":"assets/images/event_products/Pay_zda_f_rs_tl_r__sir__4.webp"},{"id":"event-4","title":"Simsiz qulaqlıq SONY WH-CH520 BLUE","imgSrc":"https://media.bakuelectronics.az/media/inventImages/simsiz-qulaqlq-sony-wh-ch520-blue_1.webp","discount":"- 40 ₼","currentPrice":"69.99 ₼","oldPrice":"109.99 ₼","month":"18 ay","monthlyPrice":"4.1 ₼","localImage":"assets/images/event_products/Pay_zda_f_rs_tl_r__sir__5.webp"},{"id":"event-5","title":"Smartfon Xiaomi Redmi 17 4GB/256GB Black","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Smartfon_Xiaomi_Redmi_17_4GB256GB_Black_1.webp","discount":"- 80 ₼","currentPrice":"569.99 ₼","oldPrice":"649.99 ₼","month":"18 ay","monthlyPrice":"31.67 ₼","localImage":"assets/images/event_products/Pay_zda_f_rs_tl_r__sir__6.webp"},{"id":"event-6","title":"Notbuk Lenovo IdeaPad Slim 3 15IRH10/15.3\" WUXGA (1920X1200)IPS/I7-13620H/16GB/512GB SSD/FREEDOS/GREY (83K10032RK)","imgSrc":"https://media.bakuelectronics.az/media/inventImages/83K10032RK_1.webp","discount":"- 400 ₼","currentPrice":"1699.99 ₼","oldPrice":"2099.99 ₼","month":"18 ay","monthlyPrice":"94.44 ₼","localImage":"assets/images/event_products/Pay_zda_f_rs_tl_r__sir__7.webp"},{"id":"event-7","title":"Smartfon Apple iPhone 17 Pro 256GB COSMIC ORANGE","imgSrc":"https://media.bakuelectronics.az/media/inventImages/inventImages/iPhone_17_Pro_Cosmic_Orange_1.webp","discount":"- 480 ₼","currentPrice":"3119.99 ₼","oldPrice":"3599.99 ₼","month":"18 ay","monthlyPrice":"182.92 ₼","localImage":"assets/images/event_products/Pay_zda_f_rs_tl_r__sir__8.webp"}],"Smartfonlar":[{"id":"event-0","title":"Smartfon HONOR 600 8GB/256GB Black","imgSrc":"https://media.bakuelectronics.az/media/inventImages/TELEFON_HONOR_600_8256GB_BLACK_1.webp","discount":"- 170 ₼","currentPrice":"1429.99 ₼","oldPrice":"1599.99 ₼","month":"18 ay","monthlyPrice":"79.44 ₼","localImage":"assets/images/event_products/Smartfonlar_1.webp"},{"id":"event-1","title":"Smartfon Xiaomi Redmi 17 4GB/256GB Black","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Smartfon_Xiaomi_Redmi_17_4GB256GB_Black_1.webp","discount":"- 80 ₼","currentPrice":"569.99 ₼","oldPrice":"649.99 ₼","month":"18 ay","monthlyPrice":"31.67 ₼","localImage":"assets/images/event_products/Smartfonlar_2.webp"},{"id":"event-2","title":"Smartfon Samsung Galaxy S26 FE 8GB/256 Black (S741)","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Smartfon_Samsung_Galaxy_S26_FE_8GB256_Black_S741_7.webp","discount":"- 100 ₼","currentPrice":"1799.99 ₼","oldPrice":"1899.99 ₼","month":"18 ay","monthlyPrice":"100 ₼","localImage":"assets/images/event_products/Smartfonlar_3.webp"},{"id":"event-3","title":"Smartfon Apple iPhone 17 Pro 256GB COSMIC ORANGE","imgSrc":"https://media.bakuelectronics.az/media/inventImages/inventImages/iPhone_17_Pro_Cosmic_Orange_1.webp","discount":"- 480 ₼","currentPrice":"3119.99 ₼","oldPrice":"3599.99 ₼","month":"18 ay","monthlyPrice":"182.92 ₼","localImage":"assets/images/event_products/Smartfonlar_4.webp"},{"id":"event-4","title":"Smartfon Redmi Note 17 4GB/128GB Dark Night","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Smartfon_Redmi_Note_17_4GB128GB_Dark_Night_7.webp","discount":"- 120 ₼","currentPrice":"529.99 ₼","oldPrice":"649.99 ₼","month":"18 ay","monthlyPrice":"31.07 ₼","localImage":"assets/images/event_products/Smartfonlar_5.webp"},{"id":"event-5","title":"Smartfon HONOR X9D 8Gb/256GB Forest Green","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Smartfon_HONOR_X9D_8Gb256GB_Forest_Green_1.webp","discount":"- 100 ₼","currentPrice":"999.99 ₼","oldPrice":"1099.99 ₼","month":"18 ay","monthlyPrice":"55.56 ₼","localImage":"assets/images/event_products/Smartfonlar_6.webp"},{"id":"event-6","title":"Smartfon Samsung Galaxy A57 8GB/128GB Gray (A576)","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Samsung_Galaxy_A57_8GB128GB_Gray_A576.webp","discount":"- 280 ₼","currentPrice":"999.99 ₼","oldPrice":"1279.99 ₼","month":"18 ay","monthlyPrice":"55.56 ₼","localImage":"assets/images/event_products/Smartfonlar_7.webp"},{"id":"event-7","title":"Smartfon Apple iPhone 17 Pro Max 256GB DEEP BLUE","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Apple_iPhone_17_Pro_Max_DEEP_BLUE_1.webp","discount":"- 480 ₼","currentPrice":"3419.99 ₼","oldPrice":"3899.99 ₼","month":"18 ay","monthlyPrice":"200.51 ₼","localImage":"assets/images/event_products/Smartfonlar_8.webp"}],"Notbuklar":[{"id":"event-0","title":"Notbuk Lenovo IdeaPad Slim 3 15IRH10/15.3\" WUXGA (1920X1200)IPS/I7-13620H/16GB/512GB SSD/FREEDOS/GREY (83K10032RK)","imgSrc":"https://media.bakuelectronics.az/media/inventImages/83K10032RK_1.webp","discount":"- 400 ₼","currentPrice":"1699.99 ₼","oldPrice":"2099.99 ₼","month":"18 ay","monthlyPrice":"94.44 ₼","localImage":"assets/images/event_products/Notbuklar_1.webp"},{"id":"event-1","title":"Notbuk HP 250R G9 /15.6- inch/ CORE 5-120U/8GB/512GB/FHD/Silver (B39ZCAT)","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Notbuk_HP_250R_G9_B39ZCAT_1.webp","discount":"- 300 ₼","currentPrice":"1299.99 ₼","oldPrice":"1599.99 ₼","month":"18 ay","monthlyPrice":"72.22 ₼","localImage":"assets/images/event_products/Notbuklar_2.webp"},{"id":"event-2","title":"Notbuk Acer Aspire Lite 15 AL15-45P/RYZEN 7 5825U/16GB/512GB SSD/15.6\" FHD/STEEL GRAY (NX.DLQER.001)","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Aspire_Lite_15_15_15_AL15-45PPFHDSTEEL_GRAY_NX.DLQER.webp","discount":"- 200 ₼","currentPrice":"1599.99 ₼","oldPrice":"1799.99 ₼","month":"18 ay","monthlyPrice":"88.89 ₼","localImage":"assets/images/event_products/Notbuklar_3.webp"},{"id":"event-3","title":"Notbuk ASUS TUF Gaming FA608UHI-TU156 /16-inch/Ryzen 7 260/16GB/1TB/RTX 5050 8GB (90NR0KS1-M00BK0)","imgSrc":"https://media.bakuelectronics.az/media/inventImages/ASUS_TUFFA608UHI-TU156_90NR0KS1-M00BK0_1.webp","discount":"- 600 ₼","currentPrice":"2899.99 ₼","oldPrice":"3499.99 ₼","month":"18 ay","monthlyPrice":"161.11 ₼","localImage":"assets/images/event_products/Notbuklar_4.webp"},{"id":"event-4","title":"Notbuk Dell Pro 15 Essential PV15250/CORE 3 100U/8GB/512GB/15.6\" (PV15250-RPLU-004-P-UBU-AZ)","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Notbuk_Dell__Pro_15_Essential__PV15250CORE_3_100U_4.webp","discount":"- 400 ₼","currentPrice":"899.99 ₼","oldPrice":"1299.99 ₼","month":"18 ay","monthlyPrice":"50 ₼","localImage":"assets/images/event_products/Notbuklar_5.webp"},{"id":"event-5","title":"Notbuk Lenovo LOQ Essential 15ARP10 15.6- inch/ R7 170/16GB/ 512GB SSD/FHD/RTX4050 6GB/ FREEDOS/Luna Grey (83S000BRRK)","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Lenovo_LOQ_Essential_15ARP10_83S000BRRK_14.webp","discount":"- 600 ₼","currentPrice":"2899.99 ₼","oldPrice":"3499.99 ₼","month":"18 ay","monthlyPrice":"161.11 ₼","localImage":"assets/images/event_products/Notbuklar_6.webp"},{"id":"event-6","title":"Smartfon Samsung Galaxy S26 FE 8GB/512GB Black (S741)","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Smartfon_Samsung_Galaxy_S26_FE_8GB512GB_Black_S741_2.webp","discount":"- 150 ₼","currentPrice":"2199.99 ₼","oldPrice":"2349.99 ₼","month":"18 ay","monthlyPrice":"122.22 ₼","localImage":"assets/images/event_products/Notbuklar_7.webp"},{"id":"event-7","title":"Notbuk Lenovo IdeaPad Slim 3 / Ryzen 5-5625U/8GB/512GB SSD/AMD RADEON GRAPHICS/15.6\"/DOS/Arctic Grey (82XM0116IN)","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Notbuk_Lenovo_IdeaPad_Slim_3__Ryzen_5-82XM0116IN.webp","discount":"- 300 ₼","currentPrice":"999.99 ₼","oldPrice":"1299.99 ₼","month":"18 ay","monthlyPrice":"55.56 ₼","localImage":"assets/images/event_products/Notbuklar_8.webp"}],"Planşetlər":[{"id":"event-0","title":"Planşet Xiaomi Redmi PAD 2 9.7 4GB/64GB Wi-Fi ,Grey","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Xiaomi_Redmi_PAD_2_9.7_4GB64GB_1.webp","discount":"- 180 ₼","currentPrice":"299.99 ₼","oldPrice":"479.99 ₼","month":"18 ay","monthlyPrice":"17.59 ₼","localImage":"assets/images/event_products/Plan_etl_r_1.webp"},{"id":"event-1","title":"Planşet HUAWEI MatePad SE 11 4GB/128GB Wi-Fi Nebula Gray","imgSrc":"https://media.bakuelectronics.az/media/inventImages/HUAWEI_MatePad_SE_11_4GB128GB_Wi-Fi_Nebula_Gray_12.webp","discount":"- 150 ₼","currentPrice":"399.99 ₼","oldPrice":"549.99 ₼","month":"18 ay","monthlyPrice":"22.22 ₼","localImage":"assets/images/event_products/Plan_etl_r_2.webp"},{"id":"event-2","title":"Planşet HONOR Pad X7 4GB/64GB Wi-Fi, Space Gray","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Plan%C5%9Fet_HONOR_Pad_X7_4GB64GB_Wi-Fi_Space_Gray_11.webp","discount":"- 20 ₼","currentPrice":"259.99 ₼","oldPrice":"279.99 ₼","month":"18 ay","monthlyPrice":"14.44 ₼","localImage":"assets/images/event_products/Plan_etl_r_3.webp"},{"id":"event-3","title":"Planşet Lenovo Tab Idea 8GB/128GB Wi-Fi, Grey (TB336FU)","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Lenovo_Tab_Idea_8GB128GB_Wi-Fi_Grey__Pen_TB336FU_2.webp","discount":"- 120 ₼","currentPrice":"599.99 ₼","oldPrice":"719.99 ₼","month":"18 ay","monthlyPrice":"33.33 ₼","localImage":"assets/images/event_products/Plan_etl_r_4.webp"},{"id":"event-4","title":"Planşet Apple iPad Air 11-inch M4 128GB Wi-Fi Space Gray (2026)","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Plan%C5%9Fet_Apple_iPad_Air_11-inch_M4_128GB_Wi-Fi_Space_Gray_2026.webp","discount":"- 100 ₼","currentPrice":"2159.99 ₼","oldPrice":"2259.99 ₼","month":"18 ay","monthlyPrice":"120 ₼","localImage":"assets/images/event_products/Plan_etl_r_5.webp"},{"id":"event-5","title":"Planşet Apple iPad 11-inch Wi-Fi 512GB Silver 2025","imgSrc":"https://media.bakuelectronics.az/media/inventImages/iPad_11-inch_Wi-Fi_512GB_Silver_2025_2.webp","discount":"- 100 ₼","currentPrice":"2099.99 ₼","oldPrice":"2199.99 ₼","month":"18 ay","monthlyPrice":"116.67 ₼","localImage":"assets/images/event_products/Plan_etl_r_6.webp"},{"id":"event-6","title":"Planşet Lenovo Yoga Tab 11 TB710 8GB/256GB Wi-Fi, Grey + Pen (TB710FU))","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Plan%C5%9Fet_Lenovo_Yoga_Tab_11_TB710_1.webp","discount":"- 160 ₼","currentPrice":"1339.99 ₼","oldPrice":"1499.99 ₼","month":"18 ay","monthlyPrice":"74.44 ₼","localImage":"assets/images/event_products/Plan_etl_r_7.webp"},{"id":"event-7","title":"Planşet Lenovo Idea Tab 8GB/256GB Grey + Pen","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Plan%C5%9Fet_Lenovo_Idea_Tab_8GB256GB_GREY__PEN_1.webp","discount":"- 100 ₼","currentPrice":"729.99 ₼","oldPrice":"829.99 ₼","month":"18 ay","monthlyPrice":"40.56 ₼","localImage":"assets/images/event_products/Plan_etl_r_8.webp"}],"Robot tozsoranlar":[{"id":"event-0","title":"Robot tozsoran Roborock Saros 10, Black","imgSrc":"https://media.bakuelectronics.az/media/inventImages/roborock.webp","discount":"- 850 ₼","currentPrice":"3149.99 ₼","oldPrice":"3999.99 ₼","month":"18 ay","monthlyPrice":"175 ₼","localImage":"assets/images/event_products/Robot_tozsoranlar_1.webp"},{"id":"event-1","title":"Robot tozsoran Mova S70 Ultra Roller, White (RLZ52EE/White)","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Robot_tozsoran_Mova_S70_Ultra_Roller_White_RLZ52EE_8.webp","discount":"- 630 ₼","currentPrice":"2109.99 ₼","oldPrice":"2739.99 ₼","month":"18 ay","monthlyPrice":"123.7 ₼","localImage":"assets/images/event_products/Robot_tozsoranlar_2.webp"},{"id":"event-2","title":"Robot tozsoran Roborock Qrevo L, Black","imgSrc":"https://media.bakuelectronics.az/media/inventImages/ROBOT_TOZSORAN_ROBOROCK_Qrevo_L_Black_12.webp","discount":"- 300 ₼","currentPrice":"1149.99 ₼","oldPrice":"1449.99 ₼","month":"18 ay","monthlyPrice":"63.89 ₼","localImage":"assets/images/event_products/Robot_tozsoranlar_3.webp"},{"id":"event-3","title":"Robot tozsoran Roborock Saros 10, White","imgSrc":"https://media.bakuelectronics.az/media/inventImages/hite.webp","discount":"- 850 ₼","currentPrice":"3149.99 ₼","oldPrice":"3999.99 ₼","month":"18 ay","monthlyPrice":"175 ₼","localImage":"assets/images/event_products/Robot_tozsoranlar_4.webp"},{"id":"event-4","title":"Robot tozsoran Ecovacs DEEBOT T30C, White","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Robot_tozsoran_ECOVACS_DEEBOT_T30C_White__5.webp","discount":"- 1500 ₼","currentPrice":"999.99 ₼","oldPrice":"2499.99 ₼","month":"18 ay","monthlyPrice":"55.56 ₼","localImage":"assets/images/event_products/Robot_tozsoranlar_5.webp"},{"id":"event-5","title":"Robot tozsoran Xiaomi Vacuum H50 Pro","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Robot_tozsoran_Xiaomi_Vacuum_H50_Pro_1.webp","discount":"- 1350 ₼","currentPrice":"1149.99 ₼","oldPrice":"2499.99 ₼","month":"18 ay","monthlyPrice":"63.89 ₼","localImage":"assets/images/event_products/Robot_tozsoranlar_6.webp"},{"id":"event-6","title":"Robot tozsoran Ecovacs DEEBOT T50 Pro OMNI, Black","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Robot_tozsoran_ECOVACS__DEEBOT_T50_Pro_OMNI_Black__2.webp","discount":"- 1550 ₼","currentPrice":"1049.99 ₼","oldPrice":"2599.99 ₼","month":"18 ay","monthlyPrice":"58.33 ₼","localImage":"assets/images/event_products/Robot_tozsoranlar_7.webp"},{"id":"event-7","title":"Robot tozsoran Roborock Qrevo Curv 2 Flow","imgSrc":"https://media.bakuelectronics.az/media/inventImages/Roborock_Qrevo_Curv2_Flow_3.webp","discount":"- 650 ₼","currentPrice":"2349.99 ₼","oldPrice":"2999.99 ₼","month":"18 ay","monthlyPrice":"130.56 ₼","localImage":"assets/images/event_products/Robot_tozsoranlar_8.webp"}]};

function renderProductCardHtml(p, idx) {
  const id = p.id || ('event-' + idx);
  const title = p.title || 'Məhsul';
  const img = p.localImage || p.imgSrc || 'assets/images/products/minsk-d4-125-grey_EnzHtyO.webp';
  const discountHtml = p.discount ? '<span>' + p.discount + '</span>' : '';
  const oldPrice = p.oldPrice || '';
  const price = p.currentPrice || '99.99 ₼';
  const month = p.month || '18 ay';
  const monthly = p.monthlyPrice || '5.55 ₼';
  
  return `
    <div class="ProductCard_Product__3nHrM" data-product-id="${id}">
      <div class="ProductCard_ProductImg__tI3TV">
        <div class="ProductCard_ProductImgLink">
          <div class="lazyImage_container__tnesQ"><img src="${img}" alt="${title}" class="product-card-img" loading="lazy"></div>
        </div>
        <div class="ProductCard_Buttons__ENrtP">
          <div class="ProductCard_Discount__lImDY">${discountHtml}</div>
          <div class="ProductCard_ComparisorButton__UazQD">
            <button type="button" class="ProductCard_ButtonsBtn__gkA8n" aria-label="Müqayisə et" data-product-id="${id}"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 26 25" fill="none"><path d="M6.45443 16.25C4.62109 16.25 3.12109 14.6429 3.12109 12.6786C3.12109 11.0714 5.28776 5.44643 5.70443 4.28571C5.78776 3.92857 6.12109 3.75 6.45443 3.75C6.78776 3.75 7.12109 3.92857 7.20443 4.28571C7.62109 5.44643 9.78776 11.0714 9.78776 12.6786C9.78776 14.6429 8.28776 16.25 6.45443 16.25ZM6.45443 7.05357C5.62109 9.46429 4.78776 11.9643 4.78776 12.6786C4.78776 13.6607 5.53776 14.4643 6.45443 14.4643C7.37109 14.4643 8.12109 13.6607 8.12109 12.6786C8.12109 11.9643 7.28776 9.46429 6.45443 7.05357ZM19.7878 16.25C17.9544 16.25 16.4544 14.6429 16.4544 12.6786C16.4544 11.0714 18.6211 5.44643 19.0378 4.28571C19.1211 3.92857 19.4544 3.75 19.7878 3.75C20.1211 3.75 20.4544 3.92857 20.5378 4.28571C20.9544 5.44643 23.1211 11.0714 23.1211 12.6786C23.1211 14.6429 21.6211 16.25 19.7878 16.25ZM19.7878 7.05357C18.9544 9.375 18.1211 11.9643 18.1211 12.6786C18.1211 13.6607 18.8711 14.4643 19.7878 14.4643C20.7044 14.4643 21.4544 13.6607 21.4544 12.6786C21.4544 11.9643 20.6211 9.46429 19.7878 7.05357Z" fill="currentColor"/><path d="M19.7878 5.875H6.45443C5.95443 5.875 5.62109 5.45 5.62109 4.8125C5.62109 4.175 5.95443 3.75 6.45443 3.75H19.7878C20.2878 3.75 20.6211 4.175 20.6211 4.8125C20.6211 5.45 20.2878 5.875 19.7878 5.875Z" fill="currentColor"/><path d="M12.9336 21.25C12.2961 21.25 11.8711 20.9 11.8711 20.375V4.625C11.8711 4.1 12.2961 3.75 12.9336 3.75C13.5711 3.75 13.9961 4.1 13.9961 4.625V20.375C13.9961 20.9 13.5711 21.25 12.9336 21.25Z" fill="currentColor"/></svg></button>
          </div>
        </div>
      </div>
      <div class="ProductCard_ProductCenter__V4YXl">
        <div class="ProductCard_Comments_Favoutite__ZavFl">
          <span class="rating-star-box"><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6L12 2z"/></svg><span>0</span></span>
          <span class="rating-reviews-box"><svg width="13" height="13" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="7" fill="#ea2427" fill-opacity="0.35"/><circle cx="4.3" cy="7" r="0.9" fill="#fff"/><circle cx="7" cy="7" r="0.9" fill="#fff"/><circle cx="9.7" cy="7" r="0.9" fill="#fff"/></svg><span>0 rəy</span></span>
        </div>
        <h4 class="ProductCard_ProductTitle___frc_">${title}</h4>
      </div>
      <div class="ProductCard_ProductFooter__hvUZ4">
        <div class="ProductCard_ProductPrice__3bnNk">
          <div class="ProductCard_ProductPriceLeft__EzBXi">
            <span class="ProductCard_DiscountPrice__6_q_E">${oldPrice}</span>
            <span class="ProductCard_OriginalPrice___qWZ1">${price}</span>
          </div>
          <div class="ProductCard_ProductPriceRight__8AsRD">
            <span class="ProductCard_month__ndzgM">${month}</span>
            <span class="ProductCard_monthlyPrice__GDVkv">${monthly}</span>
          </div>
        </div>
        <div class="ProductCard_ProductButtons__lYM_G">
          <button type="button" class="ProductCard_ProductButtonsAddBtn__cey36" data-product-id="${id}"><svg class="cart-btn-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 26 25" fill="none"><path d="M3.62061 3.38533L5.78727 3.76033L6.7904 15.7114C6.87061 16.6874 7.68623 17.4364 8.6654 17.4332H20.0289C20.9633 17.4353 21.756 16.7478 21.8883 15.8228L22.8769 8.99158C22.9873 8.22804 22.4571 7.51971 21.6946 7.40929C21.6279 7.39991 6.13519 7.39471 6.13519 7.39471" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8.2" cy="21.6" r="1.5" fill="currentColor"/><circle cx="20" cy="21.6" r="1.5" fill="currentColor"/></svg><span class="ProductCard_desk__NuLZV">Səbətə əlavə et</span><span class="ProductCard_mob__oLy9i">Səbətə at</span></button>
          <button type="button" class="ProductCard_ProductButtonsAddToFavsBtn__uG_dr" aria-label="Sevimlilərə əlavə et" data-product-id="${id}"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 26 25" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M3.8942 12.0816C2.77649 8.59201 4.08274 4.60347 7.74628 3.42326C9.67336 2.80138 11.8004 3.16805 13.4025 4.37326C14.9182 3.20138 17.1234 2.80555 19.0484 3.42326C22.7119 4.60347 24.0265 8.59201 22.9098 12.0816C21.1702 17.6128 13.4025 21.8733 13.4025 21.8733C13.4025 21.8733 5.69211 17.6774 3.8942 12.0816Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        </div>
      </div>
    </div>`;
}


(function initProductEventTabs() {
  const tabItems = document.querySelectorAll('#eventTabsList li');
  const container = document.getElementById('eventProductsContainer');

  tabItems.forEach(li => {
    const btn = li.querySelector('button');
    if (!btn) return;

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      tabItems.forEach(item => item.classList.remove('ProductEvent_ActiveLink__7n5_A'));
      li.classList.add('ProductEvent_ActiveLink__7n5_A');

      const tabName = li.dataset.tabName || btn.innerText.trim();
      const products = BAKU_EVENT_PRODUCTS[tabName] || [];

      if (container && products.length > 0) {
        container.innerHTML = products.map((p, i) => renderProductCardHtml(p, i + 200)).join('');
      }
    });
  });
})();


document.getElementById('beNewsletterForm')?.addEventListener('submit', function (event) {
  event.preventDefault();
  const feedback = document.getElementById('beNewsletterFeedback');
  if (feedback) feedback.textContent = 'Bu demo versiyada abunəlik göndərilmir.';
});






(function() {

function initBrandCarousel() {
  const section = document.getElementById('brandSection') || document.querySelector('.BrandList_BrandList__hmKQy');
  const track = document.getElementById('brandTrack') || (section && section.querySelector('.BrandList_Track'));
  if (!section || !track) return;
  if (track.dataset.carouselReady === 'true') return;
  track.dataset.carouselReady = 'true';

  const origItems = Array.from(track.querySelectorAll('.BrandList_Item:not([data-brand-clone])'));
  const count = origItems.length;
  if (count === 0) return;

  
  const fragBefore = document.createDocumentFragment();
  const fragAfter = document.createDocumentFragment();
  origItems.forEach((item) => {
    const origImg = item.querySelector('img');
    if (origImg) {
      origImg.removeAttribute('loading');
      if (!item.getAttribute('data-brand') && origImg.alt) {
        item.setAttribute('data-brand', origImg.alt);
      }
    }
    const cloneBefore = item.cloneNode(true);
    cloneBefore.setAttribute('data-brand-clone', 'before');
    cloneBefore.setAttribute('aria-hidden', 'true');
    fragBefore.appendChild(cloneBefore);

    const cloneAfter = item.cloneNode(true);
    cloneAfter.setAttribute('data-brand-clone', 'after');
    cloneAfter.setAttribute('aria-hidden', 'true');
    fragAfter.appendChild(cloneAfter);
  });
  track.insertBefore(fragBefore, track.firstChild);
  track.appendChild(fragAfter);

  const TRANSITION_MS = 1200;
  const AUTOPLAY_DELAY_MS = 2000;

  let currentIndex = count; 
  let isTransitioning = false;
  let isHovered = false;
  let isDragging = false;
  let dragStartX = 0;
  let dragDeltaX = 0;
  let autoplayTimer = null;
  let transitionFallbackTimer = null;

  function getMetrics() {
    const isMobile = window.innerWidth <= 991;
    const cardWidth = isMobile ? 132 : 218;
    const gap = isMobile ? 10 : 30;
    const step = cardWidth + gap;
    const initialOffset = isMobile ? -36 : -130;
    return { cardWidth, gap, step, initialOffset };
  }

  function getTranslateX(index, extraDelta = 0) {
    const { step, initialOffset } = getMetrics();
    return initialOffset - index * step + extraDelta;
  }

  function setTrackTransform(index, animate = true, durationMs = TRANSITION_MS, extraDelta = 0) {
    if (animate) {
      track.style.transition = `transform ${durationMs}ms ease`;
    } else {
      track.style.transition = 'none';
    }
    const tx = getTranslateX(index, extraDelta);
    track.style.transform = `translate3d(${tx}px, 0px, 0px)`;
  }

  function normalizeLoopPosition() {
    let wrapped = false;
    while (currentIndex >= count * 2) {
      currentIndex -= count;
      wrapped = true;
    }
    while (currentIndex < count) {
      currentIndex += count;
      wrapped = true;
    }
    if (wrapped) {
      setTrackTransform(currentIndex, false);
      void track.offsetWidth; 
    }
  }

  function clearTimers() {
    if (autoplayTimer) {
      clearTimeout(autoplayTimer);
      autoplayTimer = null;
    }
    if (transitionFallbackTimer) {
      clearTimeout(transitionFallbackTimer);
      transitionFallbackTimer = null;
    }
  }

  function scheduleNextStep(delay = AUTOPLAY_DELAY_MS) {
    if (autoplayTimer) clearTimeout(autoplayTimer);
    if (isHovered || isDragging || document.hidden) return;
    autoplayTimer = setTimeout(() => {
      stepForward();
    }, delay);
  }

  function onSlideTransitionComplete() {
    if (transitionFallbackTimer) {
      clearTimeout(transitionFallbackTimer);
      transitionFallbackTimer = null;
    }
    isTransitioning = false;
    normalizeLoopPosition();
    scheduleNextStep(AUTOPLAY_DELAY_MS);
  }

  function stepForward() {
    if (isHovered || isDragging || document.hidden) return;
    if (isTransitioning) {
      onSlideTransitionComplete();
    }
    normalizeLoopPosition();
    isTransitioning = true;
    currentIndex += 1;
    setTrackTransform(currentIndex, true, TRANSITION_MS);
    if (transitionFallbackTimer) clearTimeout(transitionFallbackTimer);
    transitionFallbackTimer = setTimeout(onSlideTransitionComplete, TRANSITION_MS + 60);
  }

  track.addEventListener('transitionend', (e) => {
    if (e.target !== track || e.propertyName !== 'transform') return;
    onSlideTransitionComplete();
  });

  
  section.addEventListener('mouseenter', () => {
    isHovered = true;
    if (autoplayTimer) {
      clearTimeout(autoplayTimer);
      autoplayTimer = null;
    }
  });

  section.addEventListener('mouseleave', () => {
    isHovered = false;
    if (!isDragging && !isTransitioning) {
      scheduleNextStep(AUTOPLAY_DELAY_MS);
    }
  });

  
  function handleDragStart(clientX) {
    isDragging = true;
    dragStartX = clientX;
    dragDeltaX = 0;
    clearTimers();

    
    const computedStyle = window.getComputedStyle(track);
    const matrix = computedStyle.transform;
    if (matrix && matrix !== 'none') {
      const parts = matrix.match(/matrix.*\((.+)\)/);
      if (parts && parts[1]) {
        const values = parts[1].split(',').map((v) => parseFloat(v.trim()));
        const currentTx = values.length === 16 ? values[12] : values[4];
        if (!Number.isNaN(currentTx)) {
          const { step, initialOffset } = getMetrics();
          const exactIndex = (initialOffset - currentTx) / step;
          currentIndex = Math.round(exactIndex);
          normalizeLoopPosition();
          dragDeltaX = currentTx - getTranslateX(currentIndex, 0);
          dragStartX = clientX - dragDeltaX;
        }
      }
    }
    isTransitioning = false;
    track.classList.add('is-dragging');
    setTrackTransform(currentIndex, false, 0, dragDeltaX);
  }

  function handleDragMove(clientX) {
    if (!isDragging) return;
    dragDeltaX = clientX - dragStartX;
    const { step } = getMetrics();
    
    if (Math.abs(dragDeltaX) >= step * count) {
      const shiftCards = Math.trunc(dragDeltaX / step);
      currentIndex -= shiftCards;
      dragDeltaX -= shiftCards * step;
      dragStartX = clientX - dragDeltaX;
      normalizeLoopPosition();
    }
    setTrackTransform(currentIndex, false, 0, dragDeltaX);
  }

  function handleDragEnd() {
    if (!isDragging) return;
    isDragging = false;
    track.classList.remove('is-dragging');
    const { step } = getMetrics();
    const movedCards = -Math.round(dragDeltaX / (step * 0.35));
    if (movedCards !== 0) {
      const clampedMove = Math.max(-4, Math.min(4, movedCards));
      currentIndex += clampedMove;
    }
    dragDeltaX = 0;
    isTransitioning = true;
    setTrackTransform(currentIndex, true, 500, 0);
    if (transitionFallbackTimer) clearTimeout(transitionFallbackTimer);
    transitionFallbackTimer = setTimeout(onSlideTransitionComplete, 540);
  }

  track.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    handleDragStart(e.clientX);
  });
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    handleDragMove(e.clientX);
  });
  window.addEventListener('mouseup', () => {
    if (!isDragging) return;
    handleDragEnd();
  });

  track.addEventListener('touchstart', (e) => {
    if (!e.touches || !e.touches[0]) return;
    handleDragStart(e.touches[0].clientX);
  }, { passive: true });
  track.addEventListener('touchmove', (e) => {
    if (!isDragging || !e.touches || !e.touches[0]) return;
    handleDragMove(e.touches[0].clientX);
  }, { passive: true });
  track.addEventListener('touchend', () => {
    if (!isDragging) return;
    handleDragEnd();
  });

  
  window.addEventListener('resize', () => {
    if (!isTransitioning && !isDragging) {
      normalizeLoopPosition();
      setTrackTransform(currentIndex, false);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearTimers();
      isTransitioning = false;
      normalizeLoopPosition();
    } else {
      scheduleNextStep(AUTOPLAY_DELAY_MS);
    }
  });

  
  setTrackTransform(currentIndex, false);
  void track.offsetWidth;
  scheduleNextStep(AUTOPLAY_DELAY_MS);
}

  initBrandCarousel();
})();




function initYoutubeModal() {
  const modal = document.getElementById('youtubeModal');
  const iframe = document.getElementById('youtubeIframe');
  const closeBtn = document.getElementById('youtubeModalClose');
  if (!modal || !iframe) return;

  if (modal.dataset.initialized === 'true') return;
  modal.dataset.initialized = 'true';

  function openModal(videoId) {
    const videoUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&playsinline=1`;
    iframe.src = videoUrl;
    modal.classList.add('is-active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    iframe.src = 'about:blank';
    iframe.removeAttribute('src');
    modal.classList.remove('is-active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  
  const videoLinks = document.querySelectorAll('.youtube-thumb-link');
  videoLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const videoId = link.dataset.videoId;
      if (videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId)) openModal(videoId);
    });
  });

  
  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal();
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-active')) {
      closeModal();
    }
  });
}


document.addEventListener('click', (e) => {
  
  if (e.target.closest('.ProductCard_ProductButtonsAddBtn__cey36, .ProductCard_ProductButtonsAddToFavsBtn__uG_dr, .ProductCard_ButtonsBtn__gkA8n, .ProductCard_ProductImgLink, .ProductCard_ProductTitle___frc_, .floating-support-btn')) {
    e.preventDefault();
    return;
  }
  
  const a = e.target.closest('a[href^="#"]');
  if (a) {
    const href = a.getAttribute('href');
    if (href === '#' || href === '#sebet' || href === '#sevimliler' || href === '#muqayise' || href === '#giris' || href.startsWith('#mehsul-')) {
      e.preventDefault();
    }
  }
});


document.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (link) event.preventDefault();
}, true);
