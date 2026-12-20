import useRevealOnScroll from '../hooks/useRevealOnScroll';
import { useLens } from '../hooks/useLens';
import { navigate } from '../router';
import PrincipleVisual from '../components/ThinkingVisuals';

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

const PRINCIPLES = [
  {
    no: '01',
    title: 'Understand Before You Solve',
    flip: false,
    close: 'For me, a good solution starts with asking better questions.',
    margin: [
      'What is actually happening?',
      'Why is it happening?',
      'Who is affected?',
    ],
    practice: '/selected-work/weave',
  },
  {
    no: '02',
    title: 'There\u2019s Usually More Than One Perspective',
    flip: true,
    close: 'I\u2019d rather leave a conversation with a better understanding than enter it determined to win.',
    margin: null,
    practice: '/selected-work/meshtab',
  },
  {
    no: '03',
    title: 'Reality Is Part of the Design',
    flip: false,
    close: 'For me, good design has to account for the world people actually live in, not just the ideal conditions we imagine for them.',
    margin: [
      'What happens if someone doesn\u2019t have reliable internet access?',
      'What if the person using the product isn\u2019t particularly comfortable with technology?',
      'What if the person responsible for a task is unavailable?',
    ],
    practice: '/selected-work/safesignal',
  },
  {
    no: '04',
    title: 'Not Everything Deserves Equal Attention',
    flip: true,
    close: 'For me, prioritisation is less about doing everything and more about giving attention to what genuinely deserves it.',
    margin: null,
    practice: null,
  },
  {
    no: '05',
    title: 'People Are Part of the Process',
    flip: false,
    close: 'Ultimately, the quality of what a team produces is connected to how well the people involved are able to work together.',
    margin: null,
    practice: null,
  },
  {
    no: '06',
    title: 'Being Wrong Isn\u2019t the End of the Conversation',
    flip: true,
    close: 'For me, being wrong doesn\u2019t have to end the conversation. Sometimes, it\u2019s where a more meaningful one begins.',
    margin: ['Was there something I could have communicated better?'],
    practice: '/selected-work/deepclear',
  },
  {
    no: '07',
    title: 'Good Work Goes Beyond Looking Good',
    flip: false,
    close: 'I think good work should give you something to be proud of, not just because of what you made, but because of what it made possible.',
    margin: null,
    practice: null,
  },
];

export default function PicturesThinking() {
  const ref = useRevealOnScroll();
  const { setLens } = useLens();

  function goFullThinking(e) {
    if (e) e.preventDefault();
    setLens('story');
    navigate('/how-i-think');
  }

  return (
    <div ref={ref} className="section-dark pthinking ps-page">
      <section className="section pthinking-head" aria-label="How I think, in pictures">
        <div className="container">
          <div className="eyebrow-row reveal">
            <span className="sec-no">02</span>
            <span className="eyebrow">How I Think</span>
          </div>
          <h1 className="reveal">I rarely look at something and stop at what I can see.</h1>
          <div className="pthinking-scale reveal" aria-hidden="true">
            <svg viewBox="0 0 680 42" focusable="false">
              <line x1="0" y1="22" x2="680" y2="22" stroke="#f1ede4" strokeOpacity="0.22" strokeWidth="1" />
              {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                const x = 18 + i * 107;
                const hot = i === 0;
                return (
                  <g key={i}>
                    <line
                      x1={x}
                      y1={hot ? 10 : 15}
                      x2={x}
                      y2={hot ? 34 : 29}
                      stroke={hot ? '#a58f70' : '#f1ede4'}
                      strokeOpacity={hot ? 1 : 0.36}
                      strokeWidth={hot ? 1.5 : 1}
                    />
                    <circle
                      cx={x}
                      cy="22"
                      r={hot ? 3.5 : 2}
                      fill={hot ? '#a58f70' : '#191a19'}
                      stroke={hot ? '#a58f70' : '#f1ede4'}
                      strokeOpacity={hot ? 1 : 0.45}
                      strokeWidth="1"
                    />
                  </g>
                );
              })}
              <line x1="18" y1="22" x2="125" y2="22" stroke="#a58f70" strokeWidth="1.4" />
              <text
                x="680"
                y="11"
                textAnchor="end"
                fontSize="9"
                fill="#a58f70"
                fontFamily="IBM Plex Mono, monospace"
                letterSpacing="1.6"
              >
                01 to 07 · SEVEN WORKING PRINCIPLES
              </text>
            </svg>
          </div>
        </div>
      </section>

      <div className="container">
        {PRINCIPLES.map((p) => (
          <section key={p.no} className={`pprinciple reveal${p.flip ? ' flip' : ''}`} aria-label={`Principle ${p.no}: ${p.title}`}>
            <p className="mono-no" aria-hidden="true">{p.no}</p>
            <div className="pthinking-grid">
              <div className="pthinking-text">
                <h2>{p.title}</h2>
                <p className="pthinking-close">{p.close}</p>
                {p.margin ? (
                  <ul className="pthinking-margin">
                    {p.margin.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                ) : null}
                {p.practice ? (
                  <RouteLink to={p.practice} className="mono-link">
                    In practice <span aria-hidden="true">&rarr;</span>
                  </RouteLink>
                ) : null}
              </div>
              <div className="pthinking-visual">
                <PrincipleVisual n={p.no} />
              </div>
            </div>
          </section>
        ))}

        <section className="ps-close reveal" aria-label="Closing">
          <p className="closing-huge">Still thinking. Still learning.</p>
          <button
            type="button"
            className="pic-switch"
            onClick={goFullThinking}
          >
            Read the full thinking <span className="arrow" aria-hidden="true">&rarr;</span>
          </button>
        </section>
      </div>
    </div>
  );
}
