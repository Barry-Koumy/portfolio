/* ═══════════════════════════════════════════
   Portfolio — Mohamadou Ciré Barry
   1. Thème clair / sombre (déjà appliqué dans <head>, ici le bouton)
   2. Menu mobile
   3. Lien de navigation actif au défilement
   4. Apparition au défilement
   5. Onglets des écrans de FAMOU
   6. Copier l'e-mail
   7. Année du pied de page
   ═══════════════════════════════════════════ */

(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  /* ─── 1. THÈME ─── */
  document.querySelector('.theme-toggle')?.addEventListener('click', () => {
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
  navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  window.matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) closeMenu(); });

  /* ─── 3. LIEN ACTIF ─── */
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = navLinks?.querySelectorAll('a[href^="#"]:not(.nav-cta)') ?? [];

  if (sections.length && navAnchors.length) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => spy.observe(s));
  }

  /* ─── 4. APPARITION ─── */
  const revealables = document.querySelectorAll('.reveal');

  if (reduceMotion || !('IntersectionObserver' in window)) {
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

  /* ─── 5. ONGLETS FAMOU ─── */
  const ecran = document.getElementById('ecran-img');
  const ecranTitre = document.getElementById('ecran-titre');
  const onglets = document.querySelectorAll('.onglets [role="tab"]');

  onglets.forEach(btn => {
    btn.addEventListener('click', () => {
      if (!ecran || btn.getAttribute('aria-selected') === 'true') return;
      onglets.forEach(b => b.setAttribute('aria-selected', String(b === btn)));
      ecran.classList.add('change');
      setTimeout(() => {
        ecran.src = btn.dataset.src;
        ecran.alt = btn.dataset.alt;
        if (ecranTitre) ecranTitre.textContent = btn.dataset.titre;
        ecran.classList.remove('change');
      }, reduceMotion ? 0 : 220);
    });
  });

  /* ─── 6. COPIER L'E-MAIL ─── */
  document.querySelectorAll('.copier').forEach(btn => {
    const libelle = btn.textContent;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.texte);
        btn.textContent = 'E-mail copié ✓';
      } catch {
        btn.textContent = btn.dataset.texte; // copie impossible : on affiche l'adresse
      }
      btn.classList.add('ok');
      setTimeout(() => { btn.textContent = libelle; btn.classList.remove('ok'); }, 2500);
    });
  });

  /* ─── 7. ANNÉE ─── */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
