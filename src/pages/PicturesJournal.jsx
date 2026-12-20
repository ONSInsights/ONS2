import { useState } from 'react';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import { navigate } from '../router';
import { ESSAYS, ESSAY_ORDER } from '../data/essays';
import { JournalMotif } from '../components/Illustrations';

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

export default function PicturesJournal() {
  const ref = useRevealOnScroll();
  const [filter, setFilter] = useState('all');

  const published = ESSAY_ORDER.filter((slug) => ESSAYS[slug].body);
  const filtered = published.filter((slug) => matchesFilter(slug, filter));
  const latest = filter === 'all' && published.length ? ESSAYS[published[published.length - 1]] : null;
  const archive = latest ? filtered.filter((slug) => slug !== latest.slug) : filtered;

  return (
    <div ref={ref} className="section-dark pjournal ps-page">
      {/* HEAD */}
      <section className="section pjournal-head" aria-label="Journal, in pictures">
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
                      onClick={() => setFilter(f.id)}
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
        </div>
      </section>

      <div className="container">
        {/* FEATURED LATEST */}
        {latest && (
          <section className="pj-featured reveal" aria-label="Latest from the Journal">
            <p className="contents-label eyebrow">Latest from the Journal</p>
            <div className="pj-featured-motif" aria-hidden="true">
              <JournalMotif slug={latest.slug} />
            </div>
            <h2 className="featured-title">
              <RouteLink to={`/journal/${latest.slug}`}>{latest.title}</RouteLink>
            </h2>
            <p className="sec-body">{latest.description}</p>
            <p className="featured-date">{latest.date}</p>
          </section>
        )}

        {/* MOTIF MAP */}
        {filter === 'all' && (
          <section className="pj-map reveal" aria-label="Nine essays, nine marks">
            <ol className="pj-motifs" aria-hidden="true">
              {ESSAY_ORDER.map((slug) => (
                <li key={slug}>
                  <JournalMotif slug={slug} />
                  <span className="pj-motif-no">{ESSAYS[slug].no}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* ARCHIVE */}
        <section className="pj-archive" aria-label="From the Journal">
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
                    <span className="pj-row-motif" aria-hidden="true">
                      <JournalMotif slug={slug} />
                    </span>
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

        {/* RABBIT HOLE NOTE */}
        <section className="pj-rabbit reveal" aria-label="Notes From The Rabbit Hole">
          <p className="contents-label eyebrow">Notes From The Rabbit Hole</p>
          <div className="reading-col">
            <p className="sec-body">Not every thought needs a full essay.</p>
            <p className="sec-body">
              Sometimes, an interesting observation, a question or an unexpected connection deserves
              a little space of its own.
            </p>
            <p className="sec-body">
              Notes From The Rabbit Hole is where those smaller thoughts live. Short reflections,
              passing curiosities and ideas that might lead somewhere interesting, or might simply
              be worth thinking about.
            </p>
            <p className="sec-body">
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
