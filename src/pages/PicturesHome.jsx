import useRevealOnScroll from '../hooks/useRevealOnScroll';
import useParallax from '../hooks/useParallax';
import { navigate } from '../router';
import { useLens } from '../hooks/useLens';
import { CASES, CASE_ORDER } from '../data/cases';
import { ESSAYS, FEATURED_HOMEPAGE_ESSAYS } from '../data/essays';
import HomeInvitation from '../components/HomeInvitation';
import { DemoVideoTrigger } from '../components/DemoVideoModal';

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

function briefRow(brief, label) {
  if (!Array.isArray(brief)) return '';
  const row = brief.find((r) => r && r[0] === label);
  return row ? String(row[1]).replace(/\.$/, '') : '';
}

const COLLAGE = [
  {
    src: '/assets/aistudio/55a6e311-2fe4-444b-8e1a-45874cc6971e_212a9249.jpg',
    alt: 'Portrait of Osasumwen Ngozi Scott wearing a black shirt and striped tie',
    caption: 'Osasumwen Ngozi Scott',
    pos: 'center 15%',
    eager: true,
  },
  {
    src: '/assets/aistudio/IMG_2896_b6834305.jpg',
    alt: 'Osasumwen smiling beside the solar-powered egg incubator cabinet in a workshop',
    caption: 'Incubator Build',
    pos: 'center 18%',
    eager: true,
  },
  {
    src: '/assets/aistudio/IMG_2898_959e2113.jpg',
    alt: 'Osasumwen driving a tractor at the University of Benin agricultural engineering farm',
    caption: 'UNIBEN Engineering',
    pos: 'center center',
    eager: false,
  },
  {
    src: '/assets/aistudio/IMG_4216_82b5ca4f.jpg',
    alt: 'Silhouetted fingers pinching a golden sunset on the horizon',
    caption: 'Perspective',
    pos: 'center center',
    eager: false,
  },
];

const JOURNEY = [
  {
    period: '2019–2020',
    title: 'Maritime Studies & ICT',
    sub: 'First pivot: questioning where curiosity fits',
  },
  {
    period: '2020–2024',
    title: 'Agricultural Engineering (2:1)',
    sub: 'UNIBEN · Solar-powered egg incubator',
  },
  {
    period: '2020–2024',
    title: 'NAIPES · Work Study · NIFOR',
    sub: 'Leadership, administration & fabrication',
  },
  {
    period: '2025',
    title: 'Kiddies Books Emporium',
    sub: '10,000+ books taxonomy & WhatsApp fulfilment',
  },
  {
    period: '2025–2026',
    title: 'NYSC & NIAE',
    sub: 'Delta State Tractor Hiring Agency & outreach',
  },
  {
    period: '2026',
    title: 'Product Management',
    sub: 'TSAcademy · Five live products & prototypes',
  },
];

const SHOWCASE_META = {
  deepclear: {
    domain: 'AI Verification',
    tone: 'deepclear',
    logo: '/projects/deepclear-logo.png',
    shot: '/assets/aistudio/image__1__e1e74b9d.png',
    shotAlt: 'DeepClear Studios 5-agent clearance swarm flagging $650K exposure and holding distribution',
    highlight: 'Fail-closed Clearance Gate · $650K → $0 Safe Harbor · Form E&O-2026 Binder',
  },
  meshtab: {
    domain: 'Cross-Border Fintech',
    tone: 'meshtab',
    logo: '/projects/meshtab-logo.svg',
    shot: '/assets/aistudio/image_2ff87e4e.png',
    shotAlt: 'MeshTab Netting Theater collapsing 8 un-netted transfers into 3 direct AUSD settlements',
    highlight: '8 transfers → 3 AUSD settlements · ~1.28s median on Monad Testnet · Agora follow-up',
  },
  safesignal: {
    domain: 'Personal Safety',
    tone: 'safesignal',
    logo: '/projects/safesignal-logo.svg',
    shot: '/assets/aistudio/image__7__dee849d4.png',
    shotAlt: 'SafeSignal stealth home interface with 2-second hold alert, anonymous mode and 10-minute check-in timer',
    highlight: 'Solo TSAcademy build · 12 lived-experience interviews · 8/8 reported in < 60s · Calculator disguise',
  },
  museware: {
    domain: 'Creative AI Tools',
    tone: 'museware',
    logo: '/projects/museware-logo.svg',
    shot: '/assets/aistudio/image_44849e3d.png',
    shotAlt: 'Museware landing page showing Describe it, Approve the plan, Watch it build alongside live canvas',
    highlight: 'Blueprint → Approve → Verified build · Editable visual canvas · One batch, one undo',
  },
  weave: {
    domain: 'Workforce Operations',
    tone: 'weave',
    logo: '/projects/weave-logo.png',
    shot: '/assets/aistudio/image_da0eb5c7.png',
    shotAlt: 'WEAVE manager dashboard for Lagos Coffee Co. showing shifts, team overview and open coverage',
    highlight: '50+ discovery responses · 10-person team · 28-second shift-claim flow',
  },
};

export default function PicturesHome() {
  const ref = useRevealOnScroll();
  useParallax();
  const { setLens } = useLens();

  return (
    <div ref={ref} className="pic-page">
      {/* COVER + COMPOSED 2x2 UNIFORM PHOTO COLLAGE */}
      <section className="section pic-cover" aria-label="Cover in pictures">
        <div className="container">
          <div className="masthead pic-masthead reveal">
            <span className="masthead-name">ONSINSIGHTS</span>
            <span className="masthead-meta">
              <span className="masthead-segment">OSASUMWEN NGOZI SCOTT</span>
              <span className="masthead-dot" aria-hidden="true">·</span>
              <span className="masthead-segment">PRODUCT MANAGER · UTC +1</span>
            </span>
          </div>
          <div className="pic-cover-grid pic-cover-collage">
            <div className="pic-cover-copy">
              <p className="eyebrow pic-eyebrow reveal font-hand">In pictures, let me show you.</p>
              <h1 className="reveal">There&rsquo;s more than one way to be a person.</h1>
              <p className="cover-second reveal">
                Somewhere between understanding how things work and wondering how they could work
                better, I found Product Management.
              </p>
              <p className="pic-intro-lead reveal">
                I&rsquo;m <strong>Osasumwen Ngozi Scott</strong>, an Agricultural Engineer turned
                Product Manager who loves asking sharper questions, untangling messy systems, and
                building AI-enabled products that actually hold up in real life.
              </p>
              <p className="identity-links pic-identity-links reveal">
                <a
                  href="https://linkedin.com/in/osasumwen-scott"
                  target="_blank"
                  rel="noreferrer"
                  className="u-link"
                >
                  LinkedIn ↗
                </a>
                <span className="identity-sep" aria-hidden="true">·</span>
                <a href="mailto:hello@onsinsights.com" className="u-link">
                  Email ↗
                </a>
                <span className="identity-sep" aria-hidden="true">·</span>
                <a
                  href="/Osasumwen-Ngozi-Scott-CV.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="u-link"
                >
                  CV (PDF) ↗
                </a>
              </p>
              <div className="pic-cover-actions reveal">
                <a
                  href="#selected-work"
                  className="cta-line"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('selected-work')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Come see what I&rsquo;ve been building{' '}
                  <span className="arrow" aria-hidden="true">&darr;</span>
                </a>
              </div>
            </div>

            <div className="collage-wrap reveal" aria-label="Visual introduction collage">
              <div className="collage-grid">
                {COLLAGE.map((item, i) => (
                  <figure key={item.caption} className={`taped-photo taped-tile-${i + 1}`}>
                    <span className="tape-strip" aria-hidden="true" />
                    <img
                      src={item.src}
                      alt={item.alt}
                      style={{ objectPosition: item.pos }}
                      loading={item.eager ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                    <figcaption>{item.caption}</figcaption>
                  </figure>
                ))}
              </div>
              <p className="collage-note font-hand" aria-hidden="true">
                Engineer. Maker. Explorer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL POSITIONING INVITATION — BRIDGE FROM HERO TO PROOF */}
      <HomeInvitation />

      {/* 01 — EDITORIAL EXHIBITION GALLERY: ALL FIVE PRODUCTS LIVE & LARGE */}
      <section
        id="selected-work"
        className="section section-dark pic-showcase-band"
        aria-label="Selected work in pictures"
      >
        <div className="container">
          <div className="eyebrow-row reveal">
            <span className="sec-no">01</span>
            <span className="eyebrow">Things I&rsquo;ve Been Building</span>
          </div>
          <div className="pic-showcase-head reveal">
            <h2 className="sec-head">
              Ideas are interesting. Seeing what they become is even better.
            </h2>
            <p className="pic-showcase-lede">
              Five things I&rsquo;ve helped bring to life, from AI workflows that know when to
              pause, to safer ways to ask for help, to making group money less awkward. Open any
              of them to see how they came together.
            </p>
          </div>

          <div className="work-exhibit-grid">
            {CASE_ORDER.map((slug, index) => {
              const c = CASES[slug];
              const m = SHOWCASE_META[slug];
              const role = briefRow(c.brief, 'Role');
              const featured = index === 0;
              return (
                <article
                  key={slug}
                  className={`work-exhibit-card reveal${featured ? ' is-featured' : ''}`}
                >
                  <div className={`work-exhibit-stage tone-${m.tone}`}>
                    <div className="work-exhibit-window">
                      <div className="work-exhibit-chrome" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </div>
                      <img
                        src={m.shot}
                        alt={m.shotAlt}
                        loading={featured ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                    </div>
                  </div>

                  <div className="work-exhibit-body">
                    <div>
                      <div className="work-exhibit-top">
                        <p className="work-exhibit-kicker">
                          <span className="work-exhibit-no">{c.no}</span>
                          <span className="work-exhibit-sep" aria-hidden="true">/</span>
                          <span>{m.domain}</span>
                        </p>
                        <span className="work-exhibit-logo" aria-hidden="true">
                          <img src={m.logo} alt="" loading="lazy" />
                        </span>
                      </div>

                      <h3 className="work-exhibit-name">
                        <RouteLink
                          to={`/selected-work/${slug}`}
                          className="work-exhibit-card-link"
                        >
                          {c.name}
                        </RouteLink>
                      </h3>

                      <p className="work-exhibit-tagline">{c.tagline}</p>
                      <p className="work-exhibit-proof">{m.highlight}</p>
                      {role ? <p className="work-exhibit-role">Role: {role}</p> : null}
                    </div>

                    <div className="work-exhibit-footer">
                      <span className="work-exhibit-cta" aria-hidden="true">
                        Read case study <span className="work-exhibit-arrow">&rarr;</span>
                      </span>
                      {c.live || c.demoVideo ? (
                        <div className="work-exhibit-links">
                          {c.live ? (
                            <a
                              href={c.live.url}
                              target="_blank"
                              rel="noreferrer"
                              className="work-exhibit-live"
                            >
                              {c.live.label}
                            </a>
                          ) : null}
                          {c.demoVideo ? (
                            <DemoVideoTrigger
                              video={c.demoVideo}
                              projectName={c.name}
                              className="work-exhibit-live"
                            />
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="pic-showcase-foot reveal">
            <RouteLink to="/selected-work" className="cta-line">
              See all five up close <span className="arrow" aria-hidden="true">&rarr;</span>
            </RouteLink>
          </div>
        </div>
      </section>

      {/* 02 — MY JOURNEY AT A GLANCE */}
      <section className="section pic-timeline-section" aria-label="My journey at a glance">
        <div className="container">
          <div className="eyebrow-row reveal">
            <span className="sec-no">02</span>
            <span className="eyebrow">How I Got Here</span>
          </div>
          <h2 className="sec-head reveal">
            It wasn&rsquo;t a straight line, and honestly, that&rsquo;s the best part.
          </h2>
          <ol className="journey-glance reveal">
            {JOURNEY.map((step) => (
              <li key={step.title} className="journey-step">
                <span className="journey-period">{step.period}</span>
                <span className="journey-dot" aria-hidden="true" />
                <strong className="journey-title">{step.title}</strong>
                <span className="journey-sub">{step.sub}</span>
              </li>
            ))}
          </ol>
          <div className="journey-foot reveal">
            <p className="pic-timeline-note">
              The story is told in chapters; the life happened in this order.
            </p>
            <RouteLink to="/my-story" className="cta-line">
              Walk through my story <span className="arrow" aria-hidden="true">&rarr;</span>
            </RouteLink>
          </div>
        </div>
      </section>

      {/* 03 — CURATED 3 FEATURED ESSAYS */}
      <section className="section pic-essays-band rule-top" aria-label="Featured essays">
        <div className="container">
          <div className="eyebrow-row reveal">
            <span className="sec-no">03</span>
            <span className="eyebrow">The Journal · Featured Essays</span>
          </div>
          <h2 className="sec-head reveal">
            Thoughts I couldn&rsquo;t quite leave in my head.
          </h2>
          <p className="sec-lede reveal">
            Little observations, product rabbit holes, and questions that stayed with me long after
            the conversation ended. Three good places to start:
          </p>
          <ol className="pic-essays reveal">
            {FEATURED_HOMEPAGE_ESSAYS.map((slug) => {
              const e = ESSAYS[slug];
              return (
                <li key={slug} className="pic-essay-card">
                  <RouteLink to={`/journal/${slug}`} className="pic-essay-link">
                    <span className="pic-essay-no">{e.no}</span>
                    <span className="pic-essay-title">{e.title}</span>
                    <span className="pic-essay-desc">{e.description}</span>
                    <span className="pic-essay-date">
                      Read essay <span aria-hidden="true">&rarr;</span>
                    </span>
                  </RouteLink>
                </li>
              );
            })}
          </ol>
          <div className="reveal" style={{ marginTop: '28px' }}>
            <RouteLink to="/journal" className="cta-line">
              Wander into the Journal (all 9 essays){' '}
              <span className="arrow" aria-hidden="true">&rarr;</span>
            </RouteLink>
          </div>
        </div>
      </section>

      {/* CLOSING — FIRST-PERSON, WARM INVITATION */}
      <section className="section section-dark pic-close" aria-label="Closing">
        <div className="container">
          <p className="closing-huge reveal">Still becoming. Still curious.</p>
          <p className="pic-close-note reveal">
            There&rsquo;s a lot more behind the pictures: the detours, the why, and the stories in
            between.
          </p>
          <button
            type="button"
            className="pic-switch pic-switch-dark reveal"
            onClick={() => setLens('story')}
          >
            Switch to <span className="cta-word">STORY</span> to read it in my words
          </button>
        </div>
      </section>
    </div>
  );
}
