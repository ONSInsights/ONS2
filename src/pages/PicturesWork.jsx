import { useState } from 'react';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import { navigate } from '../router';
import { CASES, CASE_ORDER } from '../data/cases';
import { PhoneFrame, LaptopFrame } from '../components/DeviceFrames';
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

const LOGOS = {
  deepclear: '/projects/deepclear-logo.png',
  meshtab: '/projects/meshtab-logo.svg',
  safesignal: '/projects/safesignal-logo.svg',
  museware: '/projects/museware-logo.svg',
  weave: '/projects/weave-logo.png',
};

const WORK_DOMAINS = {
  deepclear: 'AI Verification',
  meshtab: 'Cross-Border Fintech',
  safesignal: 'Personal Safety',
  museware: 'Creative AI Tools',
  weave: 'Workforce Operations',
};

function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const pct = Math.min(100, Math.max(0, pos));
  return (
    <div className="compare reveal" aria-label="MeshTab debt netting before and after">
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
      <span className="compare-tag compare-tag-before">8 Un-Netted Transfers</span>
      <span className="compare-tag compare-tag-after">3 Direct AUSD Settlements</span>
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
  );
}

function SafeSignalDisguiseToggle() {
  const [mode, setMode] = useState('disguise');
  const isDisguise = mode === 'disguise';
  return (
    <div className="disguise-stage">
      <div className="disguise-controls" role="group" aria-label="SafeSignal screen view">
        <button
          type="button"
          className={`disguise-btn${isDisguise ? ' is-active' : ''}`}
          aria-pressed={isDisguise}
          onClick={() => setMode('disguise')}
        >
          Calculator Disguise
        </button>
        <button
          type="button"
          className={`disguise-btn${!isDisguise ? ' is-active' : ''}`}
          aria-pressed={!isDisguise}
          onClick={() => setMode('shield')}
        >
          Active Check-In Shield
        </button>
      </div>
      <PhoneFrame
        src={
          isDisguise
            ? '/projects/screens/safesignal-disguise.jpg'
            : '/assets/aistudio/Screenshot_20260529-063953_1_5f645630.jpg'
        }
        alt={
          isDisguise
            ? 'SafeSignal calculator-style cover screen with subtle hold 5s to return prompt'
            : 'SafeSignal active 10-minute check-in timer counting down with tap to cancel safety control'
        }
        caption={
          isDisguise
            ? 'Cover screen: looks like an ordinary calculator ("hold 5s to return")'
            : 'Active shield: 10-minute check-in countdown with automatic contact escalation'
        }
      />
    </div>
  );
}

function FlowDiagram() {
  return (
    <svg viewBox="0 0 320 64" role="img" aria-label="Conflicting conclusions leading to uncertainty, resolved by human review">
      <text x="4" y="26" fontSize="9" fill="currentColor" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.5">CONFLICTING CONCLUSIONS</text>
      <text x="168" y="26" fontSize="9" fill="currentColor" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.5">UNCERTAINTY</text>
      <text x="252" y="26" fontSize="9" fill="currentColor" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.5">HUMAN REVIEW</text>
      <line x1="134" y1="21" x2="154" y2="21" stroke="currentColor" strokeWidth="1.5" />
      <polygon points="154,16 162,21 154,26" fill="currentColor" />
      <line x1="228" y1="21" x2="242" y2="21" stroke="currentColor" strokeWidth="1.5" />
      <polygon points="242,16 250,21 242,26" fill="currentColor" />
      <rect x="30" y="40" width="260" height="2" fill="currentColor" opacity="0.35" />
      <rect x="30" y="36" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="155" y="36" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="252" y="36" width="10" height="10" fill="currentColor" />
    </svg>
  );
}

export default function PicturesWork() {
  const ref = useRevealOnScroll();

  return (
    <div ref={ref} className="ps-page">
      {/* HEAD */}
      <section className="section work-head" aria-label="Selected work, in pictures">
        <div className="container">
          <div className="work-hero-grid">
            <div className="work-hero-copy">
              <div className="eyebrow-row reveal">
                <span className="sec-no">03</span>
                <span className="eyebrow">Selected Work</span>
              </div>
              <h1 className="reveal">Things I&rsquo;ve Been Building</h1>
              <p className="cover-second reveal">
                Ideas are interesting. Seeing what they can become is even better. Five products
                I&rsquo;ve shaped through curiosity, real trade-offs, and hands-on building.
              </p>
            </div>
            <nav className="work-jump-index reveal" aria-label="Jump to product">
              <p className="work-jump-label">Jump to a product</p>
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

      <div className="container">
        {CASE_ORDER.map((slug) => {
          const c = CASES[slug];
          if (!c) return null;
          const role = briefRow(c.brief, 'Role');
          const stage = briefRow(c.brief, 'Stage');
          const evidence = briefRow(c.brief, 'Evidence');
          return (
            <section key={slug} id={`work-${slug}`} className="proom reveal" aria-label={c.name}>
              <div className="proom-head-row">
                <span className="proj-chip" aria-hidden="true">
                  <img src={LOGOS[slug]} alt="" loading="lazy" />
                </span>
                <p className="mono-kicker">
                  {c.no} · {c.name}
                </p>
              </div>
              <h2 className="proom-title">{c.tagline}</h2>
              {c.context ? <p className="proom-context">{c.context}</p> : null}

              <div className="proom-visual">
                {slug === 'deepclear' ? (
                  <>
                    <LaptopFrame
                      src="/assets/aistudio/image__1__e1e74b9d.png"
                      alt="DeepClear Studios 5-agent swarm flagging $650K exposure and holding distribution"
                      caption="Before remediation: $650K exposure flagged, distribution held (0/3)"
                    />
                    <LaptopFrame
                      src="/assets/aistudio/image__2__2827e697.png"
                      alt="DeepClear Studios post-remediation workspace showing $0 exposure and APPROVED Safe Harbor"
                      caption="After human review: $0 exposure, APPROVED (3/3 Safe Harbor)"
                    />
                    <div className="proom-flow" aria-hidden="true">
                      <FlowDiagram />
                    </div>
                  </>
                ) : null}

                {slug === 'meshtab' ? (
                  <>
                    <BeforeAfter />
                    <PhoneFrame
                      src="/assets/aistudio/IMG_2942_4312d536.PNG"
                      alt="MeshTab mobile view of multi-currency group expenses and net balance"
                      caption="Mobile ledger: USD-locked multi-currency splits"
                    />
                  </>
                ) : null}

                {slug === 'safesignal' ? (
                  <>
                    <SafeSignalDisguiseToggle />
                    <PhoneFrame
                      src="/assets/aistudio/Screenshot_20260529-064029_1_a79e4675.jpg"
                      alt="SafeSignal Report Incident mobile screen showing auto-captured GPS coordinates and encrypted upload"
                      caption="Report Incident: auto-captured GPS, anonymous by default"
                    />
                    <LaptopFrame
                      src="/assets/aistudio/image__7__dee849d4.png"
                      alt="SafeSignal stealth home interface with 2-second hold alert and 10-minute check-in timer"
                      caption="Stealth workspace: 2-second hold alert & 10-minute timer"
                    />
                  </>
                ) : null}

                {slug === 'museware' ? (
                  <ol className="proom-strip">
                    {[
                      {
                        src: '/assets/aistudio/image__2__bcf41d91.png',
                        alt: 'Museware three-step workflow: Blueprint, Approve and Verified build',
                        n: '01 · Blueprint',
                      },
                      {
                        src: '/assets/aistudio/image__8__eedd98ed.png',
                        alt: 'Museware editable blueprint approval screen with Build it and Adjust it controls',
                        n: '02 · Approve',
                      },
                      {
                        src: '/assets/aistudio/image__13__a2466892.png',
                        alt: 'Museware live visual canvas editor with Layers and Props/Style/Events inspector',
                        n: '03 · Visual Canvas',
                      },
                    ].map((s) => (
                      <li key={s.src}>
                        <LaptopFrame src={s.src} alt={s.alt} />
                        <p className="mono-tag">{s.n}</p>
                      </li>
                    ))}
                  </ol>
                ) : null}

                {slug === 'weave' ? (
                  <>
                    <LaptopFrame
                      src="/assets/aistudio/image_da0eb5c7.png"
                      alt="WEAVE Lagos Coffee Co. manager dashboard showing active shifts and team coverage"
                      caption="Manager view: Lagos Coffee Co. shifts & coverage"
                    />
                    <PhoneFrame
                      src="/assets/aistudio/IMG_2931_34c14a9f.PNG"
                      alt="WEAVE mobile employee earnings breakdown showing 102,500 naira regular pay and overtime"
                      caption="Employee earnings: ₦102,500 breakdown"
                    />
                    <PhoneFrame
                      src="/assets/aistudio/IMG_2933_beba8cca.PNG"
                      alt="WEAVE mobile time tracking and shift clock-in view"
                      caption="Mobile time tracking & shift check-in"
                    />
                  </>
                ) : null}
              </div>

              {evidence ? <p className="proom-evidence">{evidence}</p> : null}
              <p className="mono-kicker">
                {[role && `Role: ${role}`, stage && `Stage: ${stage}`].filter(Boolean).join(' · ')}
              </p>
              <div className="proom-actions">
                <RouteLink to={`/selected-work/${slug}`} className="cta-line">
                  Read the case study <span className="arrow" aria-hidden="true">&rarr;</span>
                </RouteLink>
                {c.live ? (
                  <a href={c.live.url} target="_blank" rel="noreferrer" className="u-link">
                    {c.live.label}
                  </a>
                ) : null}
                {c.demoVideo ? (
                  <DemoVideoTrigger video={c.demoVideo} projectName={c.name} className="u-link" />
                ) : null}
              </div>
            </section>
          );
        })}

        {/* CLOSE */}
        <section className="ps-close reveal" aria-label="Next chapter">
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
