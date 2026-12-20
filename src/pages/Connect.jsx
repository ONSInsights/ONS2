import { useState } from 'react';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import useParallax from '../hooks/useParallax';
import { navigate } from '../router';
import ContactForm from '../components/ContactForm';
import StoryFigure from '../components/StoryFigure';

const THEMES = [
  {
    title: 'Ideas & Exploration',
    desc: "An interesting idea, an unusual problem or something you've been thinking about.",
  },
  {
    title: 'Product & Collaboration',
    desc: 'Product opportunities, building with founders, early-stage products and collaborative projects.',
  },
  {
    title: 'Technology & Creativity',
    desc: 'AI, emerging technologies, experiments and interesting ways of approaching familiar problems.',
  },
  {
    title: 'Just Saying Hello',
    desc: "You don't necessarily need a proposal or a perfectly formed idea to start a conversation.",
  },
];

export default function Connect() {
  const ref = useRevealOnScroll();
  useParallax();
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

  function goHome(e) {
    if (e) e.preventDefault();
    navigate('/');
  }

  return (
    <div ref={ref}>
      {/* HEAD */}
      <section className="section connect-head" aria-label="Connect">
        <div className="container">
          <div className="eyebrow-row reveal">
            <span className="sec-no">05</span>
            <span className="eyebrow">Connect</span>
          </div>
          <h1 className="reveal">Good conversations have to start somewhere.</h1>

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

          <div className="reading-col" style={{ marginTop: '26px' }}>
            <p className="sec-body reveal">
              I&rsquo;m always interested in meeting people who are curious about ideas, open to
              exploring possibilities and excited about making things happen.
            </p>
            <p className="sec-body reveal">
              Maybe you&rsquo;ve come across something I&rsquo;ve written, found a project
              interesting, have an idea you&rsquo;d like to explore or simply think we might have an
              interesting conversation.
            </p>
            <p className="sec-body reveal">
              Whatever brings you here, I&rsquo;d be happy to hear from you.
            </p>
            <p className="sec-body reveal">
              I&rsquo;m particularly interested in conversations around product development, emerging
              technology, AI, creative experimentation and opportunities to collaborate with people
              who enjoy thinking through problems and building meaningful things.
            </p>
            <p className="sec-body reveal">But it doesn&rsquo;t always have to be about work.</p>
            <p className="sec-body reveal">
              Sometimes, a good conversation is simply a good conversation.
            </p>
          </div>
        </div>
      </section>

      {/* THEMES */}
      <div className="container">
        <section className="connect-themes" aria-label="What we could talk about">
          <p className="contents-label eyebrow reveal">What We Could Talk About</p>
          <ol className="index-list reveal">
            {THEMES.map((t, i) => (
              <li key={t.title} className="index-row index-entry">
                <span className="idx" style={{ display: 'block', marginBottom: '6px' }}>
                  0{i + 1}
                </span>
                <p className="entry-title">{t.title}</p>
                <p className="entry-note">{t.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* TALK */}
        <section id="contact-form" className="connect-talk" aria-label="Let's talk">
          <h2 className="connect-subhead reveal">Let&rsquo;s talk.</h2>
          <div className="connect-portrait reveal">
            <StoryFigure
              src="/story/portrait-connect.jpg"
              alt="Portrait of Osasumwen Ngozi Scott in a blue jacket"
              caption="Osasumwen Ngozi Scott"
              data-parallax
              data-speed="0.035"
            />
          </div>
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

        {/* CLOSE — graphite band */}
      </div>
      <section className="section-dark connect-finale" aria-label="Closing">
        <div className="container">
          <img
            src="/brand/ons-logo-dark.png"
            alt="ONSInsights logo"
            className="finale-logo reveal"
            loading="lazy"
          />
          <p className="closing-statement reveal">
            You never quite know where a good conversation might lead.
          </p>
          <p className="sec-body reveal" style={{ marginTop: '22px' }}>
            So, if something here caught your attention, let&rsquo;s talk.
          </p>
          <p className="reveal" style={{ marginTop: '48px' }}>
            <a
              href="/"
              className="end-mark"
              onClick={goHome}
            >
              &mdash; End of contents · Back to the beginning &rarr;
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
