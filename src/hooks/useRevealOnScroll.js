import { useEffect, useRef } from 'react';

export default function useRevealOnScroll(threshold = 0.15) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            entry.target.style.transitionDelay = `${(i % 4) * 0.08}s`;
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    // If the ref element itself has .reveal, observe it
    if (el.classList.contains('reveal')) {
      io.observe(el);
    }
    // Also observe any child .reveal elements
    el.querySelectorAll('.reveal').forEach((child) => io.observe(child));

    return () => io.disconnect();
  }, [threshold]);

  return ref;
}
