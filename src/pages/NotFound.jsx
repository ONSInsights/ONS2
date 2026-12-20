import useRevealOnScroll from '../hooks/useRevealOnScroll';
import { navigate } from '../router';

export default function NotFound() {
  const ref = useRevealOnScroll();

  function go(to, e) {
    if (e) e.preventDefault();
    navigate(to);
  }

  return (
    <div ref={ref} className="stub">
      <div className="container">
        <div className="stub-rule reveal">
          <div className="eyebrow-row" style={{ marginBottom: 0 }}>
            <span className="sec-no">404</span>
            <span className="eyebrow">Not Found</span>
          </div>
        </div>
        <h1 className="reveal">This page hasn&rsquo;t been written yet.</h1>
        <p className="reveal">The chapter you&rsquo;re looking for doesn&rsquo;t exist.</p>
        <div className="stub-links reveal">
          <a
            href="/"
            className="cta-line"
            style={{ marginTop: 0 }}
            onClick={(e) => go('/', e)}
          >
            Back home <span className="arrow" aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </div>
  );
}
