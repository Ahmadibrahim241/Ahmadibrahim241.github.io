/* ==========================================================================
   Main Controller — Purple Figma Portfolio
   Animations, Skill Rings, Counters, Filters, Drawer, Lightbox, Mobile Nav, i18n
   ========================================================================== */

import { SITE_CONFIG } from './config.js';
import { COPY } from './i18n.js';
import { mountSimulator } from './schematics.js';

let currentLang = 'en';
let activeFilter = 'all';
let orbIndex = 0;
let openLightboxFn = () => {};
let openDrawerFn = () => {};
let ringsAnimated = false;

const ORB_SLIDES = [
  { label: 'RWDM', url: 'alpha.rwdm.app [NDA]', img: './assets/shots/rwdm-redacted.png' },
  { label: 'ProWash', url: 'prowash.local/dashboard', img: './assets/shots/prowash-dashboard.png' },
  { label: 'Academy', url: 'top-academy.pages.dev', img: './assets/shots/top-academy-booking.png' }
];

const ICONS = {
  layout: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/></svg>',
  server: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h.01M6 17.5h.01"/></svg>',
  layers: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  cpu: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/></svg>',
  shield: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  check: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  pen: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/></svg>',
  figma: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z"/><path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z"/><path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z"/><path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z"/><path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z"/></svg>',
  code: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  db: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
  globe: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
};

const getLang = () => currentLang;

/* --------------------------------------------------------------------------
   Render Content & i18n
   -------------------------------------------------------------------------- */
function applyLanguage(lang) {
  currentLang = lang;
  const t = COPY[lang];
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t.metaTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.dataset.i18n;
    if (t[k] !== undefined) el.textContent = t[k];
  });

  document.querySelectorAll('[data-ph]').forEach((el) => {
    const k = el.dataset.ph;
    if (t[k] !== undefined) el.placeholder = t[k];
  });

  const sel = document.getElementById('field-service');
  if (sel) {
    sel.innerHTML =
      `<option value="" disabled selected>${t.phService}</option>` +
      t.serviceOpts.map((o) => `<option value="${o}">${o}</option>`).join('');
  }

  renderDisciplines(t.disciplines);
  renderServices(t.services);
  renderAboutChips(t.aboutChips);
  renderSkillRings(t.skills);
  renderFilters(t.filters);
  renderPortfolio(t);
  observeReveals();
}

function renderDisciplines(items) {
  const el = document.getElementById('hero-disciplines');
  if (!el || !items) return;
  el.innerHTML = items.map((d) => `<span class="discipline-pill">${d}</span>`).join('');
}

function renderServices(items) {
  const grid = document.getElementById('services-grid');
  if (!grid) return;
  const delays = [0, 65, 120, 40, 100, 150];
  grid.innerHTML = items
    .map(
      (s, i) => `
      <article class="service-card reveal" style="--r-delay:${delays[i] || 0}ms;">
        <div class="service-icon" aria-hidden="true">${ICONS[s.icon] || ICONS.code}</div>
        <h3 class="service-title">${s.title}</h3>
        <p class="service-desc">${s.desc}</p>
      </article>
    `
    )
    .join('');

  // Subtle pointer spotlight on cards (desktop fine pointers)
  grid.querySelectorAll('.service-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

function renderAboutChips(chips) {
  const el = document.getElementById('about-highlights');
  if (!el) return;
  el.innerHTML = chips
    .map(
      (c) => `
      <div class="about-chip">
        <div class="about-chip-k">${c.k}</div>
        <div class="about-chip-v">${c.v}</div>
      </div>
    `
    )
    .join('');
}

function renderSkillRings(skills) {
  const row = document.getElementById('skills-rings-row');
  if (!row) return;
  const r = 50;
  const circ = 2 * Math.PI * r;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const showNow = ringsAnimated || reduced;
  if (reduced) ringsAnimated = true;

  row.innerHTML = skills
    .map((sk, idx) => {
      const targetOffset = circ * (1 - sk.pct / 100);
      const initialOffset = showNow ? targetOffset : circ;
      const gradId = `prg-${idx}`;
      return `
        <div class="skill-ring-item reveal" data-pct="${sk.pct}">
          <div class="skill-ring-wrap">
            <svg class="skill-ring-svg" viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#C084FC" />
                  <stop offset="50%" stop-color="#8B2CF5" />
                  <stop offset="100%" stop-color="#6D28D9" />
                </linearGradient>
              </defs>
              <circle class="skill-ring-track" cx="60" cy="60" r="${r}" />
              <circle
                class="skill-ring-fill"
                cx="60"
                cy="60"
                r="${r}"
                stroke="url(#${gradId})"
                stroke-dasharray="${circ.toFixed(2)}"
                stroke-dashoffset="${initialOffset.toFixed(2)}"
                data-target="${targetOffset.toFixed(2)}"
              />
            </svg>
            <div class="skill-ring-icon" aria-hidden="true">${ICONS[sk.icon] || ICONS.code}</div>
          </div>
          <div class="skill-ring-pct" data-count="${sk.pct}">${showNow ? sk.pct + '%' : '0%'}</div>
          <div class="skill-ring-name">${sk.name}</div>
        </div>
      `;
    })
    .join('');
}

function animateSkillRings() {
  if (ringsAnimated) return;
  ringsAnimated = true;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.skill-ring-item').forEach((item, idx) => {
    const circle = item.querySelector('.skill-ring-fill');
    const numEl = item.querySelector('.skill-ring-pct');
    const targetPct = Number(item.dataset.pct);
    const delay = reduced ? 0 : idx * 90;

    setTimeout(() => {
      if (circle) circle.style.strokeDashoffset = circle.dataset.target;
      if (numEl) {
        if (reduced) {
          numEl.textContent = `${targetPct}%`;
          return;
        }
        const start = performance.now();
        const dur = 1000;
        const tick = (now) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          numEl.textContent = `${Math.round(targetPct * eased)}%`;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, delay);
  });
}

function renderFilters(filters) {
  const bar = document.getElementById('filter-bar');
  if (!bar) return;
  bar.innerHTML = filters
    .map(
      (f) =>
        `<button type="button" class="filter-btn ${activeFilter === f.id ? 'is-active' : ''}" data-filter="${f.id}">${f.label}</button>`
    )
    .join('');

  bar.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      bar.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      applyFilter();
    });
  });
}

function renderPortfolio(t) {
  const grid = document.getElementById('portfolio-grid');
  if (!grid) return;
  grid.innerHTML = t.projects
    .map((p, i) => {
      const pillClass = p.badgeType === 'nda' ? 'is-nda' : p.badgeType === 'live' ? 'is-live' : '';
      const hidden = activeFilter !== 'all' && p.filter !== activeFilter ? 'is-hidden' : '';
      const secondaryBtn = p.visitorLink
        ? `<a href="${SITE_CONFIG.topAcademyVisitorUrl}" target="_blank" rel="noopener noreferrer" class="mini-btn is-primary">${t.btnVisit} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M7 17L17 7M9 7h8v8"/></svg></a>`
        : p.id === 'rwdm'
        ? `<a href="#contact" class="mini-btn">${t.btnNda}</a>`
        : `<button type="button" class="mini-btn" data-zoom="${p.img}" data-zoom-title="${p.title}">${currentLang === 'ar' ? 'معاينة' : 'Preview'}</button>`;

      return `
        <article class="project-card reveal ${hidden}" data-cat="${p.filter}" style="--r-delay:${(i % 3) * 65}ms;">
          <div class="project-thumb" data-open="${p.id}" role="button" tabindex="0" aria-label="${p.title}">
            <img src="${p.img}" alt="${p.title}" loading="lazy" />
            <span class="project-pill ${pillClass}">${p.badge}</span>
            <div class="project-thumb-overlay">
              <span class="mono" style="font-size:0.7rem;color:#DFDFDF;">${p.tags.slice(0, 3).join(' · ')}</span>
            </div>
          </div>
          <div class="project-card-foot">
            <h3 class="project-card-name">${p.title}</h3>
            <span class="project-card-cat">${p.cat}</span>
          </div>
          <div class="project-card-actions">
            <button type="button" class="mini-btn ${p.visitorLink ? '' : 'is-primary'}" data-open="${p.id}">${t.btnDetails}</button>
            ${secondaryBtn}
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('[data-open]').forEach((el) => {
    const handler = () => openDrawerFn(el.dataset.open, el);
    el.addEventListener('click', handler);
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handler();
        }
      });
    }
  });

  grid.querySelectorAll('[data-zoom]').forEach((btn) => {
    btn.addEventListener('click', () => openLightboxFn(btn.dataset.zoom, btn.dataset.zoomTitle));
  });
}

function applyFilter() {
  document.querySelectorAll('.project-card').forEach((card) => {
    const match = activeFilter === 'all' || card.dataset.cat === activeFilter;
    card.classList.toggle('is-hidden', !match);
    if (match) card.classList.add('is-visible');
  });
}

/* --------------------------------------------------------------------------
   Hero Interactive Orb Switcher & Subtle Pointer Parallax
   -------------------------------------------------------------------------- */
function initHeroVisual() {
  const circle = document.getElementById('hero-circle');
  const portraitImg = document.getElementById('hero-portrait-img');
  const orbShowcase = document.getElementById('hero-orb-showcase');
  const aboutPortrait = document.getElementById('about-portrait-img');
  const aboutFallback = document.getElementById('about-arch-fallback');

  if (SITE_CONFIG.heroPortraitUrl && portraitImg && orbShowcase) {
    portraitImg.src = SITE_CONFIG.heroPortraitUrl;
    portraitImg.hidden = false;
    orbShowcase.hidden = true;
  }

  if (SITE_CONFIG.aboutPortraitUrl && aboutPortrait && aboutFallback) {
    aboutPortrait.src = SITE_CONFIG.aboutPortraitUrl;
    aboutPortrait.hidden = false;
    aboutFallback.hidden = true;
  }

  const orbImg = document.getElementById('orb-window-img');
  const orbUrl = document.getElementById('orb-window-url');
  const switcher = document.getElementById('orb-switcher');
  if (switcher && orbImg && orbUrl) {
    switcher.innerHTML = ORB_SLIDES.map(
      (s, i) => `<button type="button" class="orb-dot-btn ${i === 0 ? 'is-active' : ''}" data-i="${i}">${s.label}</button>`
    ).join('');

    let timer = null;
    switcher.querySelectorAll('.orb-dot-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.i);
        if (idx === orbIndex) return;
        orbIndex = idx;
        switcher.querySelectorAll('.orb-dot-btn').forEach((b, i) => b.classList.toggle('is-active', i === idx));
        orbImg.classList.add('is-swapping');
        clearTimeout(timer);
        timer = setTimeout(() => {
          orbImg.src = ORB_SLIDES[idx].img;
          orbUrl.textContent = ORB_SLIDES[idx].url;
          orbImg.classList.remove('is-swapping');
        }, 160);
      });
    });
  }

  // Gentle cursor parallax on hero circle (fine pointers, reduced-motion safe)
  if (
    circle &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    const hero = document.getElementById('home');
    hero?.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      circle.style.transform = `translate3d(${nx * 14}px, ${ny * 10}px, 0)`;
    });
    hero?.addEventListener('pointerleave', () => {
      circle.style.transform = 'translate3d(0, 0, 0)';
    });
  }
}

/* --------------------------------------------------------------------------
   Mobile & Tablet Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const btn = document.getElementById('hamburger-btn');
  const drawer = document.getElementById('mobile-nav-drawer');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  if (!btn || !drawer || !backdrop) return;

  const setOpen = (open) => {
    btn.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    backdrop.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  btn.addEventListener('click', () => setOpen(!drawer.classList.contains('is-open')));
  backdrop.addEventListener('click', () => setOpen(false));
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
  });
}

/* --------------------------------------------------------------------------
   Case-Study Drawer & Lightbox
   -------------------------------------------------------------------------- */
function initDrawer() {
  const backdrop = document.getElementById('drawer-backdrop');
  const panel = document.getElementById('drawer-panel');
  const titleEl = document.getElementById('drawer-title');
  const bodyEl = document.getElementById('drawer-body');
  const closeBtn = document.getElementById('drawer-close');
  let lastTrigger = null;

  function open(projectId, trigger) {
    const t = COPY[currentLang];
    const p = t.projects.find((item) => item.id === projectId);
    if (!p) return;
    lastTrigger = trigger || null;
    titleEl.textContent = p.title;
    bodyEl.innerHTML = `
      <div class="drawer-shot" id="drawer-shot-btn">
        <img src="${p.img}" alt="${p.title}" />
      </div>
      <div class="drawer-metrics">
        ${p.metrics
          .map((m) => `<div class="drawer-metric-box"><div class="drawer-metric-num">${m.num}</div><div class="drawer-metric-lbl">${m.lbl}</div></div>`)
          .join('')}
      </div>
      <div class="drawer-tags">${p.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}</div>
      ${p.sim ? '<div id="drawer-sim-mount"></div>' : ''}
      ${p.sections.map((s) => `<div><h4 class="drawer-section-h">${s.h}</h4><p class="drawer-text">${s.p}</p></div>`).join('')}
      ${
        p.visitorLink
          ? `<a href="${SITE_CONFIG.topAcademyVisitorUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width:100%;">${t.btnVisit}</a>`
          : ''
      }
    `;

    bodyEl.querySelector('#drawer-shot-btn')?.addEventListener('click', () => openLightboxFn(p.img, p.title));
    if (p.sim) mountSimulator(bodyEl.querySelector('#drawer-sim-mount'), p.sim, getLang);

    backdrop.classList.add('is-open');
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    backdrop.classList.remove('is-open');
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  }

  openDrawerFn = open;
  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('is-open')) close();
  });
}

function initLightbox() {
  const box = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const title = document.getElementById('lightbox-title');
  const closeBtn = document.getElementById('lightbox-close');
  if (!box || !img) return;

  function open(src, label) {
    img.src = src;
    img.alt = label || 'Preview';
    title.textContent = label || 'Preview';
    box.classList.add('is-open');
    box.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    box.classList.remove('is-open');
    box.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openLightboxFn = open;
  closeBtn.addEventListener('click', close);
  box.addEventListener('click', (e) => {
    if (e.target === box) close();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && box.classList.contains('is-open')) close();
  });
}

/* --------------------------------------------------------------------------
   Scroll Progress, Header Elevation, Active Nav & Reveal Observer
   -------------------------------------------------------------------------- */
function observeReveals() {
  const els = document.querySelectorAll('.reveal:not(.is-visible)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    els.forEach((e) => e.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );
  els.forEach((e) => io.observe(e));
}

function initScrollEffects() {
  const header = document.getElementById('site-header');
  const headerPill = header?.querySelector('.header-inner');
  const bar = document.getElementById('scroll-progress');
  const navLinks = [...document.querySelectorAll('.nav-links a, .mobile-nav-drawer a[href^="#"]')];
  const sections = ['home', 'services', 'about', 'portfolio', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  // Pointer-reactive Apple Liquid Glass sheen on floating header capsule
  if (headerPill && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    headerPill.addEventListener('pointermove', (e) => {
      const r = headerPill.getBoundingClientRect();
      headerPill.style.setProperty('--hx', `${e.clientX - r.left}px`);
      headerPill.style.setProperty('--hy', `${e.clientY - r.top}px`);
    });
  }

  const onScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 24);
    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    const navIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const href = `#${entry.target.id}`;
            navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === href));
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((s) => navIo.observe(s));

    const ringsRow = document.getElementById('skills-rings-row');
    if (ringsRow) {
      const ringIo = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            animateSkillRings();
            ringIo.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      ringIo.observe(ringsRow);
    }
  }
}

/* --------------------------------------------------------------------------
   Contact Form (Static Mailto Handoff) & Toast
   -------------------------------------------------------------------------- */
let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('is-shown');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-shown'), 2800);
}

function initContactAndLinks() {
  document.querySelectorAll('[data-cv-link]').forEach((a) => (a.href = SITE_CONFIG.cvUrl));
  document.querySelectorAll('[data-gh-link]').forEach((a) => (a.href = SITE_CONFIG.githubUrl));
  document.querySelectorAll('[data-wa-link]').forEach((a) => (a.href = SITE_CONFIG.whatsappUrl));
  document.querySelectorAll('[data-ig-link]').forEach((a) => (a.href = SITE_CONFIG.instagramUrl));
  document.querySelectorAll('[data-li-link]').forEach((a) => {
    if (SITE_CONFIG.linkedinUrl) {
      a.href = SITE_CONFIG.linkedinUrl;
      a.hidden = false;
    } else {
      a.hidden = true;
    }
  });
  document.querySelectorAll('[data-email-link]').forEach((a) => {
    a.href = `mailto:${SITE_CONFIG.email}`;
  });

  const form = document.getElementById('contact-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const subject = encodeURIComponent(`[Portfolio] ${fd.get('service') || 'Inquiry'} — ${fd.get('name') || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${fd.get('name')}\nEmail: ${fd.get('email')}\nPhone: ${fd.get('phone') || '-'}\nService: ${fd.get('service') || '-'}\nTimeline: ${fd.get('timeline') || '-'}\n\nDetails:\n${fd.get('details')}`
    );
    showToast(COPY[currentLang].toastEmailSent);
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initLightbox();
  initDrawer();
  initHeroVisual();
  initMobileNav();
  applyLanguage('en');
  initScrollEffects();
  initContactAndLinks();

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'ar' : 'en');
  });
});
