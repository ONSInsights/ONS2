import useRevealOnScroll from '../hooks/useRevealOnScroll';
import useParallax from '../hooks/useParallax';
import { navigate } from '../router';
import WorkFigure from '../components/WorkFigure';
import { DemoVideoTrigger } from '../components/DemoVideoModal';
import { CASES, CASE_ORDER } from '../data/cases';

const WORK_DOMAINS = {
  deepclear: 'AI Verification',
  meshtab: 'Cross-Border Fintech',
  safesignal: 'Personal Safety',
  museware: 'Creative AI Tools',
  weave: 'Workforce Operations',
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

export default function Work() {
  const ref = useRevealOnScroll();
  useParallax();

  return (
    <div ref={ref}>
      {/* HEAD */}
      <section className="section work-head" aria-label="Selected work">
        <div className="container">
          <div className="work-hero-grid">
            <div className="work-hero-copy">
              <div className="eyebrow-row reveal">
                <span className="sec-no">03</span>
                <span className="eyebrow">Selected Work</span>
              </div>
              <h1 className="reveal">Things I&rsquo;ve Been Building</h1>
              <p className="cover-second reveal">
                Five products across AI verification, cross-border fintech, personal safety,
                creative AI tools and SME workforce operations, each shaped through discovery,
                trade-offs and live prototyping.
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
                    Download CV (PDF) ↗
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="container work-overviews">
        {/* 01 DEEPCLEAR STUDIOS — graphite dark */}
        <article id="work-deepclear" className="work-block wb-dark reveal" aria-label="DeepClear Studios overview">
          <div className="wb-visual">
            <WorkFigure
              src={CASES.deepclear.hero.src}
              alt={CASES.deepclear.hero.alt}
              caption={CASES.deepclear.hero.caption}
              data-parallax
              data-speed="0.025"
            />
          </div>
          <div className="wb-text">
            <span className="work-no" aria-hidden="true">
              01
            </span>
            <h2 className="work-name">DeepClear Studios</h2>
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
              <LiveLink live={CASES.deepclear.live} dark />
            </div>
          </div>
        </article>

        {/* 02 MESHTAB — ruled ledger aesthetic */}
        <article id="work-meshtab" className="work-block wb-ledger reveal" aria-label="MeshTab overview">
          <div className="wb-text">
            <span className="work-no" aria-hidden="true">
              02
            </span>
            <h2 className="work-name">MeshTab</h2>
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
              <LiveLink live={CASES.meshtab.live} />
            </div>
          </div>
          <div className="wb-visual">
            <WorkFigure
              src={CASES.meshtab.hero.src}
              alt={CASES.meshtab.hero.alt}
              caption={CASES.meshtab.hero.caption}
              data-parallax
              data-speed="0.025"
            />
          </div>
        </article>

        {/* 03 SAFESIGNAL — graphite dark stealth aesthetic */}
        <article id="work-safesignal" className="work-block wb-dark reveal" aria-label="SafeSignal overview">
          <div className="wb-visual">
            <WorkFigure
              src={CASES.safesignal.hero.src}
              alt={CASES.safesignal.hero.alt}
              caption={CASES.safesignal.hero.caption}
              data-parallax
              data-speed="0.025"
            />
          </div>
          <div className="wb-text">
            <span className="work-no" aria-hidden="true">
              03
            </span>
            <h2 className="work-name">SafeSignal</h2>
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
              <LiveLink live={CASES.safesignal.live} dark />
            </div>
          </div>
        </article>

        {/* 04 MUSEWARE — expressive offset frame */}
        <article id="work-museware" className="work-block wb-offset reveal" aria-label="Museware overview">
          <div className="wb-text">
            <span className="work-no" aria-hidden="true">
              04
            </span>
            <h2 className="work-name">Museware</h2>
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
              <LiveLink live={CASES.museware.live} />
            </div>
          </div>
          <div className="wb-visual wb-frame">
            <WorkFigure
              src={CASES.museware.hero.src}
              alt={CASES.museware.hero.alt}
              caption={CASES.museware.hero.caption}
              data-parallax
              data-speed="0.025"
            />
          </div>
        </article>

        {/* 05 WEAVE — warm paper, real Lagos Coffee Co. dashboard */}
        <article id="work-weave" className="work-block wb-warm reveal" aria-label="WEAVE overview">
          <div className="wb-visual">
            <WorkFigure
              src={CASES.weave.hero.src}
              alt={CASES.weave.hero.alt}
              caption={CASES.weave.hero.caption}
              data-parallax
              data-speed="0.025"
            />
          </div>
          <div className="wb-text">
            <span className="work-no" aria-hidden="true">
              05
            </span>
            <h2 className="work-name">WEAVE</h2>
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
