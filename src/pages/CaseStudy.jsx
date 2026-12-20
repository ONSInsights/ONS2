import useRevealOnScroll from '../hooks/useRevealOnScroll';
import { navigate } from '../router';
import { ScreenshotPlaceholder } from '../components/ScreenshotPlaceholder';
import WorkFigure from '../components/WorkFigure';
import { DemoVideoTrigger } from '../components/DemoVideoModal';
import { CASES, CASE_ORDER } from '../data/cases';

// Sidebar key lines — verbatim excerpts from the case copy in src/data/cases.js:
// - weave: "What stayed with me" closing paragraph (cases.js ~l.104)
// - deepclear: brief "Key decision" row (cases.js ~l.122)
// - meshtab: closing paragraph (cases.js ~l.325)
// - museware: final line, ellipsis marks the excerpt (cases.js ~l.454)
const KEYLINES = {
  deepclear: 'Don\u2019t allow automation to manufacture certainty.',
  meshtab: 'The technology may be complicated. The experience shouldn\u2019t have to be.',
  safesignal: 'Safety tools shouldn\u2019t look like safety tools when someone is watching your screen.',
  museware: '\u2026without taking away their agency in the process.',
  weave:
    'It\u2019s about understanding the people who will depend on it and the circumstances in which they\u2019ll use it.',
};

function isPortraitScreen(src) {
  return (
    typeof src === 'string' &&
    (src.includes('safesignal-disguise') || src.includes('Screenshot_20260529'))
  );
}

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

function Block({ block }) {
  if (block.t === 'list') {
    return (
      <ul className="rule-list reveal">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  if (block.t === 'h3') {
    return <h3 className="case-h3 reveal">{block.x}</h3>;
  }
  if (block.t === 'placeholder') {
    return (
      <div className="reveal">
        <ScreenshotPlaceholder label={block.label} />
      </div>
    );
  }
  if (block.t === 'figure') {
    const portrait = isPortraitScreen(block.src);
    return (
      <div className={portrait ? 'reveal case-figure-portrait' : 'reveal'}>
        <WorkFigure src={block.src} alt={block.alt} caption={block.caption} />
      </div>
    );
  }
  if (block.t === 'pull') {
    return (
      <p className="case-pull reveal" aria-hidden="true">
        {block.x}
      </p>
    );
  }
  if (block.t === 'flag') {
    return (
      <div className="case-flag reveal">
        <p className="case-flag-label">{block.label}</p>
        <p className="sec-body">{block.x}</p>
      </div>
    );
  }
  if (block.t === 'distinction') {
    return (
      <div className="case-distinction reveal">
        {block.groups.map((g) => (
          <div key={g.head} className="dist-group">
            <p className="dist-head">{g.head}</p>
            <ul className="rule-list">
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }
  return <p className="sec-body reveal">{block.x}</p>;
}

export default function CaseStudy({ slug, dark }) {
  const ref = useRevealOnScroll();
  const c = CASES[slug];
  if (!c) return null;

  const idx = CASE_ORDER.indexOf(slug);
  const prev = idx > 0 ? CASES[CASE_ORDER[idx - 1]] : null;
  const next = idx < CASE_ORDER.length - 1 ? CASES[CASE_ORDER[idx + 1]] : null;

  return (
    <div ref={ref} className={dark ? 'section-dark' : ''}>
      <section className="section case-head" aria-label={c.name}>
        <div className="container">
          <div className="eyebrow-row reveal">
            <span className="sec-no">Case {c.no}</span>
            <span className="eyebrow">Selected Work · Case {c.no}</span>
          </div>
          <h1 className="reveal">{c.name}</h1>
          <p className="case-tagline reveal">{c.tagline}</p>
          {c.centralIdea ? (
            <div className="central-idea reveal">
              <p className="central-idea-label">Central idea</p>
              <p className="central-idea-line">{c.centralIdea}</p>
            </div>
          ) : null}
          <dl className="meta-rows reveal">
            {c.meta.map(([k, v]) => (
              <div key={k} className="meta-row">
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          {c.context ? <p className="case-context reveal">{c.context}</p> : null}
          <div className="reveal" style={{ marginTop: '36px' }}>
            {typeof c.hero === 'string' ? (
              <ScreenshotPlaceholder label={c.hero} />
            ) : (
              <WorkFigure src={c.hero.src} alt={c.hero.alt} caption={c.hero.caption} />
            )}
          </div>
        </div>
      </section>

      <div className="container case-layout">
        <div className="case-main">
          {c.sections.map((s, si) => (
            <section
              key={s.heading || `notes-${si}`}
              className={s.heading ? 'case-section' : 'case-notes'}
              aria-label={s.heading || 'Demo notes'}
            >
              {s.heading ? <h2 className="case-h2 reveal">{s.heading}</h2> : null}
              <div className="reading-col">
                {s.blocks.map((b, i) => (
                  <Block key={i} block={b} />
                ))}
              </div>
            </section>
          ))}
        </div>

        <aside className="case-aside" aria-label="Project details">
          {c.brief ? (
            <section className="case-brief reveal" aria-label="Project brief">
              <dl className="brief-block">
                {c.brief.map(([k, v]) => (
                  <div key={k} className="brief-row">
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}
          {c.live || c.demoVideo ? (
            <p className="live-line reveal">
              {c.live ? (
                <a href={c.live.url} target="_blank" rel="noreferrer" className="u-link">
                  {c.live.label}
                </a>
              ) : null}
              {c.live && c.demoVideo ? (
                <span className="identity-sep" aria-hidden="true">
                  ·
                </span>
              ) : null}
              {c.demoVideo ? (
                <DemoVideoTrigger video={c.demoVideo} projectName={c.name} className="u-link" />
              ) : null}
            </p>
          ) : null}
          {KEYLINES[slug] ? <p className="case-keyline reveal">{KEYLINES[slug]}</p> : null}
          {c.status ? (
            <section className="case-status reveal" aria-label="Current status">
              <p className="case-status-label">Current status</p>
              <p className="sec-body">{c.status}</p>
            </section>
          ) : null}
        </aside>

        <nav className="case-trail reveal" aria-label="More cases">
          <p className="contents-label eyebrow">More Work</p>
          <ol className="index-list">
            {prev ? (
              <li className="index-row">
                <RouteLink to={`/selected-work/${prev.slug}`} className="index-row-link">
                  <span className="idx">&larr;</span>
                  <span className="idx-title">{prev.name}</span>
                  <span className="row-arrow" aria-hidden="true">
                    Previous case
                  </span>
                </RouteLink>
              </li>
            ) : (
              <li className="index-row">
                <RouteLink to="/selected-work" className="index-row-link">
                  <span className="idx">&larr;</span>
                  <span className="idx-title">All work</span>
                  <span className="row-arrow" aria-hidden="true">
                    Index
                  </span>
                </RouteLink>
              </li>
            )}
            {next ? (
              <li className="index-row">
                <RouteLink to={`/selected-work/${next.slug}`} className="index-row-link">
                  <span className="idx">&rarr;</span>
                  <span className="idx-title">{next.name}</span>
                  <span className="row-arrow" aria-hidden="true">
                    Next case
                  </span>
                </RouteLink>
              </li>
            ) : (
              <li className="index-row">
                <RouteLink to="/selected-work" className="index-row-link">
                  <span className="idx">&rarr;</span>
                  <span className="idx-title">All work</span>
                  <span className="row-arrow" aria-hidden="true">
                    Index
                  </span>
                </RouteLink>
              </li>
            )}
          </ol>
        </nav>
      </div>
    </div>
  );
}
