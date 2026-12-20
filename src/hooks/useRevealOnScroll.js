import { useEffect, useRef } from 'react';

export default function useRevealOnScroll(threshold = 0.01) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const revealNow = (node) => {
      if (!node.classList.contains('visible')) {
        node.style.transitionDelay = '0s';
        node.classList.add('visible');
      }
    };

    const isInOrAboveViewport = (node) => {
      const rect = node.getBoundingClientRect();
      return rect.height > 0 && rect.top <= window.innerHeight * 1.05;
    };

    if (typeof IntersectionObserver === 'undefined') {
      if (root.classList.contains('reveal')) revealNow(root);
      root.querySelectorAll('.reveal').forEach(revealNow);
      return undefined;
    }

    const observed = new WeakSet();

    const io = new IntersectionObserver(
      (entries) => {
        let idx = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            if (!entry.target.classList.contains('visible')) {
              entry.target.style.transitionDelay = `${Math.min(idx, 3) * 0.05}s`;
              entry.target.classList.add('visible');
              idx += 1;
            }
            io.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: '0px 0px 80px 0px' },
    );

    const scan = () => {
      const targets = [];
      if (root.classList.contains('reveal')) targets.push(root);
      root.querySelectorAll('.reveal').forEach((child) => targets.push(child));

      targets.forEach((node) => {
        if (node.classList.contains('visible')) return;
        if (isInOrAboveViewport(node)) {
          revealNow(node);
          return;
        }
        if (!observed.has(node)) {
          observed.add(node);
          io.observe(node);
        }
      });
    };

    scan();
    const raf = window.requestAnimationFrame(scan);

    const onScrollOrResize = () => scan();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    let mo = null;
    if (typeof MutationObserver !== 'undefined') {
      mo = new MutationObserver(() => scan());
      mo.observe(root, { childList: true, subtree: true });
    }

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      io.disconnect();
      if (mo) mo.disconnect();
    };
  }, [threshold]);

  return ref;
}
