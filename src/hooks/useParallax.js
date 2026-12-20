import { useEffect } from 'react';

const MAX_SHIFT = 28;
const MIN_VIEWPORT = 760;

/**
 * Balanced parallax foundation: translates [data-parallax] elements
 * vertically based on their offset from the viewport centre, clamped
 * to ±28px. Skipped entirely under prefers-reduced-motion or on
 * viewports narrower than 760px. Transform-only; no layout effects.
 */
export default function useParallax() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (window.innerWidth < MIN_VIEWPORT) return undefined;

    const els = Array.from(document.querySelectorAll('[data-parallax]'));
    if (els.length === 0) return undefined;

    let raf = 0;
    let ticking = false;

    function update() {
      ticking = false;
      const vh = window.innerHeight;
      const updates = [];
      for (let i = 0; i < els.length; i += 1) {
        const el = els[i];
        if (!el.isConnected) continue;
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) continue;
        const speed = parseFloat(el.getAttribute('data-speed')) || 0.04;
        const offset = rect.top + rect.height / 2 - vh / 2;
        const y = Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, offset * speed));
        updates.push([el, y]);
      }
      for (let i = 0; i < updates.length; i += 1) {
        const [el, y] = updates[i];
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      }
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        raf = window.requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      window.cancelAnimationFrame(raf);
      els.forEach((el) => {
        if (el.isConnected) el.style.transform = '';
      });
    };
  }, []);
}
