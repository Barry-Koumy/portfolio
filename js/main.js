/* ═══════════════════════════════════════════
   Portfolio — Mohamadou Ciré Barry
   1. Thème clair / sombre
   2. Menu mobile (burger)
   3. Lien de nav actif au scroll
   4. Apparition au scroll
   5. Compteurs animés
   6. Année du footer
   ═══════════════════════════════════════════ */

(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ─── 1. THÈME ─── */
  const root = document.documentElement;
  const themeBtn = document.querySelector('.theme-toggle');

  const storedTheme = (() => {
    try { return localStorage.getItem('theme'); } catch { return null; }
  })();

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = storedTheme || (prefersDark ? 'dark' : 'light');

  themeBtn?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* mode privé */ }
  });

  /* ─── 2. MENU MOBILE ─── */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  const closeMenu = () => {
    navLinks?.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
    navToggle?.setAttribute('aria-label', 'Ouvrir le menu');
  };

  navToggle?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });

  // Fermer après un clic sur un lien
  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Fermer avec Échap
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });

  // Fermer si on repasse en desktop
  window.matchMedia('(min-width: 901px)').addEventListener('change', e => {
    if (e.matches) closeMenu();
  });

  /* ─── 3. LIEN ACTIF AU SCROLL ─── */
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = navLinks?.querySelectorAll('a[href^="#"]') ?? [];

  if (sections.length && navAnchors.length) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(s => spy.observe(s));
  }

  /* ─── 4. APPARITION AU SCROLL ─── */
  const revealables = document.querySelectorAll('.reveal');

  if (reduceMotion) {
    revealables.forEach(el => el.classList.add('visible'));
  } else {
    const revealer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry, i) => {
        if (!entry.isIntersecting) return;
        // léger décalage pour un effet en cascade dans une même grille
        entry.target.style.transitionDelay = `${Math.min(i, 4) * 80}ms`;
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealables.forEach(el => revealer.observe(el));
  }

  /* ─── 5. COMPTEURS ANIMÉS ─── */
  const counters = document.querySelectorAll('.stat-num[data-count]');

  const runCounter = el => {
    const target = Number(el.dataset.count);
    const suffix = el.querySelector('span')?.outerHTML ?? '';

    if (reduceMotion || !Number.isFinite(target)) {
      el.innerHTML = target + suffix;
      return;
    }

    const duration = 1400;
    const start = performance.now();

    const step = now => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      el.innerHTML = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  if (counters.length) {
    const counterObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        runCounter(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.6 });

    counters.forEach(c => counterObs.observe(c));
  }

  /* ─── 6. ANNÉE DU FOOTER ─── */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
