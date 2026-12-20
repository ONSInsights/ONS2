import { useEffect, useState } from 'react';
import { isDarkTopRoute } from '../router';

export function scrollToTopSmooth() {
  if (typeof window === 'undefined') return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
}

export function BackBar({ route, backTarget, onBack }) {
  if (!backTarget) return null;
  const dark = isDarkTopRoute(route);

  return (
    <div className={`page-back-bar${dark ? ' is-dark' : ''}`}>
      <div className="container">
        <button
          type="button"
          className="page-back-btn"
          onClick={onBack}
          aria-label={`Go back to ${backTarget.label}`}
        >
          <span className="page-back-arrow" aria-hidden="true">
            &larr;
          </span>
          <span>Back to {backTarget.label}</span>
        </button>
      </div>
    </div>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;

    function update() {
      raf = 0;
      const y = window.scrollY || window.pageYOffset || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      setVisible(y > 320);
      setProgress(pct);
    }

    function onScroll() {
      if (!raf) raf = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const radius = 15;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - progress);

  return (
    <button
      type="button"
      className={`back-to-top${visible ? ' is-visible' : ''}`}
      onClick={scrollToTopSmooth}
      aria-label="Back to top"
      title="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <svg
        className="back-to-top-ring"
        viewBox="0 0 34 34"
        width="34"
        height="34"
        aria-hidden="true"
      >
        <circle
          className="back-to-top-track"
          cx="17"
          cy="17"
          r={radius}
          fill="none"
          strokeWidth="1.25"
        />
        <circle
          className="back-to-top-progress"
          cx="17"
          cy="17"
          r={radius}
          fill="none"
          strokeWidth="1.5"
          strokeDasharray={circumference}
          strokeDashoffset={strokeOffset}
          strokeLinecap="round"
        />
      </svg>
      <svg
        className="back-to-top-arrow"
        viewBox="0 0 14 14"
        width="13"
        height="13"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M7 11V3.2M7 3.2L3.6 6.6M7 3.2L10.4 6.6"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
