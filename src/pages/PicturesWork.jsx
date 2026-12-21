import { useState } from 'react';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import useParallax from '../hooks/useParallax';
import { navigate } from '../router';
import { CASES, CASE_ORDER } from '../data/cases';
import { DemoVideoTrigger } from '../components/DemoVideoModal';

const WORK_DOMAINS = {
  deepclear: 'AI Verification',
  meshtab: 'Cross-Border Fintech',
  safesignal: 'Personal Safety',
  museware: 'Creative AI Tools',
  weave: 'Workforce Operations',
};

const LOGOS = {
  deepclear: '/projects/deepclear-logo.png',
  meshtab: '/projects/meshtab-logo.svg',
  safesignal: '/projects/safesignal-logo.svg',
  museware: '/projects/museware-logo.svg',
  weave: '/projects/weave-logo.png',
};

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

function LiveLink({ live, demoVideo, projectName, dark }) {
  if (!live && !demoVideo) return null;
  return (
    <p className={dark ? 'live-line live-line-dark' : 'live-line'}>
      {live ? (
        <a href={live.url} target="_blank" rel="noreferrer" className="u-link">
          {live.label}
        </a>
      ) : null}
      {live && demoVideo ? (
        <span className="identity-sep" aria-hidden="true">
          ·
        </span>
      ) : null}
      {demoVideo ? (
        <DemoVideoTrigger video={demoVideo} projectName={projectName} className="u-link" />
      ) : null}
    </p>
  );
}

function Brief({ items }) {
  if (!items) return null;
  return (
    <dl className="brief-block" aria-label="Project brief">
      {items.map(([k, v]) => (
        <div key={k} className="brief-row">
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProjectHeader({ slug, no, name }) {
  return (
    <div className="pw-head-meta">
      <span className="work-no" aria-hidden="true">
        {no}
      </span>
      <div className="pw-head-badge">
        <span className="pw-logo-chip" aria-hidden="true">
          <img src={LOGOS[slug]} alt="" loading="lazy" />
        </span>
        <span className="pw-domain-tag">{WORK_DOMAINS[slug]}</span>
      </div>
      <h2 className="work-name">{name}</h2>
    </div>
  );
}

function GalleryFrame({ tone, src, alt, caption, children }) {
  return (
    <figure className={`pw-stage tone-${tone}`}>
      <div className="pw-window">
        <div className="pw-window-chrome" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        {children || <img src={src} alt={alt} loading="lazy" decoding="async" />}
      </div>
      {caption ? <figcaption className="pw-caption">{caption}</figcaption> : null}
    </figure>
  );
}

function MeshTabCompareStage() {
  const [pos, setPos] = useState(50);
  const pct = Math.min(100, Math.max(0, pos));
  return (
    <GalleryFrame
      tone="meshtab"
      caption="Drag to compare: 8 un-netted transfers collapsed into 3 direct AUSD settlements"
    >
      <div className="compare pw-compare" aria-label="MeshTab debt netting before and after">
        <img
          className="compare-base"
          src="/assets/aistudio/image_2ff87e4e.png"
          alt="After netting: 3 direct AUSD settlements across four participants"
          loading="lazy"
          draggable={false}
        />
        <div
          className="compare-before"
          style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
          aria-hidden="true"
        >
          <img
            src="/assets/aistudio/image__3__a83e91bd.png"
            alt=""
            loading="lazy"
            draggable={false}
          />
        </div>
        <span className="compare-divider" style={{ left: `${pct}%` }} aria-hidden="true" />
        <span className="compare-tag compare-tag-before">8 Un-Netted</span>
        <span className="compare-tag compare-tag-after">3 Direct AUSD</span>
        <input
          className="compare-range"
          type="range"
          min="0"
          max="100"
          value={pct}
          aria-label="Compare MeshTab before and after debt netting"
          onChange={(e) => setPos(Number(e.target.value))}
          onPointerDown={(e) => {
            const el = e.currentTarget.parentElement;
            if (!el) return;
            const move = (ev) => {
              const r = el.getBoundingClientRect();
              const x = (ev.clientX - r.left) / (r.width || 1);
              setPos(Math.round(Math.min(1, Math.max(0, x)) * 100));
            };
            move(e.nativeEvent);
            const up = () => {
              window.removeEventListener('pointermove', move);
              window.removeEventListener('pointerup', up);
            };
            window.addEventListener('pointermove', move);
            window.addEventListener('pointerup', up);
          }}
        />
      </div>
    </GalleryFrame>
  );
}

function SafeSignalVisualStage() {
  const [view, setView] = useState('workspace');
  const views = {
    workspace: {
      src: CASES.safesignal.hero.src,
      alt: CASES.safesignal.hero.alt,
      caption: CASES.safesignal.hero.caption,
      portrait: false,
    },
    disguise: {
      src: '/projects/screens/safesignal-disguise.jpg',
      alt: 'SafeSignal calculator-style cover screen with subtle hold 5s to return prompt',
      caption: 'Cover screen: looks like an ordinary calculator ("hold 5s to return")',
      portrait: true,
    },
    shield: {
      src: '/assets/aistudio/Screenshot_20260529-063953_1_5f645630.jpg',
      alt: 'SafeSignal active 10-minute check-in timer counting down with tap to cancel safety control',
      caption: 'Active shield: 10-minute check-in countdown with automatic escalation',
      portrait: true,
    },
  };
  const active = views[view];
  return (
    <div className="pw-safesignal-wrap">
      <div className="pw-stage-tabs" role="group" aria-label="SafeSignal screen view">
        <button
          type="button"
          className={`pw-stage-tab${view === 'workspace' ? ' is-active' : ''}`}
          aria-pressed={view === 'workspace'}
          onClick={() => setView('workspace')}
        >
          Stealth Home
        </button>
        <button
          type="button"
          className={`pw-stage-tab${view === 'disguise' ? ' is-active' : ''}`}
          aria-pressed={view === 'disguise'}
          onClick={() => setView('disguise')}
        >
          Calculator Disguise
        </button>
        <button
          type="button"
          className={`pw-stage-tab${view === 'shield' ? ' is-active' : ''}`}
          aria-pressed={view === 'shield'}
          onClick={() => setView('shield')}
        >
          Check-In Shield
        </button>
      </div>
      <GalleryFrame tone="safesignal" caption={active.caption}>
        <div className={active.portrait ? 'pw-portrait-well' : ''}>
          <img src={active.src} alt={active.alt} loading="lazy" decoding="async" />
        </div>
      </GalleryFrame>
    </div>
  );
}

export default function PicturesWork() {
  const ref = useRevealOnScroll();
  useParallax();

  return (
    <div ref={ref} className="pw-page">
      {/* HEAD */}
      <section className="section work-head" aria-label="Selected work, in pictures">
        <div className="container">
          <div className="work-hero-grid">
            <div className="work-hero-copy">
              <div className="eyebrow-row reveal">
                <span className="sec-no">03</span>
                <span className="eyebrow">Selected Work · Visual Edition</span>
              </div>
              <h1 className="reveal">Some things I&rsquo;ve been working on</h1>
              <p className="cover-second reveal">
                A collection of problems I&rsquo;ve explored, ideas I&rsquo;ve questioned, and
                products I&rsquo;ve helped bring to life. Each one taught me something about
                people, technology, and what it takes to make an idea work in the real world.
              </p>
            </div>
            <nav className="work-jump-index reveal" aria-label="Jump to product">
              <p className="work-jump-label">Index · Five Products</p>
              <ol className="work-jump-list">
                {CASE_ORDER.map((slug) => {
                  const c = CASES[slug];
                  return (
                    <li key={slug}>
                      <a
                        href={`#work-${slug}`}
                        className="work-jump-link"
                        onClick={(e) => {
                          e.preventDefault();
                          document
                            .getElementById(`work-${slug}`)
                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                      >
                        <span className="work-jump-no">{c.no}</span>
                        <span className="work-jump-name">{c.name}</span>
                        <span className="work-jump-domain">{WORK_DOMAINS[slug]}</span>
                        <span className="work-jump-arrow" aria-hidden="true">
                          &darr;
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL EVIDENCE — graphite band */}
      <section className="section-dark evidence-band" aria-label="Professional evidence">
        <div className="container">
          <div className="evidence-block reveal">
            <p className="evidence-heading">PROFESSIONAL EVIDENCE</p>
            <dl className="evidence-rows">
              <div className="evidence-row">
                <dt>Role Focus</dt>
                <dd>
                  Product Manager · Associate Product Manager
                  <span className="evidence-locale">UTC +1</span>
                </dd>
              </div>
              <div className="evidence-row">
                <dt>Methods</dt>
                <dd>
                  Product discovery and user research · Problem definition and validation ·
                  Product strategy and prioritisation · PRDs and product requirements ·
                  Interactive prototyping and workflow design · Cross-functional collaboration ·
                  AI-enabled product design
                </dd>
              </div>
              <div className="evidence-row">
                <dt>Tools</dt>
                <dd>
                  Notion · Jira · Trello · Slack · Claude · ChatGPT · Gemini · Lovable · Replit ·
                  Google AI Studio · Figma · Canva · Excel · PowerPoint · Google Workspace
                </dd>
              </div>
              <div className="evidence-row">
                <dt>CV</dt>
                <dd>
                  <a
                    href="/Osasumwen-Ngozi-Scott-CV.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="u-link"
                  >
                    View CV ↗
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="container work-overviews pw-overviews">
        {/* 01 DEEPCLEAR STUDIOS — deep espresso gallery surface */}
        <article
          id="work-deepclear"
          className="work-block wb-dark pw-block pw-block-dark reveal"
          aria-label="DeepClear Studios overview"
        >
          <div className="wb-visual">
            <GalleryFrame
              tone="deepclear"
              src={CASES.deepclear.hero.src}
              alt={CASES.deepclear.hero.alt}
              caption={CASES.deepclear.hero.caption}
            />
          </div>
          <div className="wb-text">
            <ProjectHeader slug="deepclear" no="01" name="DeepClear Studios" />
            <p className="work-tagline">{CASES.deepclear.tagline}</p>
            <p className="work-desc">
              Fail-closed human oversight and Form E&amp;O-2026 verification for AI-assisted film
              workflows.
            </p>
            <Brief items={CASES.deepclear.brief} />
            <div className="wb-actions">
              <RouteLink to="/selected-work/deepclear" className="cta-line">
                Read the case study <span className="arrow" aria-hidden="true">&rarr;</span>
              </RouteLink>
              <LiveLink live={CASES.deepclear.live} projectName={CASES.deepclear.name} dark />
            </div>
          </div>
        </article>

        {/* 02 MESHTAB — warm sandstone gallery surface with before/after netting slider */}
        <article
          id="work-meshtab"
          className="work-block wb-ledger pw-block pw-block-sand reveal"
          aria-label="MeshTab overview"
        >
          <div className="wb-text">
            <ProjectHeader slug="meshtab" no="02" name="MeshTab" />
            <p className="work-tagline">{CASES.meshtab.tagline}</p>
            <p className="work-desc">
              USD-locked multi-currency group expense netting collapsing 8 transfers into 3 direct
              AUSD settlements on Monad Testnet.
            </p>
            <div className="central-idea">
              <p className="central-idea-label">Central idea</p>
              <p className="central-idea-line">{CASES.meshtab.centralIdea}</p>
            </div>
            <Brief items={CASES.meshtab.brief} />
            <div className="wb-actions">
              <RouteLink to="/selected-work/meshtab" className="cta-line">
                Read the case study <span className="arrow" aria-hidden="true">&rarr;</span>
              </RouteLink>
              <LiveLink live={CASES.meshtab.live} projectName={CASES.meshtab.name} />
            </div>
          </div>
          <div className="wb-visual">
            <MeshTabCompareStage />
          </div>
        </article>

        {/* 03 SAFESIGNAL — deep slate stealth gallery surface with interactive screen switcher */}
        <article
          id="work-safesignal"
          className="work-block wb-dark pw-block pw-block-slate reveal"
          aria-label="SafeSignal overview"
        >
          <div className="wb-visual">
            <SafeSignalVisualStage />
          </div>
          <div className="wb-text">
            <ProjectHeader slug="safesignal" no="03" name="SafeSignal" />
            <p className="work-tagline">{CASES.safesignal.tagline}</p>
            <p className="work-desc">
              Discreet, calculator-disguised personal safety reporting shaped by lived experience,
              12 discovery interviews and an 8-participant usability study.
            </p>
            <div className="central-idea">
              <p className="central-idea-label">Central idea</p>
              <p className="central-idea-line">{CASES.safesignal.centralIdea}</p>
            </div>
            <Brief items={CASES.safesignal.brief} />
            <div className="wb-actions">
              <RouteLink to="/selected-work/safesignal" className="cta-line">
                Read the case study <span className="arrow" aria-hidden="true">&rarr;</span>
              </RouteLink>
              <LiveLink live={CASES.safesignal.live} projectName={CASES.safesignal.name} dark />
            </div>
          </div>
        </article>

        {/* 04 MUSEWARE — warm sandstone gallery surface with offset framed showcase */}
        <article
          id="work-museware"
          className="work-block wb-offset pw-block pw-block-sand reveal"
          aria-label="Museware overview"
        >
          <div className="wb-text">
            <ProjectHeader slug="museware" no="04" name="Museware" />
            <p className="work-tagline">{CASES.museware.tagline}</p>
            <p className="work-desc">
              Plan-before-execution AI app builder combining editable Blueprints, Glasshouse vs.
              Prism design tokens and transactional shared undo.
            </p>
            <Brief items={CASES.museware.brief} />
            <div className="wb-actions">
              <RouteLink to="/selected-work/museware" className="cta-line">
                Read the case study <span className="arrow" aria-hidden="true">&rarr;</span>
              </RouteLink>
              <LiveLink live={CASES.museware.live} projectName={CASES.museware.name} />
            </div>
          </div>
          <div className="wb-visual">
            <GalleryFrame
              tone="museware"
              src={CASES.museware.hero.src}
              alt={CASES.museware.hero.alt}
              caption={CASES.museware.hero.caption}
            />
          </div>
        </article>

        {/* 05 WEAVE — deep bronze-espresso gallery surface with live prototype & in-page video demo */}
        <article
          id="work-weave"
          className="work-block wb-dark pw-block pw-block-bronze reveal"
          aria-label="WEAVE overview"
        >
          <div className="wb-visual">
            <GalleryFrame
              tone="weave"
              src={CASES.weave.hero.src}
              alt={CASES.weave.hero.alt}
              caption={CASES.weave.hero.caption}
            />
          </div>
          <div className="wb-text">
            <ProjectHeader slug="weave" no="05" name="WEAVE" />
            <p className="work-tagline">{CASES.weave.tagline}</p>
            <p className="work-desc">
              Mobile-first workforce coordination, 28-second shift claiming and transparent earnings
              visibility for Nigerian SMEs.
            </p>
            <Brief items={CASES.weave.brief} />
            <div className="wb-actions">
              <RouteLink to="/selected-work/weave" className="cta-line">
                Read the case study <span className="arrow" aria-hidden="true">&rarr;</span>
              </RouteLink>
              <LiveLink
                live={CASES.weave.live}
                demoVideo={CASES.weave.demoVideo}
                projectName={CASES.weave.name}
                dark
              />
            </div>
          </div>
        </article>

        {/* CLOSE */}
        <section className="work-close reveal" aria-label="Next chapter">
          <p className="contents-label eyebrow">Next Chapter</p>
          <ol className="index-list">
            <li className="index-row">
              <RouteLink to="/journal" className="index-row-link">
                <span className="idx">04</span>
                <span className="idx-title">Journal</span>
                <span className="row-arrow" aria-hidden="true">
                  &rarr;
                </span>
              </RouteLink>
            </li>
          </ol>
        </section>
      </div>
    </div>
  );
}
