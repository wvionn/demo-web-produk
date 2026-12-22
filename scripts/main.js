/* PT Bhineka Jaya Sentosa — Lightweight Vanilla JS */
(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  // 1. Header scroll state & Back-to-top visibility
  const header = document.getElementById('site-header');
  const backTopBtn = document.getElementById('back-to-top');

  function syncScrollUI() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 28);
    if (backTopBtn) backTopBtn.classList.toggle('is-visible', y > 420);
  }
  window.addEventListener('scroll', syncScrollUI, { passive: true });
  syncScrollUI();

  if (backTopBtn) {
    backTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    });
  }

  // 2. Mobile Drawer (< 960px)
  const openBtn = document.getElementById('hamburger-btn');
  const closeBtn = document.getElementById('drawer-close-btn');
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('mobile-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function setDrawerOpen(open) {
    if (!drawer || !overlay || !openBtn) return;
    drawer.classList.toggle('is-open', open);
    overlay.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && closeBtn) closeBtn.focus();
    else if (!open) openBtn.focus();
  }

  if (openBtn) openBtn.addEventListener('click', () => setDrawerOpen(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setDrawerOpen(false));
  if (overlay) overlay.addEventListener('click', () => setDrawerOpen(false));
  mobileLinks.forEach(a => a.addEventListener('click', () => setDrawerOpen(false)));
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

  // 3. Hero Smooth Pointer Parallax (auto-disabled on coarse pointer & reduced motion)
  const hero = document.getElementById('beranda');
  if (hero) {
    let rafId = null;
    let targetX = 0;
    let targetY = 0;

    function commitParallax() {
      hero.style.setProperty('--px', targetX.toFixed(3));
      hero.style.setProperty('--py', targetY.toFixed(3));
      rafId = null;
    }

    window.addEventListener('pointermove', function (ev) {
      if (ev.pointerType !== 'mouse' || reducedMotion.matches || !finePointer.matches) return;
      const rect = hero.getBoundingClientRect();
      if (rect.bottom <= 0) return;
      targetX = Math.max(-1, Math.min(1, ((ev.clientX - rect.left) / rect.width) * 2 - 1));
      targetY = Math.max(-1, Math.min(1, ((ev.clientY - rect.top) / rect.height) * 2 - 1));
      if (!rafId) rafId = window.requestAnimationFrame(commitParallax);
    }, { passive: true });

    hero.addEventListener('pointerleave', function () {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = window.requestAnimationFrame(commitParallax);
    });
  }

  // 4. Katalog Category Filter + Smooth Auto-Slide Carousel + Progress Dots + Auto-Pause
  const carouselWrap = document.getElementById('katalog-carousel');
  const track = document.getElementById('katalog-track');
  const slides = track ? Array.from(track.querySelectorAll('.product-slide')) : [];
  const filterBtns = Array.from(document.querySelectorAll('.filter-pill'));
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const controlsBar = document.getElementById('carousel-controls');
  const dotsWrap = document.getElementById('carousel-dots');

  const AUTO_INTERVAL_MS = 3300;
  let autoTimer = null;
  let animRaf = null;
  let currentStop = 0;
  let totalStops = 1;
  let isHovering = false;
  let isFocused = false;
  let isTouching = false;
  let touchResumeTimer = null;

  function getVisibleSlides() {
    return slides.filter(s => !s.classList.contains('is-hidden'));
  }

  function getVisibleCols() {
    const w = window.innerWidth;
    if (w >= 1024) return 3;
    if (w >= 640) return 2;
    return 1;
  }

  // Smooth cubic-bezier horizontal scroll animation
  function smoothScrollTrack(targetLeft, durationMs) {
    if (!track) return;
    if (animRaf) window.cancelAnimationFrame(animRaf);
    if (reducedMotion.matches || durationMs <= 0) {
      track.scrollLeft = targetLeft;
      return;
    }
    const startLeft = track.scrollLeft;
    const delta = targetLeft - startLeft;
    if (Math.abs(delta) < 1) return;
    const startTime = performance.now();

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function step(now) {
      const progress = Math.min(1, (now - startTime) / durationMs);
      track.scrollLeft = startLeft + delta * easeOutCubic(progress);
      if (progress < 1) {
        animRaf = window.requestAnimationFrame(step);
      } else {
        animRaf = null;
      }
    }
    animRaf = window.requestAnimationFrame(step);
  }

  function stopAutoSlide() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function canAutoSlide() {
    return totalStops > 1 && !reducedMotion.matches && !document.hidden && !isHovering && !isFocused && !isTouching;
  }

  function startAutoSlide() {
    stopAutoSlide();
    if (!canAutoSlide()) return;
    autoTimer = setInterval(function () {
      if (!canAutoSlide()) return;
      goToStop((currentStop + 1) % totalStops, true);
    }, AUTO_INTERVAL_MS);
  }

  function syncActiveDot() {
    if (!dotsWrap) return;
    const btns = Array.from(dotsWrap.querySelectorAll('.carousel-dot-btn'));
    btns.forEach((b, i) => {
      const active = i === currentStop;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }

  function goToStop(index, fromAuto) {
    const vis = getVisibleSlides();
    if (!track || vis.length === 0) return;
    const clamped = Math.max(0, Math.min(totalStops - 1, index));
    currentStop = clamped;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const targetLeft = clamped === totalStops - 1
      ? maxScroll
      : Math.min(maxScroll, vis[clamped].offsetLeft - vis[0].offsetLeft);
    smoothScrollTrack(targetLeft, 560);
    syncActiveDot();
    if (!fromAuto) {
      startAutoSlide();
    }
  }

  function renderDots() {
    if (!dotsWrap || !controlsBar) return;
    dotsWrap.innerHTML = '';
    if (totalStops <= 1) {
      controlsBar.classList.add('is-hidden');
      return;
    }
    controlsBar.classList.remove('is-hidden');
    for (let i = 0; i < totalStops; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'carousel-dot-btn' + (i === currentStop ? ' is-active' : '');
      btn.setAttribute('aria-label', 'Geser ke produk ' + (i + 1) + ' dari ' + totalStops);
      btn.setAttribute('aria-current', i === currentStop ? 'true' : 'false');
      const pill = document.createElement('span');
      pill.className = 'carousel-dot-pill';
      btn.appendChild(pill);
      btn.addEventListener('click', () => goToStop(i, false));
      dotsWrap.appendChild(btn);
    }
  }

  function refreshCarouselLayout() {
    if (!track) return;
    const vis = getVisibleSlides();
    const cols = getVisibleCols();
    const scrollable = vis.length > cols && (track.scrollWidth - track.clientWidth > 4);
    totalStops = scrollable ? Math.max(1, vis.length - cols + 1) : 1;
    if (currentStop >= totalStops) currentStop = 0;

    if (prevBtn) prevBtn.classList.toggle('is-hidden', !scrollable);
    if (nextBtn) nextBtn.classList.toggle('is-hidden', !scrollable);
    renderDots();
    if (scrollable) startAutoSlide();
    else stopAutoSlide();
  }

  function applyFilter(category) {
    filterBtns.forEach(btn => {
      const active = btn.dataset.filter === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    const visible = [];
    slides.forEach(slide => {
      const match = category === 'semua' || slide.dataset.category === category;
      slide.classList.toggle('is-hidden', !match);
      slide.classList.remove('is-single-featured');
      if (match) visible.push(slide);
    });

    if (visible.length === 1) {
      visible[0].classList.add('is-single-featured');
    }

    currentStop = 0;
    if (track) track.scrollLeft = 0;
    window.requestAnimationFrame(refreshCarouselLayout);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter || 'semua'));
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToStop((currentStop - 1 + totalStops) % totalStops, false);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToStop((currentStop + 1) % totalStops, false);
    });
  }

  // Pause on hover, keyboard focus, touch/drag, or tab hidden
  if (carouselWrap) {
    carouselWrap.addEventListener('pointerenter', () => { isHovering = true; stopAutoSlide(); });
    carouselWrap.addEventListener('pointerleave', () => { isHovering = false; startAutoSlide(); });
    carouselWrap.addEventListener('focusin', () => { isFocused = true; stopAutoSlide(); });
    carouselWrap.addEventListener('focusout', (ev) => {
      if (!carouselWrap.contains(ev.relatedTarget)) {
        isFocused = false;
        startAutoSlide();
      }
    });
    carouselWrap.addEventListener('touchstart', () => {
      isTouching = true;
      stopAutoSlide();
      if (touchResumeTimer) clearTimeout(touchResumeTimer);
    }, { passive: true });
    carouselWrap.addEventListener('touchend', () => {
      if (touchResumeTimer) clearTimeout(touchResumeTimer);
      touchResumeTimer = setTimeout(() => {
        isTouching = false;
        startAutoSlide();
      }, 2400);
    }, { passive: true });
  }

  // Sync active dot when user drags/swipes manually
  if (track) {
    let scrollSyncTimer = null;
    track.addEventListener('scroll', () => {
      if (animRaf) return;
      if (scrollSyncTimer) clearTimeout(scrollSyncTimer);
      scrollSyncTimer = setTimeout(() => {
        const vis = getVisibleSlides();
        if (vis.length < 2 || totalStops <= 1) return;
        const stepW = vis[1].offsetLeft - vis[0].offsetLeft;
        if (stepW > 0) {
          currentStop = Math.max(0, Math.min(totalStops - 1, Math.round(track.scrollLeft / stepW)));
          syncActiveDot();
        }
      }, 100);
    }, { passive: true });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAutoSlide();
    else startAutoSlide();
  });

  if (typeof reducedMotion.addEventListener === 'function') {
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) stopAutoSlide();
      else startAutoSlide();
    });
  }

  window.addEventListener('resize', refreshCarouselLayout, { passive: true });
  applyFilter('semua');

  // Expose lightweight state hook for testing & QA inspection (read-only)
  window.__bjsCarousel = {
    getState: () => ({ currentStop, totalStops, autoActive: autoTimer !== null, isHovering, isFocused })
  };

  // Footer & segment category shortcuts activate the matching filter smoothly
  document.querySelectorAll('[data-filter-target]').forEach(link => {
    link.addEventListener('click', function () {
      const targetCat = this.getAttribute('data-filter-target');
      if (targetCat) applyFilter(targetCat);
    });
  });

  // 5. Activities Gallery Category Filter (#aktivitas)
  const activityPills = Array.from(document.querySelectorAll('.activity-pill'));
  const activityItems = Array.from(document.querySelectorAll('.activity-item'));

  function applyActivityFilter(category) {
    activityPills.forEach(btn => {
      const active = btn.dataset.activityFilter === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    activityItems.forEach(item => {
      const match = category === 'semua' || item.dataset.activityCat === category;
      item.classList.toggle('is-hidden', !match);
    });
  }

  activityPills.forEach(btn => {
    btn.addEventListener('click', () => applyActivityFilter(btn.dataset.activityFilter || 'semua'));
  });

  // 6. Accessible Lightbox Modal (supports #aktivitas, #standar facilities & #sertifikasi docs)
  const lightbox = document.getElementById('bjs-lightbox');
  const lbStage = document.getElementById('lightbox-stage');
  const lbImg = document.getElementById('lightbox-img');
  const lbBadge = document.getElementById('lightbox-badge');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbTitle = document.getElementById('lightbox-title');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  let lbGroupTriggers = [];
  let lbIndex = 0;
  let lbLastFocus = null;

  function isTriggerVisible(el) {
    const parentItem = el.closest('.activity-item');
    return !parentItem || !parentItem.classList.contains('is-hidden');
  }

  function renderLightboxItem() {
    const trigger = lbGroupTriggers[lbIndex];
    if (!trigger || !lbImg) return;
    const src = trigger.dataset.lightboxSrc || '';
    const title = trigger.dataset.lightboxTitle || '';
    const caption = trigger.dataset.lightboxCaption || '';
    const badge = trigger.dataset.lightboxBadge || 'Dokumentasi';
    const isDoc = trigger.dataset.lightboxDoc === 'true';

    lbImg.src = src;
    lbImg.alt = title;
    if (lbStage) lbStage.classList.toggle('is-doc', isDoc);
    if (lbBadge) lbBadge.textContent = badge;
    if (lbTitle) lbTitle.textContent = title;
    if (lbCaption) lbCaption.textContent = caption;
    if (lbCounter) lbCounter.textContent = (lbIndex + 1) + ' / ' + lbGroupTriggers.length;

    const multi = lbGroupTriggers.length > 1;
    if (lbPrev) lbPrev.classList.toggle('is-hidden', !multi);
    if (lbNext) lbNext.classList.toggle('is-hidden', !multi);
  }

  function openLightbox(trigger) {
    if (!lightbox || !trigger) return;
    const group = trigger.dataset.lightboxGroup || 'default';
    lbGroupTriggers = Array.from(
      document.querySelectorAll('[data-lightbox-group="' + group + '"]')
    ).filter(isTriggerVisible);
    lbIndex = Math.max(0, lbGroupTriggers.indexOf(trigger));
    lbLastFocus = trigger;

    renderLightboxItem();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lbLastFocus && typeof lbLastFocus.focus === 'function') {
      lbLastFocus.focus();
    }
  }

  function stepLightbox(delta) {
    if (!lbGroupTriggers.length) return;
    lbIndex = (lbIndex + delta + lbGroupTriggers.length) % lbGroupTriggers.length;
    renderLightboxItem();
  }

  document.querySelectorAll('[data-lightbox-src]').forEach(trigger => {
    trigger.addEventListener('click', () => openLightbox(trigger));
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
  if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));

  if (lightbox) {
    lightbox.addEventListener('click', function (ev) {
      if (ev.target && ev.target.getAttribute('data-lightbox-close') === 'true') {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', function (ev) {
    if (!lightbox || lightbox.hidden) return;
    if (ev.key === 'Escape') {
      closeLightbox();
    } else if (ev.key === 'ArrowLeft') {
      stepLightbox(-1);
    } else if (ev.key === 'ArrowRight') {
      stepLightbox(1);
    }
  });
})();
