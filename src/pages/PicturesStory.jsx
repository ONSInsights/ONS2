import useRevealOnScroll from '../hooks/useRevealOnScroll';
import useParallax from '../hooks/useParallax';
import { navigate } from '../router';
import { useLens } from '../hooks/useLens';
import { IlloCurious, IlloMaker } from '../components/Illustrations';
import { CASES, CASE_ORDER } from '../data/cases';

const LOGOS = {
  deepclear: '/projects/deepclear-logo.png',
  meshtab: '/projects/meshtab-logo.svg',
  safesignal: '/projects/safesignal-logo.svg',
  museware: '/projects/museware-logo.svg',
  weave: '/projects/weave-logo.png',
};

const TIMELINE = [
  'Maritime Studies & ICT',
  'Agricultural Engineering (2:1)',
  'NAIPES · Work Study · NIFOR',
  'Final-year solar incubator',
  'Kiddies Books Emporium (2025)',
  'NYSC & NIAE (2025–2026)',
  'TSAcademy · Product Management',
];

const LEDGER = [
  'Class Liaison — four years',
  'Vice President, NAIPES — 2020–2021',
  'Student Work Study — Faculty of Engineering',
  'Engineering Intern — NIFOR (fabrication & testing)',
  'E-Commerce & Operations — Kiddies Books Emporium (10,000+ books)',
  'NYSC — Tractor Hiring Agency, Delta State',
  'NIAE — Delta State Chapter & Secondary School Outreach',
];

const STEPS = [
  {
    src: '/assets/aistudio/IMG_2895_d7f1abe6.jpg',
    alt: 'Osasumwen drilling a panel of the solar-powered egg incubator cabinet in a workshop',
    label: '01 Build',
  },
  {
    src: '/assets/aistudio/IMG_7888_08c99aae.jpg',
    alt: 'Interior of the green egg incubator cabinet showing wiring and digital temperature sensor module',
    label: '02 Wire',
  },
  {
    src: '/assets/aistudio/IMG_2889_5c63fdfc.jpeg',
    alt: 'The completed solar-powered egg incubator photographed with the final-year project team holding their reports',
    label: '03 Defend',
  },
];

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

function ChapterButton({ id }) {
  const { setLens } = useLens();
  return (
    <a
      className="cta-line"
      href={`/my-story#${id}`}
      onClick={(e) => {
        e.preventDefault();
        setLens('story');
        navigate('/my-story');
        window.location.hash = id;
      }}
    >
      Read this chapter <span className="arrow" aria-hidden="true">&rarr;</span>
    </a>
  );
}

function Scene({ no, title, thread, flip, children }) {
  return (
    <section className={`pscene${flip ? ' flip' : ''} reveal`} aria-label={`Chapter ${no}: ${title}`}>
      <span className={`thread ${thread}`} aria-hidden="true" />
      <span className="chapter-no" aria-hidden="true">{no}</span>
      <p className="chapter-kicker">Chapter {no}</p>
      <h2 className="chapter-title">{title}</h2>
      <div className="ps-grid">{children}</div>
    </section>
  );
}

export default function PicturesStory() {
  const ref = useRevealOnScroll();
  useParallax();
  const { setLens } = useLens();

  function goFullStory(e) {
    if (e) e.preventDefault();
    setLens('story');
    navigate('/my-story');
    if (window.location.hash) window.history.replaceState(null, '', '/my-story');
  }

  return (
    <div ref={ref} className="ps-page">
      {/* HEAD */}
      <section className="section ps2-head" aria-label="My story in pictures">
        <div className="container">
          <div className="eyebrow-row reveal">
            <span className="eyebrow font-hand">In pictures · My story</span>
          </div>
          <div className="ps2-hero-grid">
            <div>
              <h1 className="reveal">Every version of me has a story.</h1>
              <p className="cover-second reveal" style={{ marginTop: '22px' }}>
                There isn&rsquo;t one straight line that explains how I got here.
              </p>
            </div>
            <figure className="case-figure story-figure ps2-portrait reveal">
              <img
                src="/assets/aistudio/55a6e311-2fe4-444b-8e1a-45874cc6971e_212a9249.jpg"
                alt="Colour portrait of Osasumwen Ngozi Scott wearing a black shirt and striped tie"
              />
              <figcaption>Osasumwen Ngozi Scott</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* TRUE TIMELINE */}
      <div className="container">
        <section className="ps2-timeline reveal" aria-label="Timeline">
          <ol className="ps2-track">
            {TIMELINE.map((stop) => (
              <li key={stop} className="ps2-stop">
                <span className="ps2-dot" aria-hidden="true" />
                <span>{stop}</span>
              </li>
            ))}
          </ol>
          <p className="pic-timeline-note">The story is told in chapters; the life happened in this order.</p>
        </section>
      </div>

      {/* SCENES */}
      <div className="container">
        <Scene no="01" title="The Curious One" thread="t-book">
          <div className="ps-text">
            <div className="ps-svg ps-illo" aria-hidden="true"><IlloCurious /></div>
          </div>
          <div className="ps-media">
            <p className="ps-caption">I think I&rsquo;ve always had a thing for figuring things out.</p>
            <ChapterButton id="chapter-01" />
          </div>
        </Scene>

        <Scene no="02" title="The Maker" thread="t-stitch" flip>
          <div className="ps-text">
            <div className="ps-svg ps-illo" aria-hidden="true"><IlloMaker /></div>
          </div>
          <div className="ps-media">
            <p className="ps-caption">I was probably going to try it eventually.</p>
            <ChapterButton id="chapter-02" />
          </div>
        </Scene>

        <Scene no="03" title="The Explorer" thread="t-draw">
          <div className="ps-text">
            <div className="route-mini" aria-hidden="true">
              <svg viewBox="0 0 220 24" aria-hidden="true" focusable="false">
                <line x1="8" y1="12" x2="196" y2="12" stroke="currentColor" strokeWidth="2" />
                <circle cx="8" cy="12" r="5" fill="currentColor" />
                <circle cx="196" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
                <polygon points="196,5 208,12 196,19" fill="currentColor" />
              </svg>
              <span>Maritime Studies &amp; ICT &rarr; Agricultural Engineering</span>
            </div>
            <div className="story-plate plate-2">
              <div className="plate-grid">
                <figure className="case-figure story-figure">
                  <img
                    src="/assets/aistudio/IMG_2898_959e2113.jpg"
                    alt="Osasumwen driving a red tractor at the University of Benin"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>Field practice — UNIBEN</figcaption>
                </figure>
                <figure className="case-figure story-figure">
                  <img
                    src="/assets/aistudio/IMG_2920_6a3ac016.jpg"
                    alt="Hand-drawn MEE 221 engineering drawing board with title block bearing Scott Osasumwen, University of Benin"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>MEE 221 engineering drawing</figcaption>
                </figure>
              </div>
            </div>
          </div>
          <div className="ps-media">
            <div className="story-plate plate-3">
              <div className="plate-grid">
                {STEPS.map((s) => (
                  <figure key={s.label} className="case-figure story-figure">
                    <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
                    <figcaption>{s.label}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <p className="ps-caption">I designed and constructed a solar-powered egg incubator.</p>
            <ChapterButton id="chapter-03" />
          </div>
        </Scene>

        <Scene no="04" title="Finding My Way" thread="t-route" flip>
          <div className="ps-text">
            <ul className="ps-ledger">
              {LEDGER.map((row) => (
                <li key={row}>{row}</li>
              ))}
            </ul>
          </div>
          <div className="ps-media">
            <div className="story-plate plate-2">
              <div className="plate-grid">
                <figure className="case-figure story-figure">
                  <img
                    src="/assets/aistudio/IMG_6401_33ad1307.jpg"
                    alt="Osasumwen taking field notes beside industrial machinery during her NIFOR engineering rotation"
                    loading="lazy"
                  />
                  <figcaption>NIFOR — machinery fabrication &amp; testing</figcaption>
                </figure>
                <figure className="case-figure story-figure">
                  <img
                    src="/assets/aistudio/IMG_6418_03674eb7.jpg"
                    alt="Welding sparks inside the NIFOR fabrication workshop"
                    loading="lazy"
                  />
                  <figcaption>NIFOR workshop</figcaption>
                </figure>
              </div>
            </div>
            <figure className="case-figure story-figure figure-single">
              <img
                src="/assets/aistudio/IMG_5888.JPG_90f8d278.jpg"
                alt="Osasumwen in NYSC uniform holding her certificate outdoors in Delta State"
                loading="lazy"
              />
              <figcaption>NYSC service — Tractor Hiring Agency, Delta State</figcaption>
            </figure>
            <div className="story-plate plate-2">
              <div className="plate-grid">
                <figure className="case-figure story-figure">
                  <img
                    src="/assets/aistudio/edd81d8e-333d-403e-9c88-be20d077a1eb_0fe61ca5.JPG"
                    alt="Osasumwen with colleagues at the Nigerian Institution of Agricultural Engineers Delta State Chapter conference"
                    loading="lazy"
                  />
                  <figcaption>NIAE — Delta State Chapter</figcaption>
                </figure>
                <figure className="case-figure story-figure">
                  <img
                    src="/assets/aistudio/a841607f-5c44-4477-87aa-5e25d4444d15_7adda471.jpg"
                    alt="Osasumwen speaking to secondary school students during an NIAE outreach session"
                    loading="lazy"
                  />
                  <figcaption>Secondary school engineering outreach</figcaption>
                </figure>
              </div>
            </div>
            <p className="ps-caption">There was a lot more to learn beyond getting a degree.</p>
            <ChapterButton id="chapter-04" />
          </div>
        </Scene>

        <Scene no="05" title="Building and Learning" thread="t-flow">
          <div className="ps-text">
            <ul className="ps-nodes">
              {CASE_ORDER.map((slug) => (
                <li key={slug}>
                  <RouteLink to={`/selected-work/${slug}`} className="ps-node-link">
                    <span className="proj-chip" aria-hidden="true">
                      <img src={LOGOS[slug]} alt="" loading="lazy" />
                    </span>
                    <span className="ps-node-name">{CASES[slug].name}</span>
                    <span className="row-arrow" aria-hidden="true">&rarr;</span>
                  </RouteLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="ps-media">
            <p className="ps-caption">Learning something is one thing. Putting it into practice is another.</p>
            <ChapterButton id="chapter-05" />
          </div>
        </Scene>

        <Scene no="06" title="Beyond the Work" thread="t-fade" flip>
          <div className="ps-text">
            <p className="ps-big-title">Beyond the Work</p>
            <figure className="case-figure story-figure figure-single" style={{ marginTop: '24px' }}>
              <img
                src="/assets/aistudio/IMG_4216_82b5ca4f.jpg"
                alt="Silhouetted fingers pinching a golden sunset on the horizon"
                loading="lazy"
              />
              <figcaption>Perspective — looking closer changes what you see.</figcaption>
            </figure>
          </div>
          <div className="ps-media">
            <figure className="case-figure story-figure figure-single">
              <img
                src="/assets/aistudio/IMG_2174_db1dc0f6.JPG"
                alt="Portrait of Osasumwen Ngozi Scott in a blue jacket"
                loading="lazy"
              />
              <figcaption>Osasumwen Ngozi Scott</figcaption>
            </figure>
            <p className="ps-caption">After all, there&rsquo;s more than one way to be a person.</p>
            <ChapterButton id="chapter-06" />
          </div>
        </Scene>

        {/* CLOSE */}
        <section className="ps-close reveal" aria-label="Closing">
          <p className="closing-huge">Still becoming. Still curious.</p>
          <button
            type="button"
            className="pic-switch"
            onClick={goFullStory}
          >
            Read the full story <span className="arrow" aria-hidden="true">&rarr;</span>
          </button>
        </section>
      </div>
    </div>
  );
}
