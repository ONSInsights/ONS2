import useRevealOnScroll from '../hooks/useRevealOnScroll';
import useParallax from '../hooks/useParallax';
import { navigate } from '../router';
import { ESSAYS, FEATURED_HOMEPAGE_ESSAYS } from '../data/essays';
import { LaptopFrame } from '../components/DeviceFrames';
import HomeInvitation from '../components/HomeInvitation';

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

function Eyebrow({ no, label }) {
  return (
    <div className="eyebrow-row reveal">
      <span className="sec-no">{no}</span>
      <span className="eyebrow">{label}</span>
    </div>
  );
}

function ChapterMotif({ kind }) {
  const common = {
    width: 34,
    height: 34,
    viewBox: '0 0 34 34',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: 'false',
  };
  if (kind === 'needle') {
    return (
      <svg {...common}>
        <line x1="10" y1="26" x2="23" y2="9" strokeWidth="2.5" />
        <circle cx="24.5" cy="8.5" r="2.2" />
        <path d="M24 10 C 28 16, 18 20, 22 26" stroke="#a58f70" />
      </svg>
    );
  }
  if (kind === 'route') {
    return (
      <svg {...common}>
        <line x1="3" y1="17" x2="31" y2="17" strokeDasharray="1 4" />
        <circle cx="6" cy="17" r="2.6" fill="currentColor" stroke="none" />
        <circle cx="17" cy="17" r="2.6" />
        <circle cx="28" cy="17" r="2.6" fill="#a58f70" stroke="#a58f70" />
      </svg>
    );
  }
  if (kind === 'blocks') {
    return (
      <svg {...common}>
        <rect x="6" y="6" width="22" height="22" />
        <line x1="6" y1="17" x2="28" y2="17" />
        <rect x="10" y="10" width="6" height="6" fill="#a58f70" stroke="none" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M5 9 Q 12 6 17 9 L 17 27 Q 12 24 5 27 Z" />
      <path d="M29 9 Q 22 6 17 9 L 17 27 Q 22 24 29 27 Z" />
      <line x1="17" y1="9" x2="17" y2="27" />
    </svg>
  );
}

const CHAPTERS = [
  {
    no: '01',
    title: 'The Curious One',
    desc: 'The questions, the conversations, the books, the challenges and the little things that could keep my mind occupied for hours.',
    motif: 'book',
  },
  {
    no: '02',
    title: 'The Maker',
    desc: "The sewing machine I couldn't resist experimenting with, the clothes I eventually made for other people, and the many other things I wanted to learn with my hands.",
    motif: 'needle',
  },
  {
    no: '03',
    title: 'The Explorer',
    desc: 'The decisions, detours, classrooms and experiences that took me through different fields of learning, from Maritime Studies and ICT to Agricultural Engineering and beyond.',
    motif: 'route',
  },
  {
    no: '04',
    title: 'The Builder',
    desc: 'The transition from being interested in how things work to exploring how they could work better. The projects, the people, the experiments and my work in Product Management.',
    motif: 'blocks',
  },
];

const WORK = [
  {
    no: '01',
    slug: 'deepclear',
    title: 'DeepClear Studios',
    desc: 'Fail-closed human oversight and E&O clearance verification for AI-assisted film workflows.',
    tags: 'Fail-closed Clearance Gate · $650K → $0 Safe Harbor · Form E&O-2026 Binder',
    shot: '/assets/aistudio/image__1__e1e74b9d.png',
    shotAlt: 'DeepClear Studios multi-agent verification workspace flagging exposure and holding distribution',
  },
  {
    no: '02',
    slug: 'meshtab',
    title: 'MeshTab',
    desc: 'USD-locked multi-currency group expense netting and instant AUSD settlement on Monad Testnet.',
    tags: '8 transfers → 3 AUSD settlements · ~1.28s median on Monad Testnet · Agora follow-up',
    shot: '/assets/aistudio/image_2ff87e4e.png',
    shotAlt: 'MeshTab Netting Theater collapsing group debts into three direct AUSD settlements',
  },
  {
    no: '03',
    slug: 'safesignal',
    title: 'SafeSignal',
    desc: 'Discreet, calculator-disguised personal safety reporting shaped by lived experience and 12 interviews.',
    tags: 'Solo TSAcademy build · 12 interviews · 8/8 reported in < 60s · Calculator disguise',
    shot: '/assets/aistudio/image__7__dee849d4.png',
    shotAlt: 'SafeSignal stealth home interface with 2-second hold alert and 10-minute check-in timer',
  },
  {
    no: '04',
    slug: 'museware',
    title: 'Museware',
    desc: 'Plan-before-execution AI app creation with an editable visual canvas and transactional undo.',
    tags: 'Blueprint → Approve → Verified build · Editable visual canvas · One batch, one undo',
    shot: '/assets/aistudio/image_44849e3d.png',
    shotAlt: 'Museware landing page and live editable canvas',
  },
  {
    no: '05',
    slug: 'weave',
    title: 'WEAVE',
    desc: 'Mobile-first workforce coordination, open shifts and earnings transparency for Nigerian SMEs.',
    tags: '50+ discovery responses · 10-person team · 28-second shift-claim flow',
    shot: '/assets/aistudio/image_da0eb5c7.png',
    shotAlt: 'WEAVE manager dashboard for Lagos Coffee Co. showing shifts and staff visibility',
  },
];

const CLOSING_TRAIL = [
  { label: 'My Story', to: '/my-story' },
  { label: 'Selected Work', to: '/selected-work' },
  { label: 'The Journal', to: '/journal' },
  { label: "Let's Connect", to: '/connect' },
];

export default function Home() {
  const ref = useRevealOnScroll();
  useParallax();

  return (
    <div ref={ref}>
      {/* 01 — COVER */}
      <section className="section cover" aria-label="Cover">
        <div className="container">
          <div className="masthead reveal">
            <span className="masthead-name">ONSINSIGHTS</span>
            <span className="masthead-meta">A PERSONAL PUBLICATION · OSASUMWEN NGOZI SCOTT</span>
          </div>
          <div className="identity-strip reveal" aria-label="Product management focus">
            <p className="identity-line">PRODUCT MANAGEMENT</p>
            <p className="identity-sub">
              Product discovery · AI-enabled products · Systems thinking · Product strategy
            </p>
            <p className="identity-locale">PRODUCT MANAGER · UTC +1</p>
            <p className="identity-links">
              <a
                href="https://linkedin.com/in/osasumwen-scott"
                target="_blank"
                rel="noreferrer"
                className="u-link"
              >
                LinkedIn ↗
              </a>
              <span className="identity-sep" aria-hidden="true">
                ·
              </span>
              <a href="mailto:hello@onsinsights.com" className="u-link">
                Email ↗
              </a>
              <span className="identity-sep" aria-hidden="true">
                ·
              </span>
              <a
                href="/Osasumwen-Ngozi-Scott-CV.pdf"
                target="_blank"
                rel="noreferrer"
                className="u-link"
              >
                CV (PDF) ↗
              </a>
            </p>
          </div>
          <div className="cover-hero">
            <div className="cover-copy">
              <h1 className="reveal">There&rsquo;s more than one way to be a person.</h1>
              <p className="cover-second reveal">
                Somewhere between understanding how things work and wondering how they could work
                better, I found Product Management.
              </p>
              <p className="cover-invite reveal">
                I&rsquo;m a little bit of a lot of things: asking questions, looking closer, and
                understanding why things work the way they do. Come on in.
              </p>
              <div className="reveal">
                <RouteLink to="/selected-work" className="cta-line">
                  Explore selected work <span className="arrow" aria-hidden="true">&rarr;</span>
                </RouteLink>
              </div>
            </div>
            <figure className="cover-portrait reveal">
              <img
                src="/story/portrait-main-bw.jpg"
                alt="Black-and-white portrait of Osasumwen Ngozi Scott wearing a black shirt and striped tie"
                loading="eager"
              />
              <figcaption>Osasumwen Ngozi Scott</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* EDITORIAL POSITIONING INVITATION — BRIDGE FROM HERO TO PROOF */}
      <HomeInvitation />

      {/* 02 — THINGS I'VE BEEN BUILDING (PULLED DIRECTLY UNDER HERO) */}
      <section className="section rule-top" aria-label="Things I've been building">
        <div className="container">
          <Eyebrow no="02" label="Selected Work · Things I've Been Building" />
          <h2 className="sec-head reveal">
            Ideas are interesting. Seeing what they can become is even better.
          </h2>
          <p className="sec-lede reveal">
            Five products across AI verification, cross-currency fintech, personal safety, creative
            tools and SME workforce operations, each shaped through discovery, trade-offs and live
            prototyping.
          </p>
          <ol className="index-list reveal" style={{ marginTop: '36px' }}>
            {WORK.map((w) => (
              <li key={w.slug} className="index-row">
                <RouteLink to={`/selected-work/${w.slug}`} className="index-row-link work-row">
                  <span className="idx">{w.no}</span>
                  <span className="idx-title">
                    {w.title}
                    <span className="idx-sub">{w.desc}</span>
                    <span className="idx-tags">{w.tags}</span>
                  </span>
                  <span className="work-device device-sm" aria-hidden="true">
                    <LaptopFrame src={w.shot} alt="" />
                  </span>
                  <span className="row-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </RouteLink>
              </li>
            ))}
          </ol>
          <RouteLink to="/selected-work" className="cta-line reveal">
            Explore all selected work <span className="arrow" aria-hidden="true">&rarr;</span>
          </RouteLink>
        </div>
      </section>

      {/* 03 — HOW I SEE THINGS (dark) */}
      <section className="section section-dark" aria-label="How I see things">
        <div className="container narrow">
          <Eyebrow no="03" label="How I See Things" />
          <h2 className="sec-head reveal">Systems thinking, grounded in reality.</h2>
          <p className="question-mark reveal" aria-hidden="true">
            But what if&hellip;?
          </p>
          <div className="seethink-figure reveal" aria-hidden="true">
            <svg viewBox="0 0 260 120" width="260" height="120">
              <line x1="16" y1="20" x2="208" y2="96" stroke="currentColor" strokeWidth="2" />
              <line x1="16" y1="100" x2="208" y2="96" stroke="currentColor" strokeWidth="2" />
              <line x1="16" y1="60" x2="208" y2="96" stroke="#a58f70" strokeWidth="1.5" strokeDasharray="2 6" />
              <circle cx="208" cy="96" r="4" fill="currentColor" stroke="none" />
            </svg>
          </div>
          <p className="sec-body reveal">
            My training in Agricultural Engineering taught me to trace how a system behaves under
            real constraints, noticing the gap between what something is supposed to do and what
            actually happens when real people use it.
          </p>
          <p className="sec-body reveal">
            I care about clarity over theatre: asking sharper questions before building, testing
            assumptions honestly, and making sure what ships works outside ideal conditions. Because
            getting something done is one thing. Getting it right, for the people who have to live
            with the result, is another.
          </p>
          <RouteLink to="/how-i-think" className="cta-line reveal">
            A little more about how I think <span className="arrow" aria-hidden="true">&rarr;</span>
          </RouteLink>
        </div>
      </section>

      {/* 04 — A LITTLE INTRODUCTION & THE REWIND (NO DUPLICATE PORTRAIT) */}
      <section className="section rule-top" aria-label="A little introduction and chapters">
        <div className="container">
          <Eyebrow no="04" label="A Little Introduction · The Rewind" />
          <h2 className="sec-head reveal">So, who am I?</h2>
          <div className="reading-col">
            <p className="sec-body reveal">
              I&rsquo;m Osasumwen Ngozi Scott, and I&rsquo;ve never been particularly good at being
              just one thing. Over the years, curiosity has taken me through sewing machines,
              Maritime Studies and ICT, Agricultural Engineering, machinery fabrication, e-commerce
              operations and Product Management.
            </p>
            <p className="sec-body reveal">
              I&rsquo;d rather let you discover those stories than squeeze everything I am into a
              neat little description. Looking back, there are four chapters worth revisiting:
            </p>
          </div>
          <ol className="index-list reveal" style={{ marginTop: '36px' }}>
            {CHAPTERS.map((c) => (
              <li key={c.no} className="index-row">
                <RouteLink to="/my-story" className="index-row-link">
                  <span className="idx">{c.no}</span>
                  <span className="chapter-motif" aria-hidden="true">
                    <ChapterMotif kind={c.motif} />
                  </span>
                  <span className="idx-title">
                    {c.title}
                    <span className="row-desc">{c.desc}</span>
                  </span>
                  <span className="row-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </RouteLink>
              </li>
            ))}
          </ol>
          <RouteLink to="/my-story" className="cta-line reveal">
            Explore my full story <span className="arrow" aria-hidden="true">&rarr;</span>
          </RouteLink>
        </div>
      </section>

      {/* 05 — OUTSIDE THE WORK */}
      <section className="section rule-top" aria-label="Outside all of that">
        <div className="container narrow">
          <Eyebrow no="05" label="Outside All of That" />
          <h2 className="sec-head reveal">Outside the Work</h2>
          <p className="sec-body reveal">
            <span className="serif-em">I take my work seriously.</span> Myself? Not always.
          </p>
          <p className="sec-body reveal">
            I enjoy good conversations, movies, cooking, dancing, travelling, learning random things
            and occasionally doing absolutely nothing. There&rsquo;s more to life than the things we
            build and the titles we collect, and I&rsquo;m interested in experiencing it, too.
          </p>
        </div>
      </section>

      {/* 06 — THE JOURNAL (3 CURATED FEATURED ESSAYS) */}
      <section className="section rule-top" aria-label="The journal">
        <div className="container">
          <Eyebrow no="06" label="The Journal · Featured Essays" />
          <h2 className="sec-head reveal">Thoughts, observations &amp; occasional rabbit holes</h2>
          <p className="sec-lede reveal">
            Some thoughts are too interesting to leave inside your head. Three good places to start:
          </p>
          <ol className="index-list reveal" style={{ marginTop: '32px' }}>
            {FEATURED_HOMEPAGE_ESSAYS.map((slug) => {
              const e = ESSAYS[slug];
              return (
                <li key={slug} className="index-row">
                  <RouteLink to={`/journal/${slug}`} className="index-row-link">
                    <span className="idx">{e.no}</span>
                    <span className="idx-title home-journal-title">
                      {e.title}
                      <span className="idx-sub">{e.description}</span>
                    </span>
                    <span className="row-arrow" aria-hidden="true">
                      &rarr;
                    </span>
                  </RouteLink>
                </li>
              );
            })}
          </ol>
          <RouteLink to="/journal" className="cta-line reveal">
            Read all nine essays in the Journal <span className="arrow" aria-hidden="true">&rarr;</span>
          </RouteLink>
        </div>
      </section>

      {/* 07 — THE CLOSING (dark, clean without duplicate stacked logo) */}
      <section className="section section-dark" aria-label="The closing">
        <div className="container">
          <Eyebrow no="07" label="The Closing · The Story Is Still Unfolding" />
          <h2 className="closing-huge reveal">Still becoming. Still curious.</h2>
          <p className="sec-body reveal" style={{ marginTop: '24px' }}>
            If something here made you curious, started a conversation in your head or gave you an
            idea worth exploring, I&rsquo;d love to hear from you.
          </p>
          <ol className="index-list reveal" style={{ marginTop: '40px' }}>
            {CLOSING_TRAIL.map((item, i) => (
              <li key={item.to} className="index-row">
                <RouteLink to={item.to} className="index-row-link">
                  <span className="idx">0{i + 1}</span>
                  <span className="idx-title">{item.label}</span>
                  <span className="row-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </RouteLink>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
