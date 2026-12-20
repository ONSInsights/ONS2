const GRAPHITE = '#191a19';
const PAPER = '#f1ede4';
const PAPER_DEEP = '#e8e2d4';
const BRASS = '#a58f70';
const STONE = '#77766f';
const CLAY = '#B07A4F';
const SAGE = '#5F7F7A';
const MONO = '"IBM Plex Mono", monospace';

function Frame({ children }) {
  return (
    <svg viewBox="0 0 320 240" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

// Chapter 01 — The Curious One: Swiss architectural inquiry plate (optical rings, folio grid, brass datum).
export function IlloCurious() {
  return (
    <Frame>
      {/* Matted drafting plate */}
      <rect x="16" y="16" width="288" height="208" fill={PAPER_DEEP} fillOpacity="0.55" stroke={GRAPHITE} strokeOpacity="0.18" strokeWidth="1" />
      {/* Fine architectural crosshair & calibration grid */}
      <line x1="16" y1="118" x2="304" y2="118" stroke={GRAPHITE} strokeOpacity="0.12" strokeWidth="1" />
      <line x1="138" y1="16" x2="138" y2="224" stroke={GRAPHITE} strokeOpacity="0.12" strokeWidth="1" />

      {/* Concentric inquiry lens on left */}
      <circle cx="138" cy="118" r="64" fill="none" stroke={GRAPHITE} strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="138" cy="118" r="44" fill={PAPER} fillOpacity="0.7" stroke={GRAPHITE} strokeWidth="1.25" />
      <circle cx="138" cy="118" r="24" fill={BRASS} fillOpacity="0.14" stroke={BRASS} strokeWidth="1.4" />
      <circle cx="138" cy="118" r="4" fill={BRASS} />

      {/* Diagonal probe ray to specimen folio */}
      <line x1="138" y1="118" x2="218" y2="74" stroke={BRASS} strokeWidth="1.35" />
      <circle cx="218" cy="74" r="3.5" fill={PAPER} stroke={BRASS} strokeWidth="1.4" />

      {/* Archival folio bars on right */}
      <g>
        <rect x="218" y="56" width="66" height="36" fill={PAPER} stroke={GRAPHITE} strokeWidth="1.2" />
        <line x1="228" y1="68" x2="272" y2="68" stroke={GRAPHITE} strokeWidth="1.2" />
        <line x1="228" y1="76" x2="262" y2="76" stroke={STONE} strokeWidth="1" />
        <line x1="228" y1="84" x2="254" y2="84" stroke={STONE} strokeWidth="1" />
      </g>
      <g>
        <rect x="218" y="106" width="66" height="36" fill={PAPER} stroke={BRASS} strokeWidth="1.2" />
        <line x1="228" y1="118" x2="270" y2="118" stroke={BRASS} strokeWidth="1.2" />
        <line x1="228" y1="126" x2="258" y2="126" stroke={STONE} strokeWidth="1" />
        <line x1="228" y1="134" x2="248" y2="134" stroke={STONE} strokeWidth="1" />
      </g>
      <g>
        <rect x="218" y="156" width="66" height="36" fill={SAGE} fillOpacity="0.12" stroke={SAGE} strokeWidth="1.2" />
        <line x1="228" y1="168" x2="268" y2="168" stroke={SAGE} strokeWidth="1.2" />
        <line x1="228" y1="176" x2="256" y2="176" stroke={STONE} strokeWidth="1" />
      </g>

      {/* Plate caption */}
      <text x="30" y="38" fontSize="8.5" fill={STONE} fontFamily={MONO} letterSpacing="1.4">
        PLATE 01 · OBSERVE &amp; QUESTION
      </text>
      <text x="30" y="210" fontSize="8" fill={BRASS} fontFamily={MONO} letterSpacing="1.3">
        HOW THINGS WORK
      </text>
    </Frame>
  );
}

// Chapter 02 — The Maker: Precision pattern-drafting & craft plate (fabric layers, brass stitch datum, caliper).
export function IlloMaker() {
  return (
    <Frame>
      <rect x="16" y="16" width="288" height="208" fill={PAPER_DEEP} fillOpacity="0.55" stroke={GRAPHITE} strokeOpacity="0.18" strokeWidth="1" />

      {/* Drafting ruler ticks along bottom */}
      <line x1="34" y1="188" x2="286" y2="188" stroke={GRAPHITE} strokeOpacity="0.3" strokeWidth="1" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const x = 34 + i * 31.5;
        return (
          <line
            key={i}
            x1={x}
            y1={i % 2 === 0 ? 182 : 185}
            x2={x}
            y2="192"
            stroke={GRAPHITE}
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        );
      })}

      {/* Layered pattern sheets */}
      <polygon
        points="54,158 176,158 198,86 76,86"
        fill={SAGE}
        fillOpacity="0.14"
        stroke={SAGE}
        strokeWidth="1.25"
      />
      <polygon
        points="82,142 224,142 246,70 104,70"
        fill={PAPER}
        fillOpacity="0.9"
        stroke={GRAPHITE}
        strokeWidth="1.35"
      />

      {/* Precision brass stitch line + calibration needle */}
      <line x1="98" y1="106" x2="232" y2="106" stroke={BRASS} strokeWidth="1.75" strokeDasharray="6 4" />
      <line x1="165" y1="46" x2="165" y2="162" stroke={GRAPHITE} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.45" />
      <circle cx="165" cy="106" r="14" fill="none" stroke={BRASS} strokeWidth="1.25" />
      <circle cx="165" cy="106" r="3.5" fill={BRASS} />

      {/* Corner pattern registration marks */}
      <path d="M114 82 L124 82 M114 82 L114 92" fill="none" stroke={CLAY} strokeWidth="1.3" />
      <path d="M214 130 L204 130 M214 130 L214 120" fill="none" stroke={CLAY} strokeWidth="1.3" />

      <text x="30" y="38" fontSize="8.5" fill={STONE} fontFamily={MONO} letterSpacing="1.4">
        PLATE 02 · PATTERN &amp; CRAFT
      </text>
      <text x="30" y="210" fontSize="8" fill={BRASS} fontFamily={MONO} letterSpacing="1.3">
        MEASURE · CUT · ITERATE
      </text>
    </Frame>
  );
}

// Per-essay Swiss architectural geometric emblem, keyed by slug.
// Uniform 64x64 hairline frame language; linework follows currentColor with brass/sage/clay focal accents.
function MotifBox({ children }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect x="4" y="4" width="56" height="56" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
      {children}
    </svg>
  );
}

export function JournalMotif({ slug }) {
  const S = 'currentColor';
  switch (slug) {
    case 'prd-is-dead':
      // Structured document grid with brass revision axis
      return (
        <MotifBox>
          <rect x="17" y="13" width="30" height="38" fill="none" stroke={S} strokeWidth="1.3" />
          <line x1="23" y1="22" x2="41" y2="22" stroke={S} strokeWidth="1.2" />
          <line x1="23" y1="28" x2="38" y2="28" stroke={S} strokeOpacity="0.55" strokeWidth="1.1" />
          <line x1="23" y1="38" x2="41" y2="38" stroke={S} strokeOpacity="0.4" strokeWidth="1.1" />
          <line x1="15" y1="35" x2="49" y2="25" stroke={BRASS} strokeWidth="1.6" />
          <circle cx="47" cy="49" r="3" fill={BRASS} />
        </MotifBox>
      );
    case 'last-mile':
      // Broken delivery span bridged by a brass trust keystone
      return (
        <MotifBox>
          <line x1="12" y1="42" x2="26" y2="42" stroke={S} strokeWidth="1.4" />
          <line x1="38" y1="22" x2="52" y2="22" stroke={S} strokeWidth="1.4" />
          <line x1="26" y1="42" x2="38" y2="22" stroke={BRASS} strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="12" cy="42" r="2.5" fill={S} />
          <circle cx="32" cy="32" r="4" fill={GRAPHITE} stroke={BRASS} strokeWidth="1.5" />
          <circle cx="52" cy="22" r="2.5" fill={SAGE} />
        </MotifBox>
      );
    case 'no-such-thing-as-a-mistake':
      // Non-negotiable upper datum with intentional lower extension layer
      return (
        <MotifBox>
          <rect x="16" y="15" width="32" height="20" fill="none" stroke={S} strokeWidth="1.3" />
          <line x1="16" y1="35" x2="48" y2="35" stroke={BRASS} strokeWidth="1.6" />
          <rect x="16" y="38" width="32" height="11" fill={BRASS} fillOpacity="0.16" stroke={BRASS} strokeWidth="1.2" strokeDasharray="3 2" />
        </MotifBox>
      );
    case 'the-trust-i-never-had-to-earn-twice':
      // Dual balanced orbits inside a calibrated ring
      return (
        <MotifBox>
          <circle cx="32" cy="32" r="20" fill="none" stroke={BRASS} strokeOpacity="0.55" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="26" cy="32" r="11" fill="none" stroke={S} strokeWidth="1.35" />
          <circle cx="38" cy="32" r="11" fill="none" stroke={S} strokeWidth="1.35" />
          <circle cx="32" cy="32" r="2.2" fill={BRASS} />
        </MotifBox>
      );
    case 'stable-not-solved':
      // Calm surface rule over underlying oscillation wave
      return (
        <MotifBox>
          <line x1="12" y1="22" x2="52" y2="22" stroke={S} strokeWidth="1.4" />
          <path d="M12 41 Q 18 31, 24 41 T 36 41 T 48 41" fill="none" stroke={SAGE} strokeWidth="1.5" />
          <circle cx="48" cy="22" r="2.5" fill={CLAY} />
        </MotifBox>
      );
    case 'a-page-before-the-writing':
      // Dual-column folio spread: blank vs. lined page
      return (
        <MotifBox>
          <rect x="13" y="14" width="17" height="36" fill={S} fillOpacity="0.06" stroke={S} strokeWidth="1.25" />
          <rect x="34" y="14" width="17" height="36" fill="none" stroke={BRASS} strokeWidth="1.25" />
          <line x1="38" y1="23" x2="47" y2="23" stroke={BRASS} strokeWidth="1.1" />
          <line x1="38" y1="29" x2="47" y2="29" stroke={BRASS} strokeOpacity="0.65" strokeWidth="1.1" />
          <line x1="38" y1="35" x2="44" y2="35" stroke={BRASS} strokeOpacity="0.45" strokeWidth="1.1" />
        </MotifBox>
      );
    case 'honest-and-unfinished':
      // Open precision arc stopping at a live brass terminal point
      return (
        <MotifBox>
          <path d="M32 14 A18 18 0 1 1 16.5 41" fill="none" stroke={S} strokeWidth="1.5" />
          <circle cx="16.5" cy="41" r="3" fill={BRASS} />
          <line x1="32" y1="14" x2="32" y2="21" stroke={BRASS} strokeWidth="1.2" />
        </MotifBox>
      );
    case 'somewhere-along-the-way':
      // Optical focal ring intersecting parallel horizon lines
      return (
        <MotifBox>
          <line x1="12" y1="24" x2="52" y2="24" stroke={S} strokeOpacity="0.35" strokeWidth="1" />
          <line x1="12" y1="32" x2="52" y2="32" stroke={S} strokeOpacity="0.55" strokeWidth="1" />
          <line x1="12" y1="40" x2="52" y2="40" stroke={S} strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="28" cy="32" r="12" fill={GRAPHITE} fillOpacity="0.6" stroke={BRASS} strokeWidth="1.4" />
          <circle cx="28" cy="32" r="2.2" fill={BRASS} />
        </MotifBox>
      );
    case 'the-quiet-workaround':
      // Broken straight ideal path bypassed by a deliberate sage detour curve
      return (
        <MotifBox>
          <line x1="12" y1="32" x2="52" y2="32" stroke={S} strokeOpacity="0.3" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="30" y1="26" x2="34" y2="38" stroke={CLAY} strokeWidth="1.4" />
          <path d="M12 32 C 20 32, 22 47, 32 47 S 44 32, 52 32" fill="none" stroke={SAGE} strokeWidth="1.75" />
          <circle cx="12" cy="32" r="2.4" fill={S} />
          <circle cx="52" cy="32" r="2.4" fill={SAGE} />
        </MotifBox>
      );
    default:
      return (
        <MotifBox>
          <circle cx="32" cy="32" r="14" fill="none" stroke={S} strokeWidth="1.35" />
        </MotifBox>
      );
  }
}
