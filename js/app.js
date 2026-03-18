/**
 * APEX SPORT — Main Application Script
 * Handles: nav scroll, mobile menu, flip cards, product filters,
 * style tabs, tech specs accordion, comparison table, quick-view modal,
 * cart counter, toast notifications, scroll reveal animations, marquee.
 */

'use strict';

/* ════════════════════════════════════════════════════════════════════════════
   DATA
   ════════════════════════════════════════════════════════════════════════════ */
const PRODUCTS = {
  'Eliot Race Pro': {
    sport: 'Running / Road',
    price: '$189',
    imgClass: 'product-card__img--run-1',
    sizes: ['US 7', '8', '9', '11'],
  },
  'Twilight Split Short': {
    sport: 'Running / Track',
    price: '$68',
    imgClass: 'product-card__img--run-2',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  'Harrier Long Sleeve': {
    sport: 'Running / Distance',
    price: '$112',
    imgClass: 'product-card__img--run-3',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  'Speed Crew Sock': {
    sport: 'Running / Accessories',
    price: '$25',
    imgClass: 'product-card__img--run-4',
    sizes: ['S/M', 'L/XL'],
  },
  'Cingino GTX Mid': {
    sport: 'Hiking / Trail',
    price: '$249',
    imgClass: 'product-card__img--hike-1',
    sizes: ['UK 6', '7', '8', '9', '10'],
  },
  'Nylon Hooded Jacket': {
    sport: 'Hiking / Outerwear',
    price: '$320',
    imgClass: 'product-card__img--hike-2',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  'Quilted Fleece Jacket': {
    sport: 'Hiking / Mid Layer',
    price: '$285',
    imgClass: 'product-card__img--hike-3',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  'Sil Sacoche': {
    sport: 'Hiking / Accessories',
    price: '$95',
    imgClass: 'product-card__img--hike-4',
    sizes: ['One Size'],
  },
};

/* ════════════════════════════════════════════════════════════════════════════
   STATE
   ════════════════════════════════════════════════════════════════════════════ */
let cartCount = 0;

/* ════════════════════════════════════════════════════════════════════════════
   UTILITY
   ════════════════════════════════════════════════════════════════════════════ */
function $(sel, ctx = document) {
  return ctx.querySelector(sel);
}
function $$(sel, ctx = document) {
  return [...ctx.querySelectorAll(sel)];
}

function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

function updateCartCount() {
  const badge = $('.nav__cart-count');
  if (badge) badge.textContent = cartCount;
}

/* ════════════════════════════════════════════════════════════════════════════
   NAVIGATION — scroll behaviour
   ════════════════════════════════════════════════════════════════════════════ */
(function initNav() {
  const nav = $('#nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });
})();

/* ════════════════════════════════════════════════════════════════════════════
   MOBILE MENU
   ════════════════════════════════════════════════════════════════════════════ */
(function initMobileMenu() {
  const hamburger    = $('#hamburger');
  const mobileMenu   = $('#mobileMenu');
  const mobileClose  = $('#mobileClose');
  const overlay      = $('#menuOverlay');
  if (!hamburger || !mobileMenu) return;

  function openMenu() {
    mobileMenu.classList.add('open');
    overlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileMenu.classList.remove('open');
    overlay.classList.remove('visible');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', openMenu);
  mobileClose.addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);

  // Close on mobile link click
  $$('.mobile-menu a').forEach(a => a.addEventListener('click', closeMenu));
})();

/* ════════════════════════════════════════════════════════════════════════════
   HERO SPORT TABS (visual change on click)
   ════════════════════════════════════════════════════════════════════════════ */
(function initHeroTabs() {
  const tabs = $$('.sport-tab');
  const heroBg = $('.hero__video-bg');
  if (!tabs.length || !heroBg) return;

  const sportColors = {
    running: 'linear-gradient(135deg, #0a1a0e 0%, #1a2e15 30%, #0e1a0a 60%, #060e05 100%)',
    hiking:  'linear-gradient(135deg, #1a1208 0%, #2a200e 30%, #181006 60%, #0e0a04 100%)',
    cycling: 'linear-gradient(135deg, #08101a 0%, #131e2e 30%, #080e18 60%, #040810 100%)',
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const sport = tab.dataset.sport;
      if (sportColors[sport]) {
        heroBg.style.background = sportColors[sport];
      }
    });
  });
})();

/* ════════════════════════════════════════════════════════════════════════════
   PRODUCT FILTERS
   ════════════════════════════════════════════════════════════════════════════ */
(function initFilters() {
  $$('.product-grid').forEach(grid => {
    const filters = $$('.filter-btn', grid);
    const cards   = $$('.product-card', grid);

    filters.forEach(btn => {
      btn.addEventListener('click', () => {
        filters.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const cat = btn.textContent.trim().toLowerCase();

        cards.forEach(card => {
          const cardCat = (card.dataset.category || '').toLowerCase();
          const show = cat === 'all' || cardCat === cat;
          card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          if (show) {
            card.style.opacity = '1';
            card.style.transform = '';
            card.style.pointerEvents = '';
            card.style.display = '';
          } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.95)';
            card.style.pointerEvents = 'none';
            setTimeout(() => {
              if (card.style.opacity === '0') {
                card.style.display = 'none';
              }
            }, 300);
          }
        });
      });
    });
  });
})();

/* ════════════════════════════════════════════════════════════════════════════
   ADD TO CART BUTTONS
   ════════════════════════════════════════════════════════════════════════════ */
(function initAddToCart() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('.btn--add-cart, #modalAddCart');
    if (!btn) return;

    // Get product name
    let name = '';
    const card = btn.closest('.product-card');
    if (card) {
      const nameEl = $('.product-card__name', card);
      if (nameEl) name = nameEl.textContent;
    } else {
      const modal = btn.closest('.modal__details');
      if (modal) {
        const nameEl = $('#modalName');
        if (nameEl) name = nameEl.textContent;
      }
    }

    cartCount++;
    updateCartCount();

    // Button animation
    const orig = btn.textContent;
    btn.textContent = '✓ Added';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = orig;
      btn.disabled = false;
    }, 1500);

    showToast(name ? `"${name}" added to cart` : 'Item added to cart');
  });
})();

/* ════════════════════════════════════════════════════════════════════════════
   COLOR SWATCHES
   ════════════════════════════════════════════════════════════════════════════ */
(function initSwatches() {
  document.addEventListener('click', e => {
    const dot = e.target.closest('.color-dot');
    if (!dot) return;

    const group = dot.closest('.product-card__colors, .modal__colors');
    if (!group) return;

    $$('.color-dot', group).forEach(d => d.classList.remove('active'));
    dot.classList.add('active');
  });
})();

/* ════════════════════════════════════════════════════════════════════════════
   SIZE SELECTOR
   ════════════════════════════════════════════════════════════════════════════ */
(function initSizes() {
  document.addEventListener('click', e => {
    const sizeChip = e.target.closest('.product-card__sizes span:not(.sold-out), .modal__sizes span');
    if (!sizeChip) return;

    const group = sizeChip.closest('.product-card__sizes, .modal__sizes');
    if (!group) return;

    $$('span', group).forEach(s => s.classList.remove('active', 'selected-size'));
    sizeChip.classList.add('active', 'selected-size');
  });
})();

/* ════════════════════════════════════════════════════════════════════════════
   QUICK VIEW MODAL
   ════════════════════════════════════════════════════════════════════════════ */
(function initQuickView() {
  const modal     = $('#quickViewModal');
  const overlay   = $('#modalOverlay');
  const closeBtn  = $('#modalClose');
  const modalImg  = $('#modalImg');
  const modalName = $('#modalName');
  const modalSport= $('#modalSport');
  const modalPrice= $('#modalPrice');
  const modalSizes= $('#modalSizes');

  if (!modal) return;

  function openModal(card) {
    const nameEl  = $('.product-card__name', card);
    const sportEl = $('.product-card__sport', card);
    const priceEl = $('.product-card__price', card);
    const imgEl   = $('.product-card__img:first-child', $('.product-card__front', card));

    if (nameEl)   modalName.textContent  = nameEl.textContent;
    if (sportEl)  modalSport.textContent = sportEl.textContent;
    if (priceEl)  modalPrice.textContent = priceEl.textContent;

    // Copy product image class
    modalImg.className = 'modal__img';
    if (imgEl) {
      const imgClass = [...imgEl.classList].find(c => c.startsWith('product-card__img--'));
      if (imgClass) modalImg.classList.add(imgClass);
    }

    // Build sizes
    modalSizes.innerHTML = '';
    const sizesEl = $('.product-card__sizes', card);
    if (sizesEl) {
      $$('span:not(.sold-out)', sizesEl).forEach(s => {
        const span = document.createElement('span');
        span.textContent = s.textContent;
        modalSizes.appendChild(span);
      });
    } else {
      // fallback: generic sizes
      ['S', 'M', 'L', 'XL'].forEach(sz => {
        const span = document.createElement('span');
        span.textContent = sz;
        modalSizes.appendChild(span);
      });
    }

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', e => {
    const qvBtn = e.target.closest('.product-card__quick-view');
    if (!qvBtn) return;
    e.preventDefault();
    e.stopPropagation();
    const card = qvBtn.closest('.product-card');
    if (card) openModal(card);
  });

  overlay.addEventListener('click', closeModal);
  closeBtn.addEventListener('click', closeModal);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
})();

/* ════════════════════════════════════════════════════════════════════════════
   STYLE GUIDE TABS (Featured Product)
   ════════════════════════════════════════════════════════════════════════════ */
(function initStyleTabs() {
  const tabs   = $$('.style-tab');
  const panels = $$('.style-panel');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const target = `#tab-${tab.dataset.tab}`;
      const panel  = $(target);
      if (panel) panel.classList.add('active');
    });
  });
})();

/* ════════════════════════════════════════════════════════════════════════════
   TECH SPECS ACCORDION
   ════════════════════════════════════════════════════════════════════════════ */
(function initSpecsAccordion() {
  const toggle = $('#specsToggle');
  const body   = $('#specsBody');
  if (!toggle || !body) return;

  toggle.addEventListener('click', () => {
    const isOpen = body.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
  });
})();

/* ════════════════════════════════════════════════════════════════════════════
   PRODUCT COMPARISON TABLE
   ════════════════════════════════════════════════════════════════════════════ */
(function initComparison() {
  const addBtns = $$('.compare-choose-card .btn--sm');

  addBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.compare-choose-card');
      if (!card) return;

      card.classList.toggle('selected');
      const label = $('.compare-choose-card p', card)?.textContent || 'Product';

      if (card.classList.contains('selected')) {
        btn.textContent = '✓ Added';
        showToast(`"${label}" added to comparison`);
      } else {
        btn.textContent = 'Add';
      }
    });
  });

  // Remove column buttons
  $$('.compare-table__remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const col = btn.closest('th');
      if (!col) return;
      const table = col.closest('table');
      if (!table) return;
      const idx = [...col.parentElement.children].indexOf(col);
      $$('tr', table).forEach(row => {
        const cell = row.children[idx];
        if (cell) cell.remove();
      });
      showToast('Product removed from comparison');
    });
  });
})();

/* ════════════════════════════════════════════════════════════════════════════
   NEWSLETTER FORM
   ════════════════════════════════════════════════════════════════════════════ */
(function initNewsletter() {
  const form = $('#newsletterForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('.newsletter__input');
    const email = input ? input.value.trim() : '';

    if (!email) return;

    // Basic email validation (no server call)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showToast('Please enter a valid email address.');
      return;
    }

    if (input) input.value = '';
    showToast('🎉 You\'re subscribed! Check your inbox soon.');
  });
})();

/* ════════════════════════════════════════════════════════════════════════════
   SMOOTH SCROLL for nav anchor links
   ════════════════════════════════════════════════════════════════════════════ */
(function initSmoothScroll() {
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const hash = link.getAttribute('href');
    if (hash === '#') return;

    const target = document.querySelector(hash);
    if (target) {
      e.preventDefault();
      const navHeight = 64;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
})();

/* ════════════════════════════════════════════════════════════════════════════
   SCROLL REVEAL
   ════════════════════════════════════════════════════════════════════════════ */
(function initScrollReveal() {
  // Add reveal class to appropriate elements
  const selectors = [
    '.product-card',
    '.journal-card',
    '.sport-video__content',
    '.sport-video__stats',
    '.feature-display__content > *',
    '.compare-section__header',
    '.compare-chooser',
    '.newsletter__inner > *',
    '.footer__brand',
    '.footer__col',
    '.section-eyebrow',
    '.section-title',
    '.section-sub',
  ];

  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      if (i % 4 === 1) el.classList.add('reveal-delay-1');
      if (i % 4 === 2) el.classList.add('reveal-delay-2');
      if (i % 4 === 3) el.classList.add('reveal-delay-3');
    });
  });

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -60px 0px', threshold: 0.08 }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* ════════════════════════════════════════════════════════════════════════════
   SPORT VIDEO PARALLAX (subtle on scroll)
   ════════════════════════════════════════════════════════════════════════════ */
(function initParallax() {
  const medias = $$('.sport-video__media');
  if (!medias.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    medias.forEach(media => {
      const parent = media.closest('.sport-video');
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const offset = (rect.top * 0.12).toFixed(2);
      media.style.transform = `translateY(${offset}px)`;
    });
  }, { passive: true });
})();

/* ════════════════════════════════════════════════════════════════════════════
   SPORT VIDEO hover: play/pause simulation via class
   ════════════════════════════════════════════════════════════════════════════ */
(function initVideoHover() {
  $$('.sport-video').forEach(section => {
    section.addEventListener('mouseenter', () => {
      section.classList.add('playing');
    });
    section.addEventListener('mouseleave', () => {
      section.classList.remove('playing');
    });
  });
})();

/* ════════════════════════════════════════════════════════════════════════════
   COMPARISON RATING BARS — animate on scroll into view
   ════════════════════════════════════════════════════════════════════════════ */
(function initRatingBars() {
  const bars = $$('.rating-fill');
  if (!bars.length) return;

  // Store the target widths and reset to 0 initially
  bars.forEach(bar => {
    const targetWidth = bar.style.width;
    bar.dataset.targetWidth = targetWidth;
    bar.style.width = '0%';
  });

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          bar.style.transition = 'width 1s cubic-bezier(0, 0, 0.2, 1)';
          bar.style.width = bar.dataset.targetWidth;
          observer.unobserve(bar);
        }
      });
    },
    { threshold: 0.3 }
  );

  bars.forEach(bar => observer.observe(bar));
})();

/* ════════════════════════════════════════════════════════════════════════════
   FOOTER — current year
   ════════════════════════════════════════════════════════════════════════════ */
(function setYear() {
  const el = document.querySelector('.footer__bottom p');
  if (el) {
    el.textContent = `© ${new Date().getFullYear()} Apex Sport, Inc. All rights reserved.`;
  }
})();

/* ════════════════════════════════════════════════════════════════════════════
   VIDEO AUTOPLAY — play videos as they scroll into the viewport.
   Browsers block autoplay for off-screen elements; this primes each video
   the moment it becomes visible.
   ════════════════════════════════════════════════════════════════════════════ */
(function initVideoAutoplay() {
  const videos = document.querySelectorAll('video[autoplay]');
  if (!videos.length) return;

  // Videos already in viewport play immediately
  videos.forEach(v => {
    v.muted = true; // required for autoplay in all browsers
    const promise = v.play();
    if (promise !== undefined) {
      promise.catch(() => { /* blocked — IntersectionObserver will retry */ });
    }
  });

  // For off-screen videos, play when they scroll into view
  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.muted = true;
          video.play().catch(() => {});
        } else {
          // Pause when fully off-screen to save resources
          if (!entry.isIntersecting) video.pause();
        }
      });
    },
    { threshold: 0.15 }
  );

  videos.forEach(v => videoObserver.observe(v));
})();

/* ════════════════════════════════════════════════════════════════════════════
   LOG INIT
   ════════════════════════════════════════════════════════════════════════════ */
console.log('[APEX SPORT] Application loaded.');
