import { useEffect, useState } from 'react';
import { LensContext, STORAGE_KEY, LENS_VALUES } from './lens-context';

export function LensProvider({ children }) {
  // Always start in 'pictures' so initial client render matches prerendered HTML
  // (prevents React hydration mismatch #418), then sync persisted lens on mount.
  const [lens, setLensState] = useState('pictures');

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (LENS_VALUES.includes(stored) && stored !== 'pictures') {
        setLensState(stored);
      }
    } catch {
      /* storage unavailable — keep default lens */
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.lens = lens;
    }
  }, [lens]);

  const setLens = (next) => {
    if (!LENS_VALUES.includes(next)) return;
    setLensState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable — lens still applies for this session */
    }
  };

  return <LensContext.Provider value={{ lens, setLens }}>{children}</LensContext.Provider>;
}
