import { useState } from 'react';

const GRAPHITE = '#191a19';
const PAPER = '#f1ede4';
const BRASS = '#a58f70';
const STONE = '#77766f';
const CLAY = '#B07A4F';
const SAGE = '#5F7F7A';
const MONO = '"IBM Plex Mono", monospace';

/* 1 — UNDERSTAND: architectural root-cause strata with selectable depth layers. */
function P1Strata() {
  const [selected, setSelected] = useState(0);
  const layers = [
    {
      id: 'stratum-1',
      depth: 'L1',
      q: 'What is actually happening?',
      y: 86,
      h: 50,
      fill: PAPER,
      baseOpacity: 0.05,
    },
    {
      id: 'stratum-2',
      depth: 'L2',
      q: 'Why is it happening?',
      y: 144,
      h: 50,
      fill: BRASS,
      baseOpacity: 0.08,
    },
    {
      id: 'stratum-3',
      depth: 'L3',
      q: 'Who is affected?',
      y: 202,
      h: 50,
      fill: CLAY,
      baseOpacity: 0.09,
    },
  ];
  const activeLayer = layers[selected] || layers[0];

  return (
    <div className="pv">
      <svg
        viewBox="0 0 460 280"
        role="img"
        aria-label="Architectural depth diagram descending from surface symptom through three diagnostic inquiry layers"
      >
        {/* Surface symptom datum */}
        <text x="24" y="34" fontSize="9.5" fill={STONE} fontFamily={MONO} letterSpacing="1.6">
          SURFACE SYMPTOM
        </text>
        <line
          x1="24"
          y1="48"
          x2="436"
          y2="48"
          stroke={PAPER}
          strokeWidth="1.25"
          strokeDasharray="5 5"
          opacity="0.7"
        />
        <circle cx="428" cy="48" r="3.5" fill={CLAY} />

        {/* Vertical diagnostic probe shaft */}
        <line x1="62" y1="48" x2="62" y2={activeLayer.y + 25} stroke={BRASS} strokeWidth="1.5" />

        {layers.map((l, idx) => {
          const isOn = selected === idx;
          return (
            <g
              key={l.id}
              className="stratum"
              tabIndex="0"
              role="button"
              aria-pressed={isOn}
              aria-label={`${l.depth}: ${l.q}`}
              onClick={() => setSelected(idx)}
              onMouseEnter={() => setSelected(idx)}
              onFocus={() => setSelected(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelected(idx);
                }
              }}
            >
              <rect
                className="stratum-band"
                x="88"
                y={l.y}
                width="348"
                height={l.h}
                rx="2"
                fill={l.fill}
                fillOpacity={isOn ? 0.16 : l.baseOpacity}
                stroke={isOn ? BRASS : STONE}
                strokeWidth={isOn ? '1.5' : '1'}
                strokeOpacity={isOn ? 1 : 0.45}
              />
              <line
                x1="62"
                y1={l.y + 25}
                x2="88"
                y2={l.y + 25}
                stroke={isOn ? BRASS : STONE}
                strokeWidth={isOn ? '1.5' : '1'}
                opacity={isOn ? 1 : 0.45}
              />
              <circle
                cx="62"
                cy={l.y + 25}
                r={isOn ? 4.5 : 3}
                fill={isOn ? BRASS : GRAPHITE}
                stroke={isOn ? BRASS : STONE}
                strokeWidth="1.5"
              />
              <text
                x="24"
                y={l.y + 29}
                fontSize="10"
                fill={isOn ? BRASS : STONE}
                fontFamily={MONO}
                letterSpacing="1.2"
              >
                {l.depth}
              </text>
              <text
                x="108"
                y={l.y + 29}
                fontSize="11.5"
                fill={isOn ? PAPER : STONE}
                fontFamily={MONO}
                letterSpacing="0.5"
              >
                {l.q}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="pv-caption">Moving beneath the first symptom to the structure underneath.</p>
    </div>
  );
}

const READING_A =
  'Sometimes, what makes perfect sense to one person might look completely different to someone else.';
const READING_B =
  'Or perhaps I understood the situation one way, while someone else experienced it differently.';

/* 2 — PERSPECTIVES: true connected isometric cube seen from two labeled viewpoints. */
function P2Readings() {
  const [active, setActive] = useState('A');
  const aOn = active === 'A';
  return (
    <div className="pv">
      <svg
        viewBox="0 0 460 280"
        role="img"
        aria-label="An isometric cube observed from two distinct viewpoints illuminating different faces of the same object"
      >
        {/* Subtle reference axis */}
        <line x1="230" y1="36" x2="230" y2="244" stroke={STONE} strokeWidth="0.75" strokeDasharray="3 5" opacity="0.35" />

        {/* Sightlines from View A (left) */}
        <g stroke={aOn ? BRASS : STONE} strokeWidth={aOn ? 1.75 : 1} opacity={aOn ? 0.95 : 0.3}>
          <line x1="68" y1="142" x2="176" y2="112" strokeDasharray="4 4" />
          <line x1="68" y1="142" x2="176" y2="178" strokeDasharray="4 4" />
          <line x1="68" y1="142" x2="230" y2="144" strokeDasharray="2 4" opacity="0.65" />
        </g>

        {/* Sightlines from View B (right) */}
        <g stroke={aOn ? STONE : SAGE} strokeWidth={aOn ? 1 : 1.75} opacity={aOn ? 0.3 : 0.95}>
          <line x1="392" y1="142" x2="284" y2="112" strokeDasharray="4 4" />
          <line x1="392" y1="142" x2="284" y2="178" strokeDasharray="4 4" />
          <line x1="392" y1="142" x2="230" y2="144" strokeDasharray="2 4" opacity="0.65" />
        </g>

        {/* Isometric cube: Top, Left face (View A), Right face (View B) */}
        <polygon
          points="230,80 284,112 230,144 176,112"
          fill={PAPER}
          fillOpacity="0.06"
          stroke={PAPER}
          strokeWidth="1.4"
          strokeOpacity="0.7"
        />
        <polygon
          points="176,112 230,144 230,210 176,178"
          fill={aOn ? BRASS : PAPER}
          fillOpacity={aOn ? 0.28 : 0.04}
          stroke={aOn ? BRASS : PAPER}
          strokeWidth={aOn ? 2 : 1.25}
          strokeOpacity={aOn ? 1 : 0.55}
        />
        <polygon
          points="230,144 284,112 284,178 230,210"
          fill={aOn ? PAPER : SAGE}
          fillOpacity={aOn ? 0.04 : 0.3}
          stroke={aOn ? PAPER : SAGE}
          strokeWidth={aOn ? 1.25 : 2}
          strokeOpacity={aOn ? 0.55 : 1}
        />
        <circle cx="230" cy="144" r="3" fill={PAPER} />

        {/* Viewpoint A marker */}
        <circle cx="68" cy="142" r="11" fill={GRAPHITE} stroke={aOn ? BRASS : STONE} strokeWidth={aOn ? 2 : 1.25} />
        <circle cx="68" cy="142" r="3" fill={aOn ? BRASS : STONE} />
        <text x="68" y="174" textAnchor="middle" fontSize="9.5" fill={aOn ? BRASS : STONE} fontFamily={MONO} letterSpacing="1.4">
          VIEW A
        </text>

        {/* Viewpoint B marker */}
        <circle cx="392" cy="142" r="11" fill={GRAPHITE} stroke={aOn ? STONE : SAGE} strokeWidth={aOn ? 1.25 : 2} />
        <circle cx="392" cy="142" r="3" fill={aOn ? STONE : SAGE} />
        <text x="392" y="174" textAnchor="middle" fontSize="9.5" fill={aOn ? STONE : SAGE} fontFamily={MONO} letterSpacing="1.4">
          VIEW B
        </text>
      </svg>
      <div className="pv-controls" role="group" aria-label="Choose a perspective">
        {['A', 'B'].map((r) => (
          <button
            key={r}
            type="button"
            className="pv-btn"
            aria-pressed={active === r}
            onClick={() => setActive(r)}
          >
            Perspective {r}
          </button>
        ))}
      </div>
      <p className="pv-caption">{aOn ? READING_A : READING_B}</p>
    </div>
  );
}

/* 3 — REALITY: Blueprint ideal spec vs calibrated field conditions path. */
function P3Compare() {
  const [pos, setPos] = useState(55);
  const pct = Math.min(100, Math.max(0, pos));
  function dragTo(clientX, el) {
    const r = el.getBoundingClientRect();
    const x = (clientX - r.left) / (r.width || 1);
    setPos(Math.round(Math.min(1, Math.max(0, x)) * 100));
  }
  return (
    <div className="pv">
      <div className="compare pv-compare" aria-label="Ideal specification versus real-world field path">
        {/* After layer: Ideal linear spec */}
        <svg viewBox="0 0 460 280" aria-hidden="true" focusable="false">
          <g stroke={STONE} strokeWidth="0.75" opacity="0.35">
            {[46, 92, 138, 184, 230, 276, 322, 368, 414].map((x) => (
              <line key={x} x1={x} y1="24" x2={x} y2="256" />
            ))}
            {[60, 105, 150, 195, 240].map((y) => (
              <line key={y} x1="24" y1={y} x2="436" y2={y} />
            ))}
          </g>
          <line x1="36" y1="150" x2="424" y2="150" stroke={PAPER} strokeWidth="2" strokeDasharray="6 5" opacity="0.85" />
          <circle cx="36" cy="150" r="4" fill={PAPER} />
          <circle cx="424" cy="150" r="4" fill={PAPER} />
          <text x="330" y="136" textAnchor="middle" fontSize="9.5" fill={PAPER} fontFamily={MONO} letterSpacing="1.4" opacity="0.8">
            ASSUMED LINEAR FLOW
          </text>
        </svg>

        {/* Before layer: Real-world path navigating field constraints */}
        <div className="compare-before" style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }} aria-hidden="true">
          <svg viewBox="0 0 460 280" focusable="false">
            <line x1="36" y1="150" x2="424" y2="150" stroke={STONE} strokeWidth="1" strokeDasharray="3 5" opacity="0.35" />
            <path
              d="M36 150 C 86 150, 102 96, 156 108 S 222 198, 286 174 S 352 108, 424 142"
              fill="none"
              stroke={BRASS}
              strokeWidth="2.4"
            />
            <circle cx="36" cy="150" r="4.5" fill={PAPER} />
            <circle cx="424" cy="142" r="4.5" fill={SAGE} />

            {/* Constraint callout 1: Low signal */}
            <line x1="148" y1="106" x2="148" y2="74" stroke={CLAY} strokeWidth="1" />
            <circle cx="148" cy="106" r="4" fill={GRAPHITE} stroke={CLAY} strokeWidth="2" />
            <text x="148" y="65" textAnchor="middle" fontSize="9" fill={PAPER} fontFamily={MONO} letterSpacing="1.2">
              LOW SIGNAL
            </text>

            {/* Constraint callout 2: Time pressure */}
            <line x1="258" y1="181" x2="258" y2="216" stroke={BRASS} strokeWidth="1" />
            <circle cx="258" cy="181" r="4" fill={GRAPHITE} stroke={BRASS} strokeWidth="2" />
            <text x="258" y="232" textAnchor="middle" fontSize="9" fill={PAPER} fontFamily={MONO} letterSpacing="1.2">
              TIME PRESSURE
            </text>

            {/* Constraint callout 3: Workaround */}
            <line x1="354" y1="126" x2="354" y2="88" stroke={SAGE} strokeWidth="1" />
            <circle cx="354" cy="126" r="4" fill={GRAPHITE} stroke={SAGE} strokeWidth="2" />
            <text x="354" y="79" textAnchor="middle" fontSize="9" fill={PAPER} fontFamily={MONO} letterSpacing="1.2">
              WORKAROUND
            </text>
          </svg>
        </div>

        <span className="compare-divider" style={{ left: `${pct}%` }} aria-hidden="true" />
        <span className="compare-tag compare-tag-before">Reality</span>
        <span className="compare-tag compare-tag-after">Ideal</span>
        <input
          className="compare-range"
          type="range"
          min="0"
          max="100"
          value={pct}
          aria-label="Reveal real-world path"
          onChange={(e) => setPos(Number(e.target.value))}
          onPointerDown={(e) => {
            const el = e.currentTarget.parentElement;
            if (!el) return;
            dragTo(e.clientX, el);
            const move = (ev) => dragTo(ev.clientX, el);
            const up = () => {
              window.removeEventListener('pointermove', move);
              window.removeEventListener('pointerup', up);
            };
            window.addEventListener('pointermove', move);
            window.addEventListener('pointerup', up);
          }}
        />
      </div>
      <p className="pv-caption">Drag across to compare the ideal spec against real-world conditions.</p>
    </div>
  );
}

/* 4 — ATTENTION: calibrated prioritisation bars with unclipped editorial labels. */
function P4Hierarchy() {
  const bars = [
    { x: 54, y: 184, h: 46, label: 'NOISE', hot: false },
    { x: 132, y: 152, h: 78, label: 'URGENT', hot: false },
    { x: 210, y: 74, h: 156, label: 'HIGH IMPACT', hot: true },
    { x: 288, y: 168, h: 62, label: 'EDGE', hot: false },
    { x: 366, y: 134, h: 96, label: 'LATER', hot: false },
  ];
  return (
    <div className="pv p4-wrap">
      <svg
        viewBox="0 0 460 280"
        role="img"
        aria-label="Five prioritisation columns highlighting highest user impact over noise and loud requests"
      >
        {/* Subtle horizontal reference ticks */}
        {[90, 140, 190].map((y) => (
          <line key={y} x1="28" y1={y} x2="432" y2={y} stroke={STONE} strokeWidth="0.75" strokeDasharray="3 5" opacity="0.28" />
        ))}

        {/* Focus crosshair above High Impact bar */}
        <line x1="230" y1="30" x2="230" y2="66" stroke={BRASS} strokeWidth="1" strokeDasharray="3 3" opacity="0.85" />
        <text x="230" y="24" textAnchor="middle" fontSize="9.5" fill={BRASS} fontFamily={MONO} letterSpacing="1.4">
          FOCUS · USER IMPACT
        </text>

        {bars.map((b, i) =>
          b.hot ? (
            <g key={b.label} className="p4-hot" tabIndex="0" aria-label="Highest impact priority">
              <rect
                className="p4-bar"
                style={{ transitionDelay: `${i * 0.07}s` }}
                x={b.x}
                y={b.y}
                width="40"
                height={b.h}
                rx="1.5"
                fill={BRASS}
              />
            </g>
          ) : (
            <rect
              key={b.label}
              className="p4-bar"
              style={{ transitionDelay: `${i * 0.07}s` }}
              x={b.x}
              y={b.y}
              width="40"
              height={b.h}
              rx="1.5"
              fill={PAPER}
              fillOpacity="0.04"
              stroke={STONE}
              strokeWidth="1.25"
            />
          ),
        )}

        {/* Baseline */}
        <line x1="28" y1="230" x2="432" y2="230" stroke={PAPER} strokeWidth="1.25" opacity="0.75" />

        {/* Clean, centered, unclipped labels */}
        {bars.map((b) => (
          <text
            key={b.label}
            x={b.x + 20}
            y="252"
            textAnchor="middle"
            fontSize="9"
            fill={b.hot ? PAPER : STONE}
            fontFamily={MONO}
            letterSpacing="1"
          >
            {b.label}
          </text>
        ))}
      </svg>
      <p className="pv-note">I want to understand the impact — not just answer the loudest request.</p>
    </div>
  );
}

/* 5 — PEOPLE: masked discipline network so lines terminate cleanly at node boundaries. */
function P5Constellation() {
  const [hot, setHot] = useState(3);
  const nodes = [
    { x: 74, y: 144, r: 12, label: 'USERS' },
    { x: 164, y: 74, r: 11, label: 'RESEARCH' },
    { x: 164, y: 210, r: 11, label: 'DESIGN' },
    { x: 256, y: 142, r: 16, label: 'PRODUCT' },
    { x: 368, y: 84, r: 12, label: 'ENGINEERING' },
    { x: 368, y: 204, r: 12, label: 'OPERATIONS' },
  ];
  const links = [
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 3],
    [2, 3],
    [3, 4],
    [3, 5],
    [4, 5],
    [1, 4],
  ];

  return (
    <div className="pv p5-stage">
      <svg
        viewBox="0 0 460 280"
        role="img"
        aria-label="Collaborative network connecting users, research, design, product, engineering, and operations"
      >
        {links.map(([a, b], i) => {
          const lit = hot === a || hot === b;
          return (
            <line
              key={i}
              className={`p5-link${lit ? ' lit' : ''}`}
              x1={nodes[a].x}
              y1={nodes[a].y}
              x2={nodes[b].x}
              y2={nodes[b].y}
            />
          );
        })}
        {nodes.map((n, i) => {
          const isHot = hot === i;
          return (
            <g
              key={n.label}
              className={`p5-node${isHot ? ' on' : ''}`}
              tabIndex="0"
              role="button"
              aria-pressed={isHot}
              aria-label={`Discipline: ${n.label}`}
              onMouseEnter={() => setHot(i)}
              onClick={() => setHot(i)}
              onFocus={() => setHot(i)}
            >
              <circle cx={n.x} cy={n.y} r={n.r + 10} fill="transparent" />
              {/* Opaque graphite fill masks link lines so strokes never cut through circles */}
              <circle
                className="p5-dot"
                cx={n.x}
                cy={n.y}
                r={n.r}
                fill={GRAPHITE}
                stroke={isHot ? BRASS : PAPER}
                strokeWidth={isHot ? 2.5 : 1.4}
              />
              <circle cx={n.x} cy={n.y} r={isHot ? 4 : 2.5} fill={isHot ? BRASS : STONE} />
              <text
                x={n.x}
                y={n.y + n.r + 18}
                textAnchor="middle"
                fontSize="8.8"
                fill={isHot ? PAPER : STONE}
                fontFamily={MONO}
                letterSpacing="1.1"
              >
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="pv-caption">
        Different strengths, different vantage points — aligned around one shared outcome.
      </p>
    </div>
  );
}

/* 6 — BEING WRONG: hypothesis iteration schematic with signal inflection and reframe vector. */
function P6Reroute() {
  return (
    <div className="pv">
      <svg
        viewBox="0 0 460 280"
        role="img"
        aria-label="Course-correction diagram showing an initial assumption meeting new evidence and reframing toward a stronger direction"
      >
        {/* Subtle horizontal axis */}
        <line x1="28" y1="184" x2="432" y2="184" stroke={STONE} strokeWidth="0.75" strokeDasharray="3 5" opacity="0.3" />

        {/* Initial assumption path */}
        <path
          className="p6-draw"
          d="M36 184 C 90 184, 128 164, 174 146"
          fill="none"
          stroke={PAPER}
          strokeWidth="1.8"
          pathLength="1"
        />
        {/* Faded rejected continuation */}
        <line x1="174" y1="146" x2="256" y2="116" stroke={STONE} strokeWidth="1.2" strokeDasharray="4 4" opacity="0.45" />
        <text x="264" y="114" fontSize="8.5" fill={STONE} fontFamily={MONO} letterSpacing="1" opacity="0.65">
          OLD PATH
        </text>

        {/* Reframe inflection arc */}
        <path
          d="M174 146 C 166 190, 198 206, 238 190"
          fill="none"
          stroke={CLAY}
          strokeWidth="1.6"
          strokeDasharray="4 3"
        />

        {/* Stronger reframed direction */}
        <g
          className="p6-focus"
          tabIndex="0"
          aria-label="Reframed direction: stronger path after integrating new evidence"
        >
          <path
            className="p6-sage"
            d="M238 190 C 292 168, 336 116, 404 76"
            fill="none"
            stroke={SAGE}
            strokeWidth="2.5"
            pathLength="1"
          />
          <polygon points="410,72 397,73 403,83" fill={SAGE} />
          <circle cx="404" cy="76" r="10" fill="none" stroke={BRASS} strokeWidth="1" opacity="0.7" />
        </g>

        {/* Inflection node (masked) */}
        <circle cx="174" cy="146" r="7" fill={GRAPHITE} stroke={CLAY} strokeWidth="2" />
        <circle cx="174" cy="146" r="2.5" fill={CLAY} />
        <circle cx="36" cy="184" r="3.5" fill={PAPER} />

        {/* Calibrated editorial labels */}
        <text x="36" y="206" fontSize="9" fill={STONE} fontFamily={MONO} letterSpacing="1.1">
          HYPOTHESIS
        </text>
        <text x="174" y="128" textAnchor="middle" fontSize="9" fill={CLAY} fontFamily={MONO} letterSpacing="1.1">
          NEW EVIDENCE
        </text>
        <text x="234" y="218" textAnchor="middle" fontSize="9" fill={BRASS} fontFamily={MONO} letterSpacing="1.1">
          REFRAME
        </text>
        <text x="396" y="54" textAnchor="end" fontSize="9.5" fill={PAPER} fontFamily={MONO} letterSpacing="1.2">
          STRONGER DIRECTION
        </text>
      </svg>
      <p className="pv-caption">Sometimes, being wrong is where a more meaningful direction begins.</p>
    </div>
  );
}

/* 7 — QUALITY: isometric architectural cutaway lifting the surface to reveal underlying structure. */
function P7Surface() {
  const [lifted, setLifted] = useState(false);
  return (
    <div className="pv">
      <div className={`p7-stage${lifted ? ' lifted' : ''}`}>
        <svg
          viewBox="0 0 460 280"
          role="img"
          aria-label="Isometric three-layer cutaway lifting the interface surface to expose system architecture and real-world reliability beneath"
        >
          {/* Vertical brass alignment guides */}
          <g stroke={BRASS} strokeWidth="1" strokeDasharray="3 4" opacity="0.55">
            <line x1="230" y1="54" x2="230" y2="236" />
            <line x1="126" y1="104" x2="126" y2="188" />
            <line x1="334" y1="104" x2="334" y2="188" />
          </g>

          {/* Bottom Layer: Reliability & Outcome */}
          <g>
            <polygon
              points="230,152 334,196 230,240 126,196"
              fill={SAGE}
              fillOpacity="0.14"
              stroke={SAGE}
              strokeWidth="1.4"
            />
            <text x="352" y="200" fontSize="8.8" fill={SAGE} fontFamily={MONO} letterSpacing="1">
              OUTCOME
            </text>
          </g>

          {/* Middle Layer: System Architecture */}
          <g>
            <polygon
              points="230,114 334,158 230,202 126,158"
              fill={BRASS}
              fillOpacity="0.16"
              stroke={BRASS}
              strokeWidth="1.5"
            />
            <line x1="184" y1="158" x2="276" y2="158" stroke={BRASS} strokeWidth="1" opacity="0.7" />
            <circle cx="230" cy="158" r="4" fill={BRASS} />
            <text x="352" y="162" fontSize="8.8" fill={BRASS} fontFamily={MONO} letterSpacing="1">
              STRUCTURE
            </text>
          </g>

          {/* Top Layer: Polished Interface Surface (lifts upward on hover/toggle) */}
          <g className="p7-surface">
            <polygon
              points="230,74 334,118 230,162 126,118"
              fill={GRAPHITE}
              fillOpacity="0.92"
              stroke={PAPER}
              strokeWidth="1.75"
            />
            <polygon
              points="230,86 306,118 230,150 154,118"
              fill={PAPER}
              fillOpacity="0.07"
              stroke={PAPER}
              strokeWidth="0.9"
              strokeOpacity="0.55"
            />
            <text x="352" y="122" fontSize="8.8" fill={PAPER} fontFamily={MONO} letterSpacing="1">
              SURFACE
            </text>
          </g>
        </svg>
      </div>
      <div className="pv-controls">
        <button
          type="button"
          className="pv-btn"
          aria-pressed={lifted}
          onClick={() => setLifted((v) => !v)}
        >
          {lifted ? 'Reset layers' : 'Lift the surface'}
        </button>
      </div>
      <p className="pv-caption">For me, quality goes beyond how something appears.</p>
    </div>
  );
}

export default function PrincipleVisual({ n }) {
  switch (Number(n)) {
    case 1:
      return <P1Strata />;
    case 2:
      return <P2Readings />;
    case 3:
      return <P3Compare />;
    case 4:
      return <P4Hierarchy />;
    case 5:
      return <P5Constellation />;
    case 6:
      return <P6Reroute />;
    case 7:
      return <P7Surface />;
    default:
      return null;
  }
}
