// Decode text scramble engine with extended, deliberate reveal cadence (~1350ms).
(function () {
  'use strict';

  window.ldApp = window.ldApp || {};

  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#_+';
  const activeTimers = new WeakMap();

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function decodeElement(el, customText, durationMs = 1350) {
    if (!el) return;
    const finalText = typeof customText === 'string'
      ? customText
      : (el.getAttribute('data-decode-target') || el.textContent.trim());

    el.setAttribute('data-decode-target', finalText);

    if (prefersReducedMotion() || !finalText) {
      el.textContent = finalText;
      return;
    }

    const prevRaf = activeTimers.get(el);
    if (prevRaf) cancelAnimationFrame(prevRaf);

    const chars = Array.from(finalText);
    const total = chars.length;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const linear = Math.min(1, elapsed / durationMs);
      // Slight ease-out so the last characters settle visibly and smoothly
      const eased = 1 - Math.pow(1 - linear, 1.65);
      const lockedCount = Math.floor(eased * total);

      let out = '';
      for (let i = 0; i < total; i++) {
        const ch = chars[i];
        if (ch === ' ' || ch === '\n') {
          out += ch;
        } else if (i < lockedCount) {
          out += ch;
        } else {
          // Tick glyphs every ~65ms so each scramble frame is legible, not a frantic blur
          const randIdx = (i * 11 + Math.floor(elapsed / 65)) % GLYPHS.length;
          out += GLYPHS[randIdx];
        }
      }

      el.textContent = out;

      if (linear < 1) {
        const id = requestAnimationFrame(step);
        activeTimers.set(el, id);
      } else {
        el.textContent = finalText;
        activeTimers.delete(el);
      }
    }

    const id = requestAnimationFrame(step);
    activeTimers.set(el, id);
  }

  function initScrollDecode() {
    const targets = document.querySelectorAll('[data-decode]');
    if (!targets.length) return;

    targets.forEach((el) => {
      if (!el.getAttribute('data-decode-target')) {
        el.setAttribute('data-decode-target', el.textContent.trim());
      }
    });

    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.dataset.decodedOnce) {
          entry.target.dataset.decodedOnce = 'true';
          decodeElement(entry.target, undefined, 1380);
        }
      });
    }, { threshold: 0.16 });

    targets.forEach((el) => observer.observe(el));
  }

  window.ldApp.decodeElement = decodeElement;

  document.addEventListener('DOMContentLoaded', initScrollDecode);
})();
