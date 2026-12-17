// Theme controller (Dark = Lime, Light = Aqua), navigation scrollspy, mobile drawer, and scroll reveal.
(function () {
  'use strict';

  window.ldApp = window.ldApp || {};

  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  const themeLabel = document.getElementById('theme-label');

  function applyTheme(theme) {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      if (themeIcon) themeIcon.textContent = '☼';
      if (themeLabel) themeLabel.textContent = 'Claro';
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (themeIcon) themeIcon.textContent = '◐';
      if (themeLabel) themeLabel.textContent = 'Noche';
    }
    localStorage.setItem('ld-alt-theme', theme);
  }

  const urlParams = new URLSearchParams(window.location.search);
  const urlTheme = urlParams.get('theme');

  applyTheme(urlTheme === 'light' || urlTheme === 'dark' ? urlTheme : (localStorage.getItem('ld-alt-theme') || 'dark'));

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const next = isLight ? 'dark' : 'light';
      applyTheme(next);
      window.ldApp.showToast(next === 'light' ? 'Modo Claro · Aqua' : 'Modo Noche · Lima');
    });
  }

  const toastEl = document.getElementById('site-toast');
  let toastTimer = null;

  window.ldApp.showToast = function (msg, duration = 2600) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    if (toastTimer) clearTimeout(toastTimer);
    toastEl.classList.remove('show');
    void toastEl.offsetWidth;
    toastEl.classList.add('show');
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
      toastTimer = null;
    }, duration);
  };

  // Navigation ScrollSpy
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link[href^="#"]');

  function handleScrollSpy() {
    if (!navLinks.length) return;
    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }
  window.addEventListener('scroll', handleScrollSpy, { passive: true });

  // Mobile Drawer
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerClose = document.getElementById('drawer-close-btn');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function openDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (drawerClose) drawerClose.focus();
  }

  function closeDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  drawerLinks.forEach((l) => l.addEventListener('click', closeDrawer));

  if (mobileDrawer) {
    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) closeDrawer();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  // Scroll Reveal Observer
  let revealObserver = null;
  window.ldApp.observeRevealItems = function () {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal-item').forEach((el) => el.classList.add('revealed'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      }, { threshold: 0.08 });
    }
    document.querySelectorAll('.reveal-item:not(.revealed)').forEach((el) => revealObserver.observe(el));
  };

  document.addEventListener('DOMContentLoaded', () => {
    window.ldApp.observeRevealItems();
  });
})();
