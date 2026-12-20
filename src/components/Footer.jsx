import { navigate } from '../router';
import { useLens } from '../hooks/useLens';

export default function Footer() {
  const { lens } = useLens();
  const year = new Date().getFullYear();
  const logoSrc = lens === 'pictures' ? '/brand/ons-logo-color.png' : '/brand/ons-logo-graphite.png';

  function goHome(e) {
    e.preventDefault();
    navigate('/');
  }

  return (
    <footer className="colophon">
      <div className="container">
        <div className="colophon-bar">
          <div className="colophon-brand">
            <a
              className="wordmark colophon-logo"
              href="/"
              aria-label="ONSInsights home"
              onClick={goHome}
            >
              <img src={logoSrc} alt="ONSInsights" width="84" />
            </a>
            <span className="colophon-copy">© {year} Osasumwen Ngozi Scott</span>
          </div>

          <div className="colophon-contact" aria-label="Direct links">
            <a href="mailto:hello@onsinsights.com">hello@onsinsights.com</a>
            <span className="colophon-dot" aria-hidden="true">·</span>
            <a
              href="https://linkedin.com/in/osasumwen-scott"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <span className="colophon-dot" aria-hidden="true">·</span>
            <a
              href="/Osasumwen-Ngozi-Scott-CV.pdf"
              target="_blank"
              rel="noreferrer"
            >
              CV (PDF) ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
