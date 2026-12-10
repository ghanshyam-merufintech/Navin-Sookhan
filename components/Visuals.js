/**
 * Abstract hero visuals, drawn as inline SVG.
 *
 * Why inline SVG rather than photography: no stock clichés (handshakes,
 * calculators), zero extra network requests, sharp at any density, and a few
 * hundred bytes each after gzip — which is what keeps the pages inside the
 * two-second budget on a mid-range phone. Each one is decorative and carries
 * aria-hidden; the meaning is always in the adjacent text.
 *
 * Shapes are abstract representations of the work (a ledger closing, cash
 * clearing week by week, a plan branching). No figure is a real client's.
 */

const GRID_ID = 'ns-grid';

function GridDefs() {
  return (
    <defs>
      <pattern id={GRID_ID} width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M24 0H0v24" fill="none" stroke="#E2E8EE" strokeWidth="1" />
      </pattern>
      <linearGradient id="ns-fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#D25A09" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#D25A09" stopOpacity="0" />
      </linearGradient>
    </defs>
  );
}

/** Home hero: a ledger panel, a closed month and a cash line, layered. */
export function HeroVisual({ className = '' }) {
  return (
    <svg viewBox="0 0 560 440" className={className} role="presentation" aria-hidden="true" focusable="false">
      <GridDefs />
      <rect width="560" height="440" rx="20" fill="#F7F9FB" />
      <rect width="560" height="440" rx="20" fill={`url(#${GRID_ID})`} opacity="0.7" />

      {/* Ledger panel */}
      <g>
        <rect x="36" y="44" width="300" height="212" rx="14" fill="#FFFFFF" stroke="#E2E8EE" />
        <rect x="56" y="66" width="104" height="10" rx="5" fill="#0B1218" />
        <rect x="56" y="98" width="260" height="8" rx="4" fill="#EEF2F6" />
        <rect x="56" y="98" width="168" height="8" rx="4" fill="#FFE4D1" />
        <rect x="56" y="124" width="260" height="8" rx="4" fill="#EEF2F6" />
        <rect x="56" y="124" width="214" height="8" rx="4" fill="#FFC9A5" />
        <rect x="56" y="150" width="260" height="8" rx="4" fill="#EEF2F6" />
        <rect x="56" y="150" width="122" height="8" rx="4" fill="#FFE4D1" />
        <rect x="56" y="176" width="260" height="8" rx="4" fill="#EEF2F6" />
        <rect x="56" y="176" width="190" height="8" rx="4" fill="#FF9040" />
        <rect x="56" y="210" width="128" height="26" rx="8" fill="#FFF4EC" stroke="#FFE4D1" />
        <path d="M68 223l6 6 12-13" fill="none" stroke="#2C3845" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="94" y="219" width="78" height="8" rx="4" fill="#2C3845" opacity="0.55" />
      </g>

      {/* Cash flow card */}
      <g>
        <rect x="248" y="178" width="276" height="196" rx="14" fill="#FFFFFF" stroke="#E2E8EE" />
        <rect x="270" y="200" width="88" height="9" rx="4.5" fill="#0B1218" />
        <path
          d="M270 330c22-8 34 6 56-14s34 10 56-26 36-4 58-38"
          fill="none"
          stroke="#F68712"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path d="M270 330c22-8 34 6 56-14s34 10 56-26 36-4 58-38v62H270z" fill="url(#ns-fade)" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={272 + i * 36} y={342 - (i % 3) * 8} width="18" height={(i % 3) * 8 + 10} rx="3" fill="#FFE4D1" />
        ))}
        <line x1="270" y1="356" x2="500" y2="356" stroke="#E2E8EE" strokeWidth="1.5" />
      </g>

      {/* Report badge */}
      <g>
        <rect x="372" y="56" width="152" height="94" rx="14" fill="#1F2932" />
        <rect x="392" y="78" width="60" height="8" rx="4" fill="#FFC9A5" />
        <rect x="392" y="98" width="100" height="14" rx="7" fill="#FFFFFF" />
        <rect x="392" y="122" width="74" height="8" rx="4" fill="#FF9040" />
      </g>
    </svg>
  );
}

/** Bookkeeping: transactions sorting into coded rows. */
export function LedgerMotif({ className = '' }) {
  return (
    <svg viewBox="0 0 480 320" className={className} role="presentation" aria-hidden="true" focusable="false">
      <GridDefs />
      <rect width="480" height="320" rx="18" fill="#F7F9FB" />
      <rect width="480" height="320" rx="18" fill={`url(#${GRID_ID})`} opacity="0.6" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="40" y={48 + i * 46} width="150" height="30" rx="8" fill="#FFFFFF" stroke="#E2E8EE" />
          <rect x="54" y={59 + i * 46} width={60 + (i % 3) * 22} height="8" rx="4" fill="#FFE4D1" />
          <path
            d={`M196 ${63 + i * 46}h58`}
            stroke="#FFC9A5"
            strokeWidth="2"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          <rect x="262" y={48 + i * 46} width="178" height="30" rx="8" fill="#FFFFFF" stroke="#FFE4D1" />
          <path
            d={`M278 ${63 + i * 46}l5 5 10-11`}
            fill="none"
            stroke="#F68712"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="304" y={59 + i * 46} width={74 + (i % 2) * 30} height="8" rx="4" fill="#2C3845" opacity="0.5" />
        </g>
      ))}
    </svg>
  );
}

/** Accounting and reporting: a closed month and a KPI strip. */
export function ReportMotif({ className = '' }) {
  return (
    <svg viewBox="0 0 480 320" className={className} role="presentation" aria-hidden="true" focusable="false">
      <GridDefs />
      <rect width="480" height="320" rx="18" fill="#F7F9FB" />
      <rect width="480" height="320" rx="18" fill={`url(#${GRID_ID})`} opacity="0.6" />
      <rect x="40" y="40" width="400" height="76" rx="12" fill="#1F2932" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={60 + i * 98} y="58" width="40" height="7" rx="3.5" fill="#FFC9A5" />
          <rect x={60 + i * 98} y="74" width={56 - (i % 2) * 14} height="14" rx="7" fill="#FFFFFF" />
          <rect x={60 + i * 98} y="96" width="30" height="6" rx="3" fill="#FF9040" />
        </g>
      ))}
      <rect x="40" y="136" width="192" height="144" rx="12" fill="#FFFFFF" stroke="#E2E8EE" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="58" y={158 + i * 24} width="86" height="8" rx="4" fill="#EEF2F6" />
          <rect x="152" y={158 + i * 24} width={62 - i * 8} height="8" rx="4" fill={i % 2 ? '#FFE4D1' : '#FFC9A5'} />
        </g>
      ))}
      <rect x="248" y="136" width="192" height="144" rx="12" fill="#FFFFFF" stroke="#E2E8EE" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={266 + i * 28}
          y={252 - ((i * 17) % 76) - 10}
          width="16"
          height={((i * 17) % 76) + 10}
          rx="3"
          fill={i === 3 ? '#F68712' : '#FFE4D1'}
        />
      ))}
      <line x1="266" y1="252" x2="422" y2="252" stroke="#E2E8EE" strokeWidth="1.5" />
    </svg>
  );
}

/** Advisory: 13 weekly bars with a forecast line running past them. */
export function ForecastMotif({ className = '' }) {
  const bars = [34, 52, 28, 61, 44, 70, 38, 56, 48, 66, 30, 58, 42];
  return (
    <svg viewBox="0 0 480 320" className={className} role="presentation" aria-hidden="true" focusable="false">
      <GridDefs />
      <rect width="480" height="320" rx="18" fill="#F7F9FB" />
      <rect width="480" height="320" rx="18" fill={`url(#${GRID_ID})`} opacity="0.6" />
      <rect x="36" y="36" width="408" height="248" rx="14" fill="#FFFFFF" stroke="#E2E8EE" />
      <rect x="58" y="58" width="96" height="9" rx="4.5" fill="#0B1218" />
      <line x1="58" y1="248" x2="422" y2="248" stroke="#E2E8EE" strokeWidth="1.5" />
      <line x1="58" y1="178" x2="422" y2="178" stroke="#EEF2F6" strokeWidth="1.5" strokeDasharray="5 5" />
      {bars.map((h, i) => (
        <rect key={i} x={62 + i * 28} y={248 - h} width="18" height={h} rx="3" fill={i > 8 ? '#FFE4D1' : '#FF9040'} />
      ))}
      <path
        d="M71 206c28-14 56 10 84-12s56 18 84-8 56 6 84-18"
        fill="none"
        stroke="#F68712"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="323" cy="156" r="6" fill="#FFFFFF" stroke="#F68712" strokeWidth="3" />
    </svg>
  );
}

/** Investment and wealth planning: reserve separated from surplus, goals by horizon. */
export function PlanMotif({ className = '' }) {
  return (
    <svg viewBox="0 0 480 320" className={className} role="presentation" aria-hidden="true" focusable="false">
      <GridDefs />
      <rect width="480" height="320" rx="18" fill="#F7F9FB" />
      <rect width="480" height="320" rx="18" fill={`url(#${GRID_ID})`} opacity="0.6" />
      <rect x="40" y="48" width="400" height="34" rx="10" fill="#FFFFFF" stroke="#E2E8EE" />
      <rect x="42" y="50" width="150" height="30" rx="8" fill="#0B1218" />
      <rect x="194" y="50" width="96" height="30" rx="8" fill="#FF9040" />
      <rect x="292" y="50" width="146" height="30" rx="8" fill="#FFE4D1" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="40" y={116 + i * 64} width="400" height="48" rx="12" fill="#FFFFFF" stroke="#E2E8EE" />
          <circle cx="68" cy={140 + i * 64} r="11" fill="#FFF4EC" stroke="#FFE4D1" />
          <path
            d={`M63 ${140 + i * 64}l4 4 8-9`}
            fill="none"
            stroke="#2C3845"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="90" y={130 + i * 64} width={120 - i * 22} height="8" rx="4" fill="#2C3845" opacity="0.6" />
          <rect x="90" y={146 + i * 64} width={68 + i * 14} height="7" rx="3.5" fill="#EEF2F6" />
          <rect x={322 + i * 22} y={130 + i * 64} width={96 - i * 22} height="22" rx="7" fill="#FFF4EC" />
        </g>
      ))}
    </svg>
  );
}

/** Software: connected feeds flowing into one ledger, reports coming out. */
export function SoftwareMotif({ className = '' }) {
  return (
    <svg viewBox="0 0 560 400" className={className} role="presentation" aria-hidden="true" focusable="false">
      <GridDefs />
      <rect width="560" height="400" rx="20" fill="#F7F9FB" />
      <rect width="560" height="400" rx="20" fill={`url(#${GRID_ID})`} opacity="0.6" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="36" y={52 + i * 76} width="124" height="52" rx="12" fill="#FFFFFF" stroke="#E2E8EE" />
          <rect x="54" y={68 + i * 76} width="58" height="8" rx="4" fill="#0B1218" opacity="0.7" />
          <rect x="54" y={84 + i * 76} width={82 - i * 10} height="7" rx="3.5" fill="#FFE4D1" />
          <path
            d={`M164 ${78 + i * 76}C206 ${78 + i * 76} 206 200 232 200`}
            fill="none"
            stroke="#FFC9A5"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
        </g>
      ))}
      <rect x="232" y="128" width="148" height="144" rx="16" fill="#1F2932" />
      <rect x="256" y="152" width="64" height="9" rx="4.5" fill="#FFC9A5" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="256" y={176 + i * 22} width={100 - i * 16} height="10" rx="5" fill="#FFFFFF" opacity={0.9 - i * 0.18} />
      ))}
      <rect x="256" y="268" width="44" height="0" rx="0" fill="none" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <path d={`M384 200C410 200 410 ${94 + i * 104} 436 ${94 + i * 104}`} fill="none" stroke="#FFC9A5" strokeWidth="2" />
          <rect x="436" y={68 + i * 104} width="92" height="52" rx="12" fill="#FFFFFF" stroke="#FFE4D1" />
          <rect x="452" y={84 + i * 104} width="46" height="8" rx="4" fill="#2C3845" opacity="0.6" />
          <rect x="452" y={100 + i * 104} width="60" height="7" rx="3.5" fill="#EEF2F6" />
        </g>
      ))}
    </svg>
  );
}

export const serviceMotifs = {
  bookkeeping: LedgerMotif,
  'accounting-and-management-reports': ReportMotif,
  'financial-advisory': ForecastMotif,
  'investment-and-wealth-planning': PlanMotif,
};
