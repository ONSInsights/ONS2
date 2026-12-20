import { useEffect, useState } from 'react';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import { navigate } from '../router';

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

function scrollToPrinciple(id, { updateHash = true } = {}) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  el.focus({ preventScroll: true });
  if (updateHash) {
    window.history.replaceState(null, '', `${window.location.pathname}#${id}`);
  }
}

const PRINCIPLES = [
  { id: 'principle-01', no: '01', title: 'Understand Before You Solve' },
  { id: 'principle-02', no: '02', title: "There's Usually More Than One Perspective" },
  { id: 'principle-03', no: '03', title: 'Reality Is Part of the Design' },
  { id: 'principle-04', no: '04', title: 'Not Everything Deserves Equal Attention' },
  { id: 'principle-05', no: '05', title: 'People Are Part of the Process' },
  { id: 'principle-06', no: '06', title: "Being Wrong Isn't the End of the Conversation" },
  { id: 'principle-07', no: '07', title: 'Good Work Goes Beyond Looking Good' },
];

function Diagram({ caption, children }) {
  return (
    <figure className="diagram" aria-hidden="true">
      <svg viewBox="0 0 320 200" role="presentation">
        {children}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

const GRAPHITE = '#191a19';
const BRASS = '#a58f70';
const PAPER = '#f1ede4';
const STONE = '#77766f';
const SAGE = '#5F7F7A';
const CLAY = '#B07A4F';
const MONO = '"IBM Plex Mono", monospace';

function DiagramArt({ no }) {
  switch (no) {
    case '01':
      return (
        <Diagram caption="asking better questions">
          <line x1="20" y1="36" x2="300" y2="36" stroke={PAPER} strokeWidth="1.25" strokeDasharray="4 4" opacity="0.7" />
          <line x1="48" y1="36" x2="48" y2="162" stroke={BRASS} strokeWidth="1.5" />
          {[
            { y: 66, label: 'L1 · WHAT' },
            { y: 112, label: 'L2 · WHY' },
            { y: 158, label: 'L3 · WHO' },
          ].map((row, idx) => (
            <g key={row.label}>
              <line x1="48" y1={row.y} x2="72" y2={row.y} stroke={idx === 2 ? BRASS : STONE} strokeWidth="1.25" />
              <circle cx="48" cy={row.y} r="3.5" fill={idx === 2 ? BRASS : GRAPHITE} stroke={BRASS} strokeWidth="1.4" />
              <rect
                x="72"
                y={row.y - 16}
                width="224"
                height="32"
                rx="1.5"
                fill={idx === 2 ? BRASS : PAPER}
                fillOpacity={idx === 2 ? 0.14 : 0.04}
                stroke={idx === 2 ? BRASS : STONE}
                strokeWidth="1"
              />
              <text x="86" y={row.y + 4} fontSize="9" fill={idx === 2 ? PAPER : STONE} fontFamily={MONO} letterSpacing="1.2">
                {row.label}
              </text>
            </g>
          ))}
        </Diagram>
      );
    case '02':
      return (
        <Diagram caption="think beyond my initial position">
          <line x1="44" y1="100" x2="124" y2="78" stroke={BRASS} strokeWidth="1.25" strokeDasharray="4 4" />
          <line x1="44" y1="100" x2="124" y2="122" stroke={BRASS} strokeWidth="1.25" strokeDasharray="4 4" />
          <line x1="276" y1="100" x2="196" y2="78" stroke={SAGE} strokeWidth="1.25" strokeDasharray="4 4" />
          <line x1="276" y1="100" x2="196" y2="122" stroke={SAGE} strokeWidth="1.25" strokeDasharray="4 4" />
          <polygon points="160,56 196,78 160,100 124,78" fill={PAPER} fillOpacity="0.06" stroke={PAPER} strokeWidth="1.2" />
          <polygon points="124,78 160,100 160,144 124,122" fill={BRASS} fillOpacity="0.22" stroke={BRASS} strokeWidth="1.5" />
          <polygon points="160,100 196,78 196,122 160,144" fill={SAGE} fillOpacity="0.22" stroke={SAGE} strokeWidth="1.5" />
          <circle cx="44" cy="100" r="6" fill={GRAPHITE} stroke={BRASS} strokeWidth="1.5" />
          <circle cx="276" cy="100" r="6" fill={GRAPHITE} stroke={SAGE} strokeWidth="1.5" />
        </Diagram>
      );
    case '03':
      return (
        <Diagram caption="the world people actually live in">
          <line x1="20" y1="68" x2="300" y2="68" stroke={STONE} strokeWidth="1.25" strokeDasharray="6 5" opacity="0.7" />
          <path
            d="M20 144 C 62 144, 78 96, 120 108 S 176 164, 218 132 S 262 92, 300 120"
            fill="none"
            stroke={BRASS}
           
            strokeWidth="2"
          />
          {[
            [116, 107],
            [204, 141],
            [262, 106],
          ].map(([x, y]) => (
            <g key={x}>
              <circle cx={x} cy={y} r="4.5" fill={GRAPHITE} stroke={PAPER} strokeWidth="1.5" />
              <circle cx={x} cy={y} r="1.8" fill={CLAY} />
            </g>
          ))}
        </Diagram>
      );
    case '04':
      return (
        <Diagram caption="what genuinely deserves it">
          {[
            [52, 146, 36, false],
            [106, 118, 64, false],
            [160, 54, 128, true],
            [214, 130, 52, false],
            [268, 102, 80, false],
          ].map(([x, y, h, hot]) => (
            <rect
              key={x}
              x={x - 15}
              y={y}
              width="30"
              height={h}
              rx="1.5"
              fill={hot ? BRASS : PAPER}
              fillOpacity={hot ? 0.92 : 0.04}
              stroke={hot ? BRASS : STONE}
             
              strokeWidth="1.25"
            />
          ))}
          <line x1="160" y1="24" x2="160" y2="48" stroke={BRASS} strokeWidth="1" strokeDasharray="3 3" />
          <line x1="20" y1="182" x2="300" y2="182" stroke={PAPER} strokeWidth="1.2" opacity="0.65" />
        </Diagram>
      );
    case '05':
      return (
        <Diagram caption="contribute meaningfully">
          <g stroke={STONE} strokeWidth="1.1" opacity="0.7">
            <line x1="60" y1="102" x2="132" y2="58" />
            <line x1="60" y1="102" x2="132" y2="146" />
            <line x1="132" y1="58" x2="210" y2="96" />
            <line x1="132" y1="146" x2="210" y2="96" />
            <line x1="210" y1="96" x2="272" y2="62" />
            <line x1="210" y1="96" x2="272" y2="142" />
          </g>
          {[
            [60, 102, 8, false],
            [132, 58, 7, false],
            [132, 146, 7, false],
            [210, 96, 12, true],
            [272, 62, 7, false],
            [272, 142, 7, false],
          ].map(([cx, cy, r, main], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r={r} fill={GRAPHITE} stroke={main ? BRASS : PAPER} strokeWidth={main ? '2' : '1.4'} />
              <circle cx={cx} cy={cy} r={main ? 3 : 2} fill={main ? BRASS : STONE} />
            </g>
          ))}
        </Diagram>
      );
    case '06':
      return (
        <Diagram caption="a better way forward">
          <path d="M24 140 C 66 140, 92 126, 126 112" fill="none" stroke={PAPER} strokeWidth="1.6" />
          <line x1="126" y1="112" x2="184" y2="90" stroke={STONE} strokeWidth="1.1" strokeDasharray="4 4" opacity="0.45" />
          <path d="M126 112 C 122 146, 148 156, 178 144" fill="none" stroke={CLAY} strokeWidth="1.5" strokeDasharray="4 3" />
          <path d="M178 144 C 222 126, 250 88, 290 62" fill="none" stroke={SAGE} strokeWidth="2.2" />
          <polygon points="295,59 284,60 289,69" fill={SAGE} />
          <circle cx="126" cy="112" r="5.5" fill={GRAPHITE} stroke={CLAY} strokeWidth="1.8" />
          <circle cx="126" cy="112" r="2" fill={CLAY} />
        </Diagram>
      );
    case '07':
      return (
        <Diagram caption="what it made possible">
          <line x1="160" y1="34" x2="160" y2="176" stroke={BRASS} strokeWidth="1" strokeDasharray="3 3" opacity="0.55" />
          <polygon points="160,114 242,146 160,178 78,146" fill={SAGE} fillOpacity="0.16" stroke={SAGE} strokeWidth="1.25" />
          <polygon points="160,82 242,114 160,146 78,114" fill={BRASS} fillOpacity="0.2" stroke={BRASS} strokeWidth="1.4" />
          <polygon points="160,46 242,78 160,110 78,78" fill={GRAPHITE} fillOpacity="0.92" stroke={PAPER} strokeWidth="1.6" />
        </Diagram>
      );
    default:
      return null;
  }
}

function Principle({ no, title, paras, practice, marginQs, marginLabel = 'Questions I ask' }) {
  const body = paras.slice(0, -1);
  const close = paras[paras.length - 1];
  const alt = Number(no) % 2 === 0;

  return (
    <section id={`principle-${no}`} className={`chapter principle reveal${marginQs ? ' has-marginqs' : ''}${alt ? ' chapter-alt' : ''}`} aria-label={`Principle ${no}: ${title}`} tabIndex={-1}>
      <span className="chapter-no" aria-hidden="true">
        {no}
      </span>
      <p className="chapter-kicker">Principle {no}</p>
      <h2 className="chapter-title">{title}</h2>
      <div className="principle-spread">
        <div className="principle-textcol">
          <div className="reading-col">
            {body.map((para, i) => (
              <p key={i} className={i === 0 ? 'lede' : 'sec-body'}>
                {para}
              </p>
            ))}
          </div>
          <p className="principle-close">{close}</p>
          {practice ? (
            <p className="in-practice">
              <span className="in-practice-kicker">In practice</span>
              <RouteLink to={practice.to} className="u-link">
                {practice.text}
              </RouteLink>
            </p>
          ) : null}
        </div>
        <div className="principle-visual">
          <div className="diagram-panel reveal">
            <DiagramArt no={no} />
          </div>
          {marginQs ? (
            <aside className="margin-qs reveal" aria-label={marginLabel}>
              <p className="margin-qs-label">{marginLabel}</p>
              <ul>
                {marginQs.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </aside>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default function Thinking() {
  const ref = useRevealOnScroll();
  const [active, setActive] = useState('principle-01');

  useEffect(() => {
    const sections = PRINCIPLES.map((p) => document.getElementById(p.id)).filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (/^principle-0[1-7]$/.test(hash) && document.getElementById(hash)) {
      const frame = requestAnimationFrame(() => scrollToPrinciple(hash, { updateHash: false }));
      return () => cancelAnimationFrame(frame);
    }
  }, []);

  function goAnchor(id, e) {
    if (e) e.preventDefault();
    scrollToPrinciple(id);
  }

  return (
    <div ref={ref} className="section-dark thinking">
      {/* OPENING */}
      <section className="section thinking-open" aria-label="How I think">
        <div className="container">
          <div className="eyebrow-row reveal">
            <span className="sec-no">02</span>
            <span className="eyebrow">How I Think</span>
          </div>
          <h1 className="thinking-statement reveal">
            I rarely look at something and stop at what I can see.
          </h1>
          <div className="reading-col">
            <p className="sec-body reveal" style={{ marginTop: '26px' }}>
              I&rsquo;m usually interested in understanding what sits beneath the surface.
            </p>
            <p className="sec-body reveal">
              Why does something work this way? What led to this decision? Who does it affect? Is
              there something we&rsquo;re overlooking? And could there be another way to approach it?
            </p>
            <p className="sec-body reveal">
              I don&rsquo;t always arrive at an answer immediately. Sometimes, understanding a
              situation means looking at it from several angles, questioning my initial assumptions
              and being willing to reconsider what I thought I knew.
            </p>
            <p className="sec-body reveal">I enjoy that process.</p>
            <p className="sec-body reveal">
              It&rsquo;s part of how I approach problems, how I work with people and how I think
              about the things we create.
            </p>
            <p className="sec-body reveal">
              Over time, I&rsquo;ve developed a few ways of looking at things that influence how I
              make decisions and approach different situations. They&rsquo;re not rules I expect to
              have all the answers to, but principles I keep returning to, learning from and
              sometimes having to remind myself of.
            </p>
            <p className="sec-body reveal">This page is a little exploration of that process.</p>
          </div>
        </div>
      </section>

      {/* PRINCIPLES INDEX + RAIL */}
      <div className="container">
        <div className="story-layout">
          <div>
            <p className="contents-label eyebrow reveal">Principles</p>
            <ol className="index-list reveal">
              {PRINCIPLES.map((p) => (
                <li key={p.id} className="index-row">
                  <a
                    href={`#${p.id}`}
                    className="index-row-link"
                    onClick={(e) => goAnchor(p.id, e)}
                  >
                    <span className="idx">{p.no}</span>
                    <span className="idx-title">{p.title}</span>
                    <span className="row-arrow" aria-hidden="true">
                      &darr;
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <aside className="rail reveal" aria-label="Principle progress">
            <p className="rail-label">Reading</p>
            <ol>
              {PRINCIPLES.map((p) => (
                <li key={p.id}>
                  <a
                    href={`#${p.id}`}
                    className={`rail-link${active === p.id ? ' active' : ''}`}
                    aria-current={active === p.id ? 'location' : undefined}
                    onClick={(e) => goAnchor(p.id, e)}
                  >
                    <span className="rail-no">{p.no}</span>
                    <span className="rail-title">{p.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>

      {/* PRINCIPLES */}
      <div className="container">
        <Principle
          no="01"
          title="Understand Before You Solve"
          marginQs={[
            'What is actually happening?',
            'Why is it happening?',
            'Who is affected?',
            'What has already been tried?',
          ]}
          paras={[
            "I'm usually more interested in understanding why something is happening than immediately deciding what to do about it.",
            "When I encounter a problem, my first instinct isn't necessarily to jump into solution mode.",
            'I want to understand the circumstances surrounding it. What is actually happening? Why is it happening? Who is affected? What has already been tried? And is the problem we\u2019re discussing really the problem that needs solving?',
            "I've learned that what initially appears to be the problem isn't always the whole story.",
            "Sometimes, people are reacting to a visible symptom while something else is happening underneath. Sometimes, the process itself is the problem. And sometimes, the solution people are asking for isn't necessarily what would address their actual difficulty.",
            "I also pay attention to the circumstances surrounding a problem. The same solution might work in one situation and fail completely in another because the people, resources or conditions are different.",
            "That doesn't mean I believe every situation requires endless investigation. There comes a point when you have to make a decision and move.",
            "But I would rather spend time understanding what I'm dealing with than rush into building something simply because I can.",
            'For me, a good solution starts with asking better questions.',
          ]}
          practice={{
            text: 'WEAVE \u2014 researching workforce coordination challenges across 50+ responses before settling on a product solution.',
            to: '/selected-work/weave',
          }}
        />

        <Principle
          no="02"
          title="There's Usually More Than One Perspective"
          marginQs={[
            'Why do they see it differently?',
            "Is there something I haven't considered?",
            "Did I make an assumption that wasn't entirely accurate?",
          ]}
          paras={[
            "I'm comfortable with the possibility that someone else might see something I don't.",
            "I enjoy conversations where people bring different perspectives to the table. I don't necessarily expect everyone to agree with me, and I don't think disagreement is automatically a bad thing.",
            "In fact, I usually appreciate it when someone challenges my thinking. It gives me something to reflect on.",
            "Why do they see it differently? Is there something I haven't considered? Did I make an assumption that wasn't entirely accurate? Or perhaps I understood the situation one way, while someone else experienced it differently.",
            "People approach situations with different experiences, assumptions, priorities and information. Sometimes, what makes perfect sense to one person might look completely different to someone else.",
            "I'm also conscious that what I intend to communicate isn't always what another person receives. When there's a misunderstanding, I'm interested in understanding where the disconnect happened rather than immediately deciding who was wrong.",
            "That doesn't mean I abandon my position every time someone disagrees with me. I can consider another perspective, examine the reasoning behind it and still arrive at a different conclusion.",
            'For me, the important thing is being willing to think beyond my initial position.',
            "Sometimes, a conversation changes my mind. Sometimes, it helps me understand why I still hold my original view. And sometimes, it reveals that there's a middle ground neither person initially considered.",
            "I don't think every disagreement needs to become a competition over who is right.",
            "I'd rather leave a conversation with a better understanding than enter it determined to win.",
          ]}
          practice={{
            text: 'MeshTab \u2014 considering how different members of a group experience shared expenses and settlement.',
            to: '/selected-work/meshtab',
          }}
        />

        <Principle
          no="03"
          title="Reality Is Part of the Design"
          marginQs={[
            "What happens if someone doesn't have reliable internet access?",
            "What if the person using the product isn't particularly comfortable with technology?",
            'What if the person responsible for a task is unavailable?',
          ]}
          paras={[
            "I don't think solutions should be designed for a world that doesn't exist.",
            "It's easy to imagine how something should work when everything goes according to plan.",
            'The user understands the instructions. Everyone has access to the resources they need. Nothing unexpected happens. Every process works exactly as intended.',
            "But that's rarely how things work in reality.",
            "People have different circumstances, different levels of understanding and different limitations. Processes encounter obstacles. Resources aren't always available. And sometimes, the people expected to use a solution behave in ways nobody initially anticipated.",
            'I find myself thinking about those situations quite often.',
            "What happens if someone doesn't have reliable internet access? What if the person using the product isn't particularly comfortable with technology? What if the person responsible for a task is unavailable? What happens when the process doesn't go as expected?",
            "I don't ask these questions because I expect everything to go wrong. I ask because I think a solution should account for the conditions in which it will actually be used.",
            "People don't interact with products in controlled environments. They use them in the middle of everyday life, with all its limitations and unpredictability.",
            "I've come to appreciate that a product can look excellent in a presentation and still struggle when it meets the realities of its users.",
            'For me, good design has to account for the world people actually live in, not just the ideal conditions we imagine for them.',
          ]}
          practice={{
            text: 'SafeSignal \u2014 designing a calculator-disguised, low-visibility safety workflow for coerced real-world threat environments.',
            to: '/selected-work/safesignal',
          }}
        />

        <Principle
          no="04"
          title="Not Everything Deserves Equal Attention"
          marginLabel="In the margin"
          marginQs={[
            "I don't believe the loudest request should automatically become the most important one.",
          ]}
          paras={[
            "I don't think everything deserves the same level of attention.",
            'There are usually several things competing for attention at once. Different people have different expectations, different problems need solving and there is rarely enough time or resources to do absolutely everything.',
            'So, at some point, you have to make choices.',
            "When I'm considering what to prioritise, I tend to look at what actually matters, who is affected and what difference a particular decision is likely to make.",
            "I don't believe the loudest request should automatically become the most important one. Neither do I think something should take priority simply because it's easier to accomplish.",
            'I want to understand the impact.',
            "In product work, that means looking beyond how interesting a feature might be and asking whether it addresses something users genuinely need. It also means recognising that not every request belongs in the product, even when there's a good reason behind it.",
            "I think about trade-offs, too. A decision that benefits one person or group might create difficulties for another. Whenever possible, I like looking for an approach that considers both sides without creating unnecessary disadvantages for either.",
            'Of course, not every situation has a perfect middle ground. Sometimes, a difficult decision has to be made, and trying to satisfy everyone can make things worse.',
            "I'm learning to appreciate that making a thoughtful decision doesn't always mean making everyone happy. It means understanding the consequences, being clear about why the decision was made and taking responsibility for it.",
            "For me, prioritisation is less about doing everything and more about giving attention to what genuinely deserves it.",
          ]}
        />

        <Principle
          no="05"
          title="People Are Part of the Process"
          marginLabel="In the margin"
          marginQs={[
            'People have different strengths, different ways of approaching tasks and different things they bring to a team.',
          ]}
          paras={[
            "I don't think working with people means expecting everyone to work exactly like you.",
            'People have different strengths, different ways of approaching tasks and different things they bring to a team.',
            "I've come to appreciate that what someone believes they're particularly good at isn't always where they produce their best work. Sometimes, people discover their strengths through experience, feedback and being given opportunities to try something different.",
            "I don't see collaboration as simply distributing tasks and waiting for everyone to deliver.",
            'I think it involves paying attention to how people work, understanding what they need and creating room for them to contribute meaningfully.',
            "When someone's work isn't meeting expectations, my first instinct is to understand why. Perhaps the task isn't suited to their strengths. Perhaps something wasn't communicated clearly. Perhaps they need support, or perhaps there's a different issue that needs addressing.",
            "That doesn't mean standards should disappear.",
            "If someone's contribution affects the quality of the overall work, I think it's important to have an honest conversation about it. How I approach that conversation depends on the situation, but I don't believe ignoring an issue helps anyone.",
            "I also appreciate people who are willing to challenge my decisions. I don't need everyone to agree with me, and I don't think leadership means having the final answer to everything.",
            'What matters to me is that we can communicate, take responsibility for our contributions and work towards something we can all stand behind.',
            'I like seeing people do good work, especially when they have the opportunity to contribute in ways that bring out their strengths.',
            'Ultimately, the quality of what a team produces is connected to how well the people involved are able to work together.',
          ]}
        />

        <Principle
          no="06"
          title="Being Wrong Isn't the End of the Conversation"
          marginQs={[
            'Why did I approach it that way?',
            'What did the other person see that I might have overlooked?',
            'Was there something I could have communicated better?',
          ]}
          paras={[
            "I've never really seen the point of pretending I have everything figured out.",
            "I can be confident about a decision and still be open to the possibility that I've missed something. Someone might challenge my thinking, point out something I hadn't considered or interpret my actions differently from how I intended them.",
            "My first instinct isn't necessarily to dismiss that perspective. I'm usually interested in understanding it.",
            'Why did I approach it that way? What did the other person see that I might have overlooked? Was there something I could have communicated better? Or was my intention understood differently from what I meant?',
            "Sometimes, reflecting on those questions reinforces my original decision. Other times, it shows me where I need to reconsider things.",
            "I actually appreciate being given something to think about. Not because every criticism is automatically right, but because a different perspective can reveal something I wouldn't have noticed on my own.",
            "And when I realise I've made a mistake, I don't think acknowledging it should be the difficult part.",
            "I'd rather admit where I got it wrong, apologise where necessary and think about how to make things right. An apology matters, but so does what happens afterwards. How do we move forward? What needs to change? How do we avoid repeating the same situation?",
            "Of course, that doesn't mean every difficult moment is easy to process.",
            "Sometimes I feel disappointed. Sometimes things don't turn out the way I hoped, and I need a little time to sit with that feeling. I've learnt that pretending not to feel something doesn't make it disappear. It can simply find its way into how I respond to other people or handle the next situation.",
            'So I let myself feel it, reflect on it and eventually move forward.',
            'I also think hindsight is useful, provided we allow it to teach us rather than spend all our time wishing we had done things differently.',
            "I won't always get things right. Neither will the people I work or interact with. But I think there's something valuable about being able to have an honest conversation, take responsibility and make room for a better way forward.",
            "For me, being wrong doesn't have to end the conversation. Sometimes, it's where a more meaningful one begins.",
          ]}
          practice={{
            text: 'DeepClear \u2014 introducing fail-closed human intervention when automated findings are contested or unreliable.',
            to: '/selected-work/deepclear',
          }}
        />

        <Principle
          no="07"
          title="Good Work Goes Beyond Looking Good"
          marginLabel="In the margin"
          marginQs={[
            'For me, quality goes beyond how something appears.',
          ]}
          paras={[
            "I appreciate good presentation. I enjoy seeing things that are thoughtfully put together, well-designed and carefully executed.",
            "But I don't think looking good is enough to make something good.",
            "For me, quality goes beyond how something appears. It has a lot to do with whether it actually serves the purpose it was created for, whether the important details have been considered and whether the people it's intended for can get something meaningful out of it.",
            "A product can have a beautiful interface, impressive features and a convincing presentation, but if the people it's meant to serve are still struggling with the problem it was supposed to solve, then something is missing.",
            "I'd rather see something that genuinely works for its intended purpose, even if there's still room to improve how it looks, than something that looks impressive but falls short where it matters.",
            "That doesn't mean presentation is unimportant. It means presentation and functionality should work together. Neither should become an excuse to neglect the other.",
            "I also think quality requires a certain level of thoughtfulness. It's in the questions asked before work begins, the details considered during execution, the decisions made when something isn't working and the willingness to revisit an approach when there's a better way.",
            'And sometimes, that means going beyond what was initially requested.',
            "Not necessarily by adding more features or making something unnecessarily complicated, but by noticing what could make the experience better, what might have been overlooked or what would help the final result serve its purpose more effectively.",
            'I pay attention to how people respond to what we\u2019ve created, too.',
            "If a product works well for most of its users, that's encouraging. But I'm still interested in hearing from the people who aren't satisfied. What were they expecting? Is there something we haven't considered? Is the issue something we can improve, or is it a difference between what they need and what the product is designed to offer?",
            "I don't believe every request should automatically become a product decision. Sometimes there's a genuine improvement to make. Other times, the better decision is to understand the feedback without changing the product's direction.",
            "The important thing is not to dismiss the people using what we've created.",
            "There's also the question of integrity.",
            "I don't think quality should depend on whether someone is watching, whether the work will receive recognition or whether anyone will notice a shortcut was taken. I want to be able to stand behind what I've contributed and know that I didn't knowingly compromise what mattered just to get something across the finish line.",
            'And when I look back at a piece of work, I want to see more than the fact that it was completed.',
            "I want to see that it served its purpose. That the people it was created for could actually benefit from it. That the important details weren't ignored. And, where possible, that it did a little more than we initially set out to achieve.",
            'I think good work should give you something to be proud of, not just because of what you made, but because of what it made possible.',
          ]}
        />

        {/* CLOSE */}
        <section className="story-close thinking-close reveal" aria-label="Closing">
          <p className="closing-statement">Still thinking. Still learning.</p>
          <div className="reading-col" style={{ marginTop: '28px' }}>
            <p className="sec-body">
              These are some of the principles that influence how I approach the things I do.
            </p>
            <p className="sec-body">
              They&rsquo;re not fixed answers, and I don&rsquo;t expect to get everything right every
              time. Some of them have come from experience, others from conversations, mistakes,
              observations and questions I keep returning to.
            </p>
            <p className="sec-body">
              I&rsquo;m still learning, still questioning and still discovering better ways to
              approach things.
            </p>
            <p className="sec-body">And I think that&rsquo;s part of the point.</p>
          </div>
          <p className="contents-label eyebrow" style={{ marginTop: '48px' }}>
            Next Chapter
          </p>
          <ol className="index-list">
            <li className="index-row">
              <RouteLink to="/selected-work" className="index-row-link">
                <span className="idx">03</span>
                <span className="idx-title">Selected Work</span>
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
