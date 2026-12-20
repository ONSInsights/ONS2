import { useEffect, useState } from 'react';
import { NAV_LINKS, navigate } from '../router';
import { useLens } from '../hooks/useLens';

function stashScroll() {
  if (typeof window !== 'undefined') {
    window.__onsLensScroll = window.scrollY;
  }
}

function LensToggle({ idPrefix, compact }) {
  const { lens, setLens } = useLens();
  return (
    <div className={`lens-toggle${compact ? ' lens-toggle-compact' : ''}`} role="group" aria-label="View mode">
      <button
        type="button"
        id={`${idPrefix}-lens-pictures`}
        className={`lens-btn${lens === 'pictures' ? ' active' : ''}`}
        aria-pressed={lens === 'pictures'}
        onClick={() => { stashScroll(); setLens('pictures'); }}
      >
        In Pictures
      </button>
      <span className="lens-divider" aria-hidden="true" />
      <button
        type="button"
        id={`${idPrefix}-lens-story`}
        className={`lens-btn${lens === 'story' ? ' active' : ''}`}
        aria-pressed={lens === 'story'}
        onClick={() => { stashScroll(); setLens('story'); }}
      >
        Story
      </button>
    </div>
  );
}

export default function Navbar({ route }) {
  const { lens } = useLens();
  const [menuOpen, setMenuOpen] = useState(false);
  const logoSrc = lens === 'pictures' ? '/brand/ons-logo-color.png' : '/brand/ons-logo-graphite.png';

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') setMenuOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  function go(path, e) {
    if (e) e.preventDefault();
    setMenuOpen(false);
    navigate(path);
  }

  return (
    <>
      <header className="site-nav">
        <div className="nav-inner">
          <a className="wordmark" href="/" aria-label="ONSInsights home" onClick={(e) => go('/', e)}>
            <img className="wordmark-img" src={logoSrc} alt="ONSInsights" height="36" />
          </a>
          <nav aria-label="Primary">
            <ul className="nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    aria-current={route === link.path ? 'page' : undefined}
                    onClick={(e) => go(link.path, e)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav-actions">
            <div className="lens-toggle-bar">
              <LensToggle idPrefix="nav" compact />
            </div>
            <button
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu-top">
          <a className="wordmark" href="/" aria-label="ONSInsights home" onClick={(e) => go('/', e)}>
            <img className="wordmark-img" src={logoSrc} alt="ONSInsights" height="32" />
          </a>
          <button className="mobile-menu-close" onClick={() => setMenuOpen(false)}>
            Close
          </button>
        </div>
        <div className="lens-toggle-mobile">
          <LensToggle idPrefix="mobile" />
        </div>
        <nav aria-label="Mobile">
          <ol>
            {NAV_LINKS.map((link, i) => (
              <li key={link.path}>
                <span className="sec-no">0{i + 1}</span>
                <a
                  href={link.path}
                  aria-current={route === link.path ? 'page' : undefined}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={(e) => go(link.path, e)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <p className="mobile-menu-foot">A personal publication · Osasumwen Ngozi Scott</p>
      </div>
    </>
  );
}
