import useRevealOnScroll from '../hooks/useRevealOnScroll';
import { navigate } from '../router';
import { ESSAYS, ESSAY_ORDER } from '../data/essays';

function RouteLink({ to, className, children }) {
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}

function scrollToHead(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  el.focus({ preventScroll: true });
  window.history.replaceState(null, '', `${window.location.pathname}#${id}`);
}

export default function Essay({ slug }) {
  const ref = useRevealOnScroll();
  const e = ESSAYS[slug];
  if (!e) return null;

  const idx = ESSAY_ORDER.indexOf(slug);
  const next = idx < ESSAY_ORDER.length - 1 ? ESSAYS[ESSAY_ORDER[idx + 1]] : null;
  const heads = (e.body || [])
    .map((b, i) => ({ id: `s-${i}`, x: b.x, h2: b.t === 'h2' }))
    .filter((h) => h.h2);

  return (
    <div ref={ref} className="section-dark essay">
      <section className="section essay-head" aria-label={e.title}>
        <div className="container">
          <div className="eyebrow-row reveal">
            <span className="sec-no">{e.no}</span>
            <span className="eyebrow">The Journal · Essay {e.no}</span>
          </div>
          <h1 className="reveal">{e.title}</h1>
          <p className="essay-standfirst reveal">{e.description}</p>
          {e.date ? <p className="essay-date reveal">{e.date}</p> : null}
          <div className="essay-rule reveal" aria-hidden="true" />
          {e.body ? (
            <div className="essay-cols">
              <div className="reading-col essay-body">
                {e.body.map((b, i) =>
                  b.t === 'h2' ? (
                    <h2 key={i} id={`s-${i}`} tabIndex={-1} className="essay-h2 reveal">
                      {b.x}
                    </h2>
                  ) : b.t === 'quote' ? (
                    <blockquote key={i} className="essay-quote reveal">
                      {b.x}
                    </blockquote>
                  ) : (
                    <p key={i} className="essay-para reveal">
                      {b.x}
                    </p>
                  ),
                )}
              </div>
              {heads.length > 0 ? (
                <nav className="essay-index reveal" aria-label="On this page">
                  <p className="essay-index-label">On this page</p>
                  <ol>
                    {heads.map((h) => (
                      <li key={h.id}>
                        <a
                          href={`#${h.id}`}
                          onClick={(ev) => {
                            ev.preventDefault();
                            scrollToHead(h.id);
                          }}
                        >
                          {h.x}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              ) : null}
            </div>
          ) : (
            <div className="reading-col essay-col">
              <div className="screenshot-placeholder reveal">
                <p className="ph-kicker">Essay in preparation</p>
                <p className="ph-label">This essay is still taking shape. The full text will live here.</p>
              </div>
            </div>
          )}
          {e.body && e.linkedin ? (
            <div className="essay-source reveal">
              <p className="sec-body">Originally shared on LinkedIn.</p>
              <p>
                <a
                  href={e.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="u-link essay-source-link"
                >
                  Join the discussion ↗
                </a>
              </p>
            </div>
          ) : null}
        </div>
      </section>

      <div className="container">
        <nav className="essay-trail reveal" aria-label="More essays">
          <ol className="index-list">
            <li className="index-row">
              <RouteLink to="/journal" className="index-row-link">
                <span className="idx">&larr;</span>
                <span className="idx-title">Back to the Journal</span>
              </RouteLink>
            </li>
            {next ? (
              <li className="index-row">
                <RouteLink to={`/journal/${next.slug}`} className="index-row-link">
                  <span className="idx">{next.no}</span>
                  <span className="idx-title">{next.title}</span>
                  <span className="row-arrow" aria-hidden="true">
                    Next essay &rarr;
                  </span>
                </RouteLink>
              </li>
            ) : (
              <li className="index-row">
                <RouteLink to="/connect" className="index-row-link">
                  <span className="idx">05</span>
                  <span className="idx-title">Connect</span>
                  <span className="row-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </RouteLink>
              </li>
            )}
            <li className="index-row">
              <RouteLink to="/selected-work" className="index-row-link">
                <span className="idx">03</span>
                <span className="idx-title">Explore Selected Work</span>
                <span className="row-arrow" aria-hidden="true">
                  &rarr;
                </span>
              </RouteLink>
            </li>
          </ol>
        </nav>
      </div>
    </div>
  );
}
