import { useState } from 'react';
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

const PRODUCT_SYSTEMS = new Set([
  'prd-is-dead',
  'last-mile',
  'stable-not-solved',
  'the-quiet-workaround',
]);

const FILTERS = [
  { id: 'all', label: 'All Essays', count: 9 },
  { id: 'systems', label: 'Product & Systems', count: 4 },
  { id: 'perspective', label: 'Perspective & Craft', count: 5 },
];

function matchesFilter(slug, filter) {
  if (filter === 'all') return true;
  if (filter === 'systems') return PRODUCT_SYSTEMS.has(slug);
  return !PRODUCT_SYSTEMS.has(slug);
}

const CATEGORIES = [
  {
    title: 'Product & Technology',
    desc: 'Thoughts on product decisions, AI, building, technology and the experiences we create around them.',
  },
  {
    title: 'People & Perspectives',
    desc: 'Observations about human behaviour, communication, collaboration and the different ways people see the world.',
  },
  {
    title: 'Life & Everything Else',
    desc: "Personal reflections, unexpected discoveries, things I'm learning and thoughts that don't fit neatly anywhere else.",
  },
];

const TITLE_SIZES = ['j-t1', 'j-t2', 'j-t3', 'j-t2', 'j-t1'];

export default function Journal() {
  const ref = useRevealOnScroll();
  const [filter, setFilter] = useState('all');

  const desk = ESSAY_ORDER.filter((slug) => !ESSAYS[slug].body);
  const published = ESSAY_ORDER.filter((slug) => ESSAYS[slug].body);
  const filtered = published.filter((slug) => matchesFilter(slug, filter));
  const latest = filter === 'all' && published.length ? ESSAYS[published[published.length - 1]] : null;
  const archive = latest ? filtered.filter((slug) => slug !== latest.slug) : filtered;

  return (
    <div ref={ref} className="section-dark journal">
      {/* HEAD */}
      <section className="section journal-head" aria-label="Journal">
        <div className="container">
          <div className="journal-hero-grid">
            <div className="journal-hero-copy">
              <div className="eyebrow-row reveal">
                <span className="sec-no">04</span>
                <span className="eyebrow">The Journal · Essays, Observations &amp; Reflections</span>
              </div>
              <h1 className="reveal">Some thoughts are too interesting to leave inside your head.</h1>
              <p className="journal-support reveal">
                I have a habit of thinking about things long after the conversation has ended.
              </p>
            </div>
            <div className="journal-filter-panel reveal" aria-label="Filter essays by topic">
              <p className="journal-filter-label">Reading Index</p>
              <div className="journal-filter-group" role="group" aria-label="Essay categories">
                {FILTERS.map((f) => {
                  const active = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      className={`journal-filter-btn${active ? ' is-active' : ''}`}
                      aria-pressed={active}
                      onClick={() => {
                        setFilter(f.id);
                        document
                          .getElementById('journal-essays')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                    >
                      <span>{f.label}</span>
                      <span className="journal-filter-count">{f.count}</span>
                    </button>
                  );
                })}
              </div>
              <p className="journal-filter-meta">
                Showing {filtered.length} of {published.length} published essays
              </p>
            </div>
          </div>

          <div className="reading-col" style={{ marginTop: '28px' }}>
            <p className="sec-body reveal">
              Sometimes it&rsquo;s a question that stays with me. Sometimes it&rsquo;s something
              I&rsquo;ve observed, an experience I keep returning to, or an idea that sends me down
              an unexpected rabbit hole.
            </p>
            <p className="sec-body reveal">
              Every now and then, I find myself wanting to explore a thought a little further,
              challenge an assumption or look at something from an entirely different perspective.
            </p>
            <p className="sec-body reveal">This is where some of those thoughts find their way.</p>
            <p className="sec-body reveal">
              The Journal is a collection of essays, observations, personal reflections and ideas
              around product, technology, creativity, people, work and the occasional subject that
              catches my attention.
            </p>
            <p className="sec-body reveal">
              Not everything here will have a definitive answer. Not every thought needs to become a
              lesson. And I don&rsquo;t expect every reader to agree with everything I write.
            </p>
            <p className="sec-body reveal">
              Sometimes, the interesting part is simply having the conversation.
            </p>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <div className="container">
        <section className="journal-cats" aria-label="A few things you'll find here">
          <p className="contents-label eyebrow reveal">A Few Things You&rsquo;ll Find Here</p>
          <ol className="index-list reveal">
            {CATEGORIES.map((c, i) => (
              <li key={c.title} className="index-row index-entry">
                <span className="idx" style={{ display: 'block', marginBottom: '6px' }}>
                  0{i + 1}
                </span>
                <p className="entry-title">{c.title}</p>
                <p className="entry-note">{c.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* FEATURED LATEST — hidden when no essay has a body or filtered */}
        {latest && (
          <section className="journal-featured" aria-label="Latest from the Journal">
            <p className="contents-label eyebrow reveal">Latest from the Journal</p>
            <h2 className="featured-title reveal">
              <RouteLink to={`/journal/${latest.slug}`}>{latest.title}</RouteLink>
            </h2>
            <p className="sec-body reveal">{latest.description}</p>
            <p className="featured-date reveal">{latest.date}</p>
          </section>
        )}

        {/* PUBLISHED */}
        <section id="journal-essays" className="journal-published" aria-label="From the Journal">
          <p className="contents-label eyebrow reveal">
            {filter === 'all'
              ? 'From the Journal'
              : filter === 'systems'
                ? 'Product & Systems'
                : 'Perspective & Craft'}
          </p>
          <ol className="index-list reveal">
            {archive.map((slug) => {
              const e = ESSAYS[slug];
              return (
                <li key={slug} className="index-row">
                  <RouteLink to={`/journal/${slug}`} className="index-row-link journal-row">
                    <span className="idx">{e.no}</span>
                    <span className="idx-title j-t1">
                      {e.title}
                      <span className="idx-sub">{e.description}</span>
                      <span className="idx-tags">
                        {PRODUCT_SYSTEMS.has(slug) ? 'Product & Systems' : 'Perspective & Craft'}
                        {e.date ? ` · ${e.date}` : ''}
                      </span>
                    </span>
                    <span className="row-arrow" aria-hidden="true">
                      &rarr;
                    </span>
                  </RouteLink>
                </li>
              );
            })}
          </ol>
        </section>

        {/* LISTINGS — hidden when every essay is published */}
        {desk.length > 0 && (
          <section className="journal-list" aria-label="On the Writing Desk">
            <p className="contents-label eyebrow reveal">On the Writing Desk</p>
            <p className="structural-note reveal">
              Some thoughts are still taking shape. These are a few of the conversations
              I&rsquo;m currently exploring.
            </p>
            <ol className="index-list reveal">
              {desk.map((slug, i) => {
              const e = ESSAYS[slug];
              return (
                <li key={slug} className="index-row index-entry">
                  <span className="idx" style={{ display: 'block', marginBottom: '6px' }}>
                    {e.no}
                  </span>
                  <p className={`entry-title ${TITLE_SIZES[i]}`}>{e.title}</p>
                  <p className="entry-note">{e.description}</p>
                </li>
              );
            })}
          </ol>
          </section>
        )}

        {/* RABBIT HOLE */}
        <section className="journal-rabbit" aria-label="Notes From The Rabbit Hole">
          <p className="contents-label eyebrow reveal">Notes From The Rabbit Hole</p>
          <div className="reading-col">
            <p className="sec-body reveal">Not every thought needs a full essay.</p>
            <p className="sec-body reveal">
              Sometimes, an interesting observation, a question or an unexpected connection deserves
              a little space of its own.
            </p>
            <p className="sec-body reveal">
              Notes From The Rabbit Hole is where those smaller thoughts live. Short reflections,
              passing curiosities and ideas that might lead somewhere interesting, or might simply
              be worth thinking about.
            </p>
            <p className="sec-body reveal">
              No pressure to turn every thought into a conclusion. Just room to explore.
            </p>
          </div>
        </section>

        {/* CLOSE */}
        <section className="story-close journal-close reveal" aria-label="Next chapter">
          <p className="closing-statement">
            Still curious. Still questioning. Still finding things worth writing about.
          </p>
          <p className="contents-label eyebrow" style={{ marginTop: '48px' }}>
            Next Chapter
          </p>
          <ol className="index-list">
            <li className="index-row">
              <RouteLink to="/connect" className="index-row-link">
                <span className="idx">05</span>
                <span className="idx-title">Connect</span>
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
