import { useEffect, useState } from 'react';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import useParallax from '../hooks/useParallax';
import { navigate } from '../router';
import StoryFigure from '../components/StoryFigure';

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

function scrollToChapter(id, { updateHash = true } = {}) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  el.focus({ preventScroll: true });
  if (updateHash) {
    window.history.replaceState(null, '', `${window.location.pathname}#${id}`);
  }
}

const CHAPTERS = [
  { id: 'chapter-01', no: '01', title: 'The Curious One' },
  { id: 'chapter-02', no: '02', title: 'The Maker' },
  { id: 'chapter-03', no: '03', title: 'The Explorer' },
  { id: 'chapter-04', no: '04', title: 'Finding My Way' },
  { id: 'chapter-05', no: '05', title: 'Building and Learning' },
  { id: 'chapter-06', no: '06', title: 'Beyond the Work' },
];

const PULL_QUOTES = {
  'chapter-03':
    'It was one thing to understand a concept in theory. It was another to work through the process of making something tangible.',
  'chapter-04': 'That curiosity would eventually lead me towards Product Management.',
  'chapter-05':
    'The experience reinforced something I find particularly important about AI products: automation can be useful, but it shouldn\u2019t remove accountability.',
};

const PULL_AFTER = {
  'chapter-03': 13,
  'chapter-04': 13,
  'chapter-05': 19,
};

function Chapter({ id, no, title, children, figures = [], dropcap = false, mirror = false }) {
  const pull = PULL_QUOTES[id];
  const after = PULL_AFTER[id];
  const paras = Array.isArray(children) ? children : [children];

  return (
    <section
      id={id}
      className={`chapter reveal${mirror ? ' chapter-alt' : ''}`}
      aria-label={`Chapter ${no}: ${title}`}
      tabIndex={-1}
    >
      <span className="chapter-no" aria-hidden="true">
        {no}
      </span>
      <p className="chapter-kicker">Chapter {no}</p>
      <h2 className="chapter-title">{title}</h2>
      <div className="reading-col">
        {paras.map((para, i) => (
          <div key={i}>
            <p className={i === 0 ? (dropcap ? 'lede has-dropcap' : 'lede') : 'sec-body'}>{para}</p>
            {pull && i === after && (
              <p className="pull-quote" aria-hidden="true">
                {pull}
              </p>
            )}
            {figures
              .filter((f) => typeof para === 'string' && para.includes(f.after))
              .map((f, j) => (
                <div className="story-insert" key={`fig-${j}`}>
                  {f.node}
                </div>
              ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Story() {
  const ref = useRevealOnScroll();
  useParallax();
  const [active, setActive] = useState('chapter-01');

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean);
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

  // Deep-link: on mount, jump to #chapter-0X if present in the URL hash.
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (/^chapter-0[1-6]$/.test(hash) && document.getElementById(hash)) {
      const frame = requestAnimationFrame(() => scrollToChapter(hash, { updateHash: false }));
      return () => cancelAnimationFrame(frame);
    }
  }, []);

  function goAnchor(id, e) {
    if (e) e.preventDefault();
    scrollToChapter(id);
  }

  return (
    <div ref={ref}>
      {/* PAGE HEAD */}
      <section className="section story-head" aria-label="My story">
        <div className="container">
          <div className="eyebrow-row reveal">
            <span className="eyebrow">My Story · A Personal Journey</span>
          </div>
          <div className="story-hero">
            <div>
              <h1 className="reveal">Every version of me has a story.</h1>
          <p className="sec-body reveal" style={{ marginTop: '22px' }}>
            There isn&rsquo;t one straight line that explains how I got here.
          </p>
          <p className="sec-body reveal">
            There are childhood curiosities, creative experiments, unexpected detours, decisions that
            changed my direction and experiences that taught me things I couldn&rsquo;t have learned
            any other way.
          </p>
          <p className="sec-body reveal">This is a little rewind through some of those chapters.</p>
            </div>
            <div className="story-hero-photo reveal">
              <StoryFigure
                src="/story/portrait-main-bw.jpg"
                alt="Black-and-white portrait of Osasumwen Ngozi Scott wearing a black shirt and striped tie"
                caption="Osasumwen Ngozi Scott"
                eager
                data-parallax
                data-speed="0.035"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER INDEX + RAIL */}
      <div className="container">
        <div className="story-layout">
          <div>
            <p className="contents-label eyebrow reveal">Chapters</p>
            <ol className="index-list reveal">
              {CHAPTERS.map((c) => (
                <li key={c.id} className="index-row">
                  <a
                    href={`#${c.id}`}
                    className="index-row-link"
                    onClick={(e) => goAnchor(c.id, e)}
                  >
                    <span className="idx">{c.no}</span>
                    <span className="idx-title">{c.title}</span>
                    <span className="row-arrow" aria-hidden="true">
                      &darr;
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <aside className="rail reveal" aria-label="Chapter progress">
            <p className="rail-label">Reading</p>
            <ol>
              {CHAPTERS.map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className={`rail-link${active === c.id ? ' active' : ''}`}
                    aria-current={active === c.id ? 'location' : undefined}
                    onClick={(e) => goAnchor(c.id, e)}
                  >
                    <span className="rail-no">{c.no}</span>
                    <span className="rail-title">{c.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>

      {/* CHAPTERS */}
      <div className="container">
        <Chapter id="chapter-01" no="01" title="The Curious One" dropcap>
          {[
            "I think I've always had a thing for figuring things out.",
            'I was quite a talkative child. The kind who could have plenty to say, ask a hundred questions, play a lot and somehow still come first in class.',
            'I loved reading and could get completely absorbed in a book. I enjoyed challenges, puzzles and anything that gave me something to figure out.',
            "I was also quite outspoken. I had opinions, enjoyed conversations and didn't mind exploring a different point of view just to understand where someone was coming from.",
            'I remember my uncle once challenging my siblings and me to figure out his four-digit phone password. We all took a shot at it, but I was the one who got it right. Little moments like that were always exciting to me. I enjoyed a good challenge, especially when it gave me an opportunity to think things through and figure something out.',
            'I enjoyed drawing, competitions, table tennis, cycling and football, too. There was usually something I wanted to try, learn or get better at.',
            "I didn't have some grand plan for what all these interests would eventually become. I was just a girl enjoying the process of discovering things.",
          ]}
        </Chapter>

        <Chapter id="chapter-02" no="02" title="The Maker" mirror>
          {[
            'I was probably going to try it eventually.',
            "Growing up, I watched my mum use her sewing machine. I was fascinated by what she could make with it, and whenever she wasn't around, I'd sometimes find myself experimenting with it.",
            "What started as curiosity gradually became something I genuinely enjoyed. I could get so absorbed in sewing that I'd lose track of time. There were even nights when my mum had to remind me that it was time to stop and go to sleep.",
            'At first, I worked on alterations. Then I started charging small amounts for the work I did. Eventually, I moved from adjusting clothes to making complete garments for people.',
            "I still remember the first gown I made for a friend and got paid for. It was ₦500. The amount wasn't really the point. I was excited that someone had trusted me to make an entire outfit, and that I had actually delivered.",
            'As I became more confident, people began bringing me their clothes. Friends, church members, people around me and eventually customers who came through referrals.',
            "One experience that stayed with me was making clothes for people abroad through a pastor's wife who referred me to her relatives. They would send their measurements, I'd make the clothes, and she would include them among the things being sent overseas.",
            'I took the work seriously. I cared about how the finished clothes looked, how they fitted and whether the person would be happy with what I\u2019d made.',
            "I enjoyed the entire process: choosing how to put things together, cutting the fabric, joining the pieces and seeing an idea become something tangible. Sometimes, I'd make something for myself simply because I'd imagined a design I wanted to try. People would see what I was wearing and ask me to make something similar.",
            'Of course, making things for other people came with responsibility. I had to understand what they wanted, clarify details when something wasn\u2019t clear and sometimes suggest styles when they weren\u2019t quite sure what would work for them.',
            "There was also the less glamorous side: deadlines, managing time and learning that taking on work meant being accountable for delivering it. I remember periods when I pushed myself far too hard trying to meet customers' deadlines. Looking back, I appreciate the discipline I developed, but I also understand that working yourself into exhaustion isn't something to celebrate.",
            "Eventually, when I got to the 200 level of my diploma studies, I made a decision to step away from sewing. I didn't want to lose focus on school or find myself choosing between two things I cared about.",
            "It wasn't because I had stopped enjoying it. I simply had to decide what needed my attention at that point in my life.",
            'And so, one chapter paused.',
            'But I was still the same person who enjoyed learning how things worked, trying things with her hands and seeing what she could make out of an idea.',
          ]}
        </Chapter>

        <Chapter
          id="chapter-03"
          no="03"
          title="The Explorer"
          figures={[
            {
              after: 'examined, understood and eventually built.',
              node: (
                <figure className="case-figure story-figure story-plate plate-2">
                  <div className="plate-grid">
                    <img
                      src="/assets/aistudio/IMG_2920_6a3ac016.jpg"
                      alt="MEE 221 hand-lettered engineering drawing title block bearing the name Scott Osasumwen, University of Benin"
                      loading="lazy"
                      decoding="async"
                    />
                    <img
                      src="/assets/aistudio/IMG_2898_959e2113.jpg"
                      alt="Osasumwen operating a blue Swaraj 978 FE agricultural tractor on field practicals at the University of Benin"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption>
                    Agricultural Engineering at UNIBEN: MEE 221 engineering drawing and field
                    machinery operation
                  </figcaption>
                </figure>
              ),
            },
            {
              after: 'solar-powered egg incubator',
              node: (
                <figure className="case-figure story-figure story-plate plate-3">
                  <div className="plate-grid">
                    <img
                      src="/assets/aistudio/IMG_2895_d7f1abe6.jpg"
                      alt="Osasumwen drilling a panel of the egg incubator cabinet in a workshop"
                      loading="lazy"
                      decoding="async"
                    />
                    <img
                      src="/assets/aistudio/IMG_7888_08c99aae.jpg"
                      alt="Interior of the egg incubator under construction, showing wiring and green sensor readout"
                      loading="lazy"
                      decoding="async"
                    />
                    <img
                      src="/assets/aistudio/IMG_2889_5c63fdfc.jpeg"
                      alt="The completed solar-powered egg incubator photographed with the project defense team holding their bound reports"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption>
                    Building the solar-powered egg incubator: drilling the cabinet, wiring the
                    interior, and the completed incubator with the defense team. Final-year project
                    (2024).
                  </figcaption>
                </figure>
              ),
            },
          ]}
        >
          {[
            "I didn't follow a straight line. And I don't think I needed to.",
            'At some point, I had to make decisions about the direction I wanted my education to take.',
            "My dad had suggested Art, which wasn't an unreasonable suggestion considering how much I enjoyed drawing and other creative activities. But I eventually chose the science class.",
            "I remember crying because I didn't want to be placed in the Arts class, and my dad respected my choice.",
            "I can't say I had one perfectly thought-out reason for that decision. I was still figuring things out, considering possibilities and trying to understand what I wanted.",
            'My educational journey eventually took me into Maritime Studies and ICT, which I studied for two years at the University of Benin, completing my diploma in January 2020.',
            'That was my first formal academic experience in a technical field. It gave me an opportunity to explore a different area of study and introduced me to another way of thinking about systems, technology and the world around me.',
            'After completing the diploma, I made another academic decision: to proceed through Direct Entry into Agricultural Engineering at the University of Benin.',
            "This was a new chapter, but it wasn't a departure from my interest in understanding how things work.",
            'I was particularly drawn to Agricultural Engineering because of its potential to address recurring problems in Nigerian agriculture. I liked the practical nature of the discipline and the idea of applying engineering principles to challenges that affect everyday life.',
            'I specialised in Food Processing and Storage, where I explored how engineering could improve the handling, processing and preservation of agricultural produce.',
            'I also enjoyed engineering drawing and the process of translating ideas into something that could be examined, understood and eventually built.',
            'My final-year project brought some of that interest together. Alongside my project team, we designed and fabricated a solar-powered egg incubator, getting hands-on with the practical work, including welding and electrical connections.',
            'It was one thing to understand a concept in theory. It was another to work through the process of making something tangible.',
            'I graduated with a Second Class Upper (2:1) in Agricultural Engineering, specialising in Food Processing and Storage.',
            "Looking back, my academic journey wasn't a perfectly mapped-out route. It involved exploring one discipline, making another choice and discovering new interests along the way.",
            'Each stage gave me something different to learn from, and each became part of the person I was still becoming.',
          ]}
        </Chapter>

        <Chapter
          id="chapter-04"
          no="04"
          title="Finding My Way"
          mirror
          figures={[
            {
              after: 'undertake a rotation at NIFOR',
              node: (
                <figure className="case-figure story-figure story-plate plate-2">
                  <div className="plate-grid">
                    <img
                      src="/assets/aistudio/IMG_6401_33ad1307.jpg"
                      alt="Osasumwen writing notes beside industrial machinery during her NIFOR rotation"
                      loading="lazy"
                    />
                    <img
                      src="/assets/aistudio/IMG_6418_03674eb7.jpg"
                      alt="Welding a steel cylinder with sparks flying in the NIFOR workshop"
                      loading="lazy"
                    />
                  </div>
                  <figcaption>SIWES rotation at NIFOR (2023): machinery fabrication and testing</figcaption>
                </figure>
              ),
            },
            {
              after: 'Then came NYSC.',
              node: (
                <StoryFigure
                  src="/assets/aistudio/IMG_5888.JPG_90f8d278.jpg"
                  alt="Osasumwen in NYSC uniform holding her Certificate of National Service outdoors"
                  caption="NYSC service (June 2025 – May 2026): Delta State Tractor Hiring Agency"
                />
              ),
            },
            {
              after: 'Nigerian Institution of Agricultural Engineers (NIAE)',
              node: (
                <figure className="case-figure story-figure story-plate plate-2">
                  <div className="plate-grid">
                    <img
                      src="/assets/aistudio/edd81d8e-333d-403e-9c88-be20d077a1eb_0fe61ca5.JPG"
                      alt="Group photograph at the Nigerian Institution of Agricultural Engineers Delta State Chapter annual conference"
                      loading="lazy"
                    />
                    <img
                      src="/assets/aistudio/a841607f-5c44-4477-87aa-5e25d4444d15_7adda471.jpg"
                      alt="Osasumwen speaking to secondary-school students during an NIAE engineering sensitisation outreach session"
                      loading="lazy"
                    />
                  </div>
                  <figcaption>
                    NIAE Delta State Chapter: annual conference and secondary-school engineering
                    sensitisation outreach
                  </figcaption>
                </figure>
              ),
            },
          ]}
        >
          {[
            'There was a lot more to learn beyond getting a degree.',
            "University wasn't just about attending lectures, completing assignments and preparing for examinations. I was also interested in getting involved, taking on responsibilities and experiencing things beyond my immediate academic environment.",
            'I served as Class Liaison for four years (2020–2024), which gave me opportunities to interact with classmates, communicate concerns and help bridge conversations between students and the people responsible for different aspects of our academic experience.',
            'I also served as Vice President of NAIPES during the 2020–2021 session. These experiences gave me opportunities to work with people, coordinate activities and understand the responsibilities that come with representing others.',
            'In 2023, I completed a Student Work Study placement at the Faculty Office of the Faculty of Engineering, University of Benin, supporting administrative activities, document management, meetings and departmental operations.',
            'These experiences exposed me to different kinds of responsibility. They also gave me opportunities to understand how much goes into keeping an organisation running.',
            'My practical exposure extended beyond the university environment. After the Work Study Programme, I had an opportunity to undertake a rotation at NIFOR (2023), where I gained hands-on exposure to oil palm operations, machinery fabrication and testing. It was another opportunity to see engineering principles in a working environment rather than only through academic exercises.',
            'In 2025, I also stepped into retail operations at Kiddies Books Emporium, organising a catalogue taxonomy across 10,000+ books and coordinating WhatsApp order fulfilment. Working close to everyday buyers and inventory bottlenecks taught me how much friction quietly hides inside informal systems.',
            'Then came NYSC.',
            'From June 2025 to May 2026, I served at the Tractor Hiring Agency under the Ministry of Agriculture and Natural Resources in Delta State, supporting machinery deployment and preparing budget and resource-related field data reports.',
            'It was eye-opening to see agricultural operations from another perspective, particularly the coordination, maintenance and trust required to make machinery services reliable when planting windows don\u2019t wait.',
            'My NYSC experience also gave me opportunities to get involved with the Nigerian Institution of Agricultural Engineers (NIAE), Delta State Chapter. I participated in the chapter\u2019s annual conference and a secondary-school sensitisation programme aimed at introducing students to Agricultural Engineering and the opportunities within the discipline.',
            'But NYSC also became a period of personal exploration.',
            'Somewhere along the way, I began looking more deliberately at other areas I wanted to understand. I had explored different interests before, but I was becoming increasingly curious about how ideas could be developed into products, how problems could be investigated and how teams could work towards building useful solutions.',
            'That curiosity would eventually lead me towards Product Management.',
            "I was still learning, still experimenting and still finding my footing. But I was beginning to discover new possibilities beyond the path I had originally imagined.",
          ]}
        </Chapter>

        <section id="chapter-05" className="chapter reveal" aria-label="Chapter 05: Building and Learning" tabIndex={-1}>
          <span className="chapter-no" aria-hidden="true">
            05
          </span>
          <p className="chapter-kicker">Chapter 05</p>
          <h2 className="chapter-title">Building and Learning</h2>
          <div className="reading-col">
            <p className="lede">Learning something is one thing. Putting it into practice is another.</p>
            <p className="sec-body">
              When I started learning Product Management, I was interested in understanding how
              products came together: how problems were identified, how ideas were validated, how
              decisions were made and how teams moved from an initial concept to something people
              could interact with.
            </p>
            <p className="sec-body">
              I completed TSAcademy&rsquo;s Product Management certification programme (January –
              July 2026), which gave me a structured foundation in product discovery, user research,
              prioritisation, strategy and end-to-end execution.
            </p>
            <p className="sec-body">
              As I learned, I also got opportunities to put that thinking into practice across five
              very different products. Each experience taught me something different.
            </p>

            <h3 className="story-subhead">DeepClear: Knowing when automation needs a human</h3>
            <p className="sec-body">DeepClear introduced me to a different kind of product challenge.</p>
            <p className="sec-body">
              I joined the project after my engineering partner invited me to collaborate on an
              AI-powered screenplay clearance and E&amp;O verification workflow for the Google Cloud
              Agentic Cinema Hackathon.
            </p>
            <p className="sec-body">
              As I examined the proposed 5-agent workflow, I started thinking about what happens when
              autonomous agents reach conflicting conclusions or cannot establish a reliable finding.
            </p>
            <p className="sec-body">
              I proposed introducing a fail-closed human-intervention Clearance Gate rather than
              allowing the system to keep cycling through unresolved risk, holding distribution
              until human remediation drops exposure from $650K to $0 Safe Harbor and unlocks the
              Form E&amp;O-2026 Evidence Binder.
            </p>
            <p className="sec-body">
              The experience reinforced something I find particularly important about AI products:
              automation can be useful, but it shouldn&rsquo;t remove accountability.
            </p>
            <p className="pull-quote" aria-hidden="true">
              {PULL_QUOTES['chapter-05']}
            </p>

            <h3 className="story-subhead">MeshTab: Making complex infrastructure feel simple</h3>
            <p className="sec-body">
              MeshTab took me into another unfamiliar area: fintech and cross-currency settlements.
            </p>
            <p className="sec-body">
              My engineering partner and I explored the opportunity within the Monad Metropolis
              hackathon (Agora AUSD partner track) and chose to build for everyday consumers using
              Web3 financial infrastructure.
            </p>
            <p className="sec-body">
              As Concept Originator and Product Lead, I defined the USD-locked multi-currency
              accounting rules, group expense ledger and debt-netting experience, collapsing 8
              un-netted transfers into 3 direct AUSD settlements (~1.28s median across 10 runs on
              Monad Testnet).
            </p>
            <p className="sec-body">
              Following our demonstration, an Agora Treasury Solutions representative reached out for
              a follow-up conversation. MeshTab remains a testnet prototype (unaudited, no real
              funds), which taught me to be honest about the gap between demonstrating an idea and
              earning mainnet readiness.
            </p>

            <h3 className="story-subhead">SafeSignal: Designing for safety when visibility is a risk</h3>
            <p className="sec-body">
              SafeSignal started as an individual product management assignment at TSAcademy, and I
              built it myself from discovery through interactive prototyping and usability testing.
            </p>
            <p className="sec-body">
              I shaped every product decision from a lived personal robbery experience at school,
              where phones were taken, SIM cards were removed and bystanders nearby couldn&rsquo;t
              help. Twelve lived-experience interviews confirmed why loud panic buttons fail under
              coercion.
            </p>
            <p className="sec-body">
              I built a stealth Lovable prototype disguised as a working calculator (hold 5 seconds
              to return), paired with 2-second stealth alerts, anonymous reporting, auto-captured
              GPS and a 10-minute check-in timer. In an 8-participant usability study, 8/8 completed
              reporting in under 60 seconds and 8/8 rated the disguise essential.
            </p>

            <h3 className="story-subhead">Museware: Exploring a different way to create</h3>
            <p className="sec-body">
              Museware introduced me to another interesting space: collaborative AI creation built
              around Meta&rsquo;s Muse models.
            </p>
            <p className="sec-body">
              Working alongside my engineering partner, I contributed to product direction, the
              plan-before-execution workflow (Blueprint &rarr; Approve &rarr; Verified build), the
              editable visual canvas, and transactional &ldquo;One batch, one undo&rdquo;
              interactions.
            </p>
            <p className="sec-body">
              It wasn&rsquo;t just about making AI generate screens. It was about keeping the human
              maker understandable, in control and actively involved in shaping the outcome.
            </p>

            <h3 className="story-subhead">WEAVE: From an observation to a product idea</h3>
            <p className="sec-body">
              WEAVE began with an everyday workplace problem I had observed: SME staff being called
              in to cover shifts, dealing with overtime and facing confusion over hours and pay.
            </p>
            <p className="sec-body">
              Inside a 10-person team of Product Managers at TSAcademy, where each of us took on
              different duties to bring the project to life, I originated the concept, helped gather
              50+ responses through Google Forms and follow-up interviews, scoped the MVP workflows
              for inconsistent connectivity, and built the interactive Lovable prototype featuring a
              28-second shift-claim flow and transparent earnings breakdowns.
            </p>

            <h3 className="story-subhead">Still learning, still building</h3>
            <p className="sec-body">
              These five projects have taken me through different problem spaces, technologies and
              kinds of collaboration.
            </p>
            <p className="sec-body">
              I&rsquo;ve learned that product work isn&rsquo;t simply about having good ideas or
              producing documentation. It&rsquo;s about understanding the problem, making thoughtful
              decisions, communicating clearly, working with constraints and being willing to revisit
              an approach when something isn&rsquo;t quite right.
            </p>
            <p className="sec-body">
              I&rsquo;m enjoying the process of getting better at turning uncertainty into direction
              and ideas into something people can rely on.
            </p>
          </div>
        </section>

        <Chapter id="chapter-06" no="06" title="Beyond the Work" mirror>
          {[
            "There's a whole person outside all of this.",
            "For someone who enjoys figuring things out, I also enjoy moments when there's absolutely nothing to figure out.",
            "I love a good laugh, and apparently, I'm quite funny. At least, that's what people keep telling me. I've had a few suggestions that I should explore comedy or stand-up, so perhaps there's an alternative career waiting somewhere.",
            'I enjoy good conversations, movies, cooking, dancing, travelling, learning random things and occasionally doing absolutely nothing.',
            "I also enjoy playing table tennis. People often say I have the physique of an athlete, which sounds promising until you discover that running isn't exactly my thing. I can only run when it's a life-or-death situation. Please manage your expectations if you ever put me in a race.",
            "I'm naturally curious and enjoy discovering new ideas, exploring different perspectives and occasionally going down rabbit holes I never planned to enter.",
            "But I'm also someone who feels things deeply.",
            "I don't always get everything right, and I don't expect every situation to turn out exactly as planned. Sometimes things work out better than expected, sometimes they go as planned, sometimes they take an unexpected turn, and sometimes they go completely sideways.",
            "I've learned that I don't have to pretend I'm unaffected when things don't go well. I can be disappointed, take time to process what happened, reflect and figure out what comes next.",
            "I value being able to acknowledge when I've made a mistake, apologise when necessary and make an honest effort to do better. I appreciate people who challenge my thinking, too. There's usually something worth reflecting on, even when I don't immediately agree.",
            'And then there are the dreams.',
            "I've always had big ones. I don't have every detail of the life I want figured out, but I know there's a lot I hope to experience, build and achieve. I want to keep growing, see more of the world, do meaningful work and look back one day with a genuine appreciation for how far the journey has taken me.",
            "I think there's room to be ambitious and playful, thoughtful and spontaneous, serious about your goals and still able to laugh at yourself.",
            'So, yes, I take my work seriously. But I\u2019m also just a girl with big dreams, a sense of humour, plenty of interests and a life I\u2019m still very excited to discover.',
          ]}
        </Chapter>

        {/* CLOSE */}
        <section className="story-close reveal" aria-label="Closing">
          <p className="closing-statement">
            After all, there&rsquo;s more than one way to be a person.
          </p>
          <p className="contents-label eyebrow" style={{ marginTop: '48px' }}>
            Next Chapter
          </p>
          <ol className="index-list">
            <li className="index-row">
              <RouteLink to="/how-i-think" className="index-row-link">
                <span className="idx">02</span>
                <span className="idx-title">How I Think</span>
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
