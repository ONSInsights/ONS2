import { useState } from 'react';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import { navigate } from '../router';
import ContactForm from '../components/ContactForm';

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

const THEMES = [
  {
    title: 'Ideas & Exploration',
    desc: "An interesting idea, an unusual problem or something you've been thinking about.",
    motif: 'compass',
  },
  {
    title: 'Product & Collaboration',
    desc: 'Product opportunities, building with founders, early-stage products and collaborative projects.',
    motif: 'pair',
  },
  {
    title: 'Technology & Creativity',
    desc: 'AI, emerging technologies, experiments and interesting ways of approaching familiar problems.',
    motif: 'nodes',
  },
  {
    title: 'Just Saying Hello',
    desc: "You don't necessarily need a proposal or a perfectly formed idea to start a conversation.",
    motif: 'wave',
  },
];

function Motif({ kind }) {
  const BRASS = '#a58f70';
  const SAGE = '#5F7F7A';
  const PAPER = '#f1ede4';

  if (kind === 'pair') {
    return (
      <svg viewBox="0 0 96 64" aria-hidden="true" focusable="false">
        <line x1="8" y1="32" x2="88" y2="32" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.3" />
        <circle cx="37" cy="32" r="18" fill="none" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="59" cy="32" r="18" fill={BRASS} fillOpacity="0.12" stroke={BRASS} strokeWidth="1.25" />
        <circle cx="48" cy="32" r="2.2" fill={BRASS} />
      </svg>
    );
  }
  if (kind === 'nodes') {
    return (
      <svg viewBox="0 0 96 64" aria-hidden="true" focusable="false">
        <g stroke="currentColor" strokeWidth="1" opacity="0.45">
          <line x1="18" y1="44" x2="46" y2="18" />
          <line x1="46" y1="18" x2="78" y2="38" />
          <line x1="18" y1="44" x2="78" y2="38" strokeDasharray="3 3" />
        </g>
        <circle cx="18" cy="44" r="6" fill={PAPER} stroke="currentColor" strokeWidth="1.25" />
        <circle cx="46" cy="18" r="6" fill={PAPER} stroke={BRASS} strokeWidth="1.4" />
        <circle cx="46" cy="18" r="2" fill={BRASS} />
        <circle cx="78" cy="38" r="6" fill={PAPER} stroke={SAGE} strokeWidth="1.25" />
      </svg>
    );
  }
  if (kind === 'wave') {
    return (
      <svg viewBox="0 0 96 64" aria-hidden="true" focusable="false">
        <line x1="8" y1="40" x2="88" y2="40" stroke="currentColor" strokeWidth="0.75" opacity="0.25" />
        <path d="M10 40 C 26 40, 32 20, 48 26 S 70 46, 86 30" fill="none" stroke="currentColor" strokeWidth="1.35" />
        <circle cx="48" cy="26" r="4.5" fill={PAPER} stroke={BRASS} strokeWidth="1.35" />
        <circle cx="48" cy="26" r="1.6" fill={BRASS} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 96 64" aria-hidden="true" focusable="false">
      <rect x="14" y="10" width="68" height="44" fill="none" stroke="currentColor" strokeWidth="0.75" opacity="0.22" />
      <line x1="48" y1="10" x2="48" y2="54" stroke={BRASS} strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
      <line x1="22" y1="32" x2="74" y2="32" stroke="currentColor" strokeWidth="0.85" opacity="0.35" />
      <circle cx="48" cy="32" r="13" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <polygon points="48,19 52,32 48,45 44,32" fill={BRASS} fillOpacity="0.22" stroke={BRASS} strokeWidth="1.15" />
      <circle cx="48" cy="32" r="2" fill={BRASS} />
    </svg>
  );
}

export default function PicturesConnect() {
  const ref = useRevealOnScroll();
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('hello@onsinsights.com');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = 'mailto:hello@onsinsights.com';
    }
  }

  return (
    <div ref={ref} className="pconnect ps-page">
      {/* HEAD */}
      <section className="section pconnect-head" aria-label="Connect, in pictures">
        <div className="container">
          <div className="eyebrow-row reveal">
            <span className="sec-no">05</span>
            <span className="eyebrow">Connect</span>
          </div>
          <h1 className="reveal">Good conversations have to start somewhere.</h1>
          <div className="pconnect-hero-grid">
            <div className="reading-col">
              <p className="sec-body reveal">
                I&rsquo;m always interested in meeting people who are curious about ideas, open to
                exploring possibilities and excited about making things happen.
              </p>
              <p className="sec-body reveal">
                Whatever brings you here, I&rsquo;d be happy to hear from you.
              </p>
              <p className="sec-body reveal">
                Sometimes, a good conversation is simply a good conversation.
              </p>

              {/* Immediate above-the-fold direct contact strip */}
              <div className="connect-direct-strip reveal" aria-label="Direct contact channels">
                <div className="connect-direct-row">
                  <span className="connect-direct-label">Direct email</span>
                  <div className="connect-direct-email-wrap">
                    <a className="connect-direct-email" href="mailto:hello@onsinsights.com">
                      hello@onsinsights.com
                    </a>
                    <button
                      type="button"
                      className={`connect-copy-btn${copied ? ' is-copied' : ''}`}
                      onClick={copyEmail}
                    >
                      {copied ? 'Copied' : 'Copy email'}
                    </button>
                  </div>
                </div>
                <div className="connect-direct-links">
                  <a
                    href="https://linkedin.com/in/osasumwen-scott"
                    target="_blank"
                    rel="noreferrer"
                    className="u-link"
                  >
                    LinkedIn ↗
                  </a>
                  <span className="identity-sep" aria-hidden="true">·</span>
                  <a
                    href="/Osasumwen-Ngozi-Scott-CV.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="u-link"
                  >
                    Download CV (PDF) ↗
                  </a>
                  <span className="identity-sep" aria-hidden="true">·</span>
                  <a
                    href="#contact-form"
                    className="u-link"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Send a message ↓
                  </a>
                </div>
              </div>
            </div>
            <figure className="case-figure story-figure figure-single pconnect-portrait reveal">
              <img
                src="/assets/aistudio/IMG_2174_db1dc0f6.JPG"
                alt="Portrait of Osasumwen Ngozi Scott in a blue jacket"
                loading="eager"
                decoding="async"
              />
              <figcaption>Osasumwen Ngozi Scott</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* THEMES */}
      <div className="container">
        <section className="pconnect-themes" aria-label="What we could talk about">
          <p className="contents-label eyebrow reveal">What We Could Talk About</p>
          <ol className="pconnect-plates reveal">
            {THEMES.map((t, i) => (
              <li key={t.title} className="pconnect-plate index-entry">
                <span className="mono-no" aria-hidden="true">
                  0{i + 1}
                </span>
                <Motif kind={t.motif} />
                <p className="entry-title">{t.title}</p>
                <p className="entry-note">{t.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* TALK */}
        <section id="contact-form" className="pconnect-talk" aria-label="Let's talk">
          <h2 className="connect-subhead reveal">Let&rsquo;s talk.</h2>
          <p className="contents-label eyebrow reveal">Prefer email?</p>
          <p className="sec-body reveal">Write to me directly at:</p>
          <p className="reveal">
            <a className="connect-email" href="mailto:hello@onsinsights.com">
              hello@onsinsights.com
            </a>
          </p>
          <p className="sec-body reveal" style={{ marginTop: '18px' }}>
            Looking for a concise summary of my work?{' '}
            <a
              href="/Osasumwen-Ngozi-Scott-CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="u-link"
            >
              View CV (PDF) ↗
            </a>
          </p>
          <p className="contents-label eyebrow reveal" style={{ marginTop: '48px' }}>
            Prefer sending a message here?
          </p>
          <p className="sec-body reveal">
            Use the contact form below. Tell me a little about yourself and what you&rsquo;d like to
            discuss.
          </p>
          <div className="reveal" style={{ marginTop: '28px' }}>
            <ContactForm />
          </div>
        </section>
      </div>

      {/* CLOSE — dark band */}
      <section className="section-dark pconnect-close reveal" aria-label="Closing">
        <div className="container">
          <img
            className="finale-logo"
            src="/brand/ons-logo-dark.png"
            alt="ONSInsights"
            width="120"
            loading="lazy"
          />
          <p className="closing-statement">
            You never quite know where a good conversation might lead.
          </p>
          <p className="sec-body" style={{ marginTop: '22px' }}>
            So, if something here caught your attention, let&rsquo;s talk.
          </p>
          <p style={{ marginTop: '48px' }}>
            <RouteLink
              to="/"
              className="end-mark"
            >
              &mdash; End of contents · Back to the beginning &rarr;
            </RouteLink>
          </p>
        </div>
      </section>
    </div>
  );
}
