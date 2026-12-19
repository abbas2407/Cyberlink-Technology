/** Decorative SVG only. Indigo is the single accent; everything else is neutral. */

const TRACES = [
  'M-10 70 H90 L126 34 H250',
  'M-10 128 H46 L82 164 H150',
  'M610 96 H500 L462 58 H372 L344 30 H300',
  'M610 188 H540 L506 222 H452',
  'M610 300 H556 L524 268 H482',
  'M-10 236 H62 L98 272 H128',
]

const PADS: [number, number][] = [
  [250, 34],
  [150, 164],
  [300, 30],
  [452, 222],
  [482, 268],
  [128, 272],
]

export function CircuitTraces({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 480" preserveAspectRatio="xMidYMin slice" className={className} aria-hidden="true" fill="none">
      <g stroke="var(--brand)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.22">
        {TRACES.map((d) => (
          <path key={d} d={d} />
        ))}
        {PADS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="#fff" />
        ))}
      </g>
    </svg>
  )
}

export function ServerStack({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 220" className={className} aria-hidden="true">
      <ellipse cx="180" cy="204" rx="150" ry="10" fill="#0a0f1c" opacity="0.08" />
      {/* top and side faces */}
      <path d="M30 54 L76 24 H346 L300 54 Z" fill="#eeebff" stroke="#c9c7ee" strokeLinejoin="round" />
      <path d="M300 54 L346 24 V162 L300 196 Z" fill="#c9ccda" stroke="#aeb3c7" strokeLinejoin="round" />
      <path d="M96 33 H280 M82 43 H266" stroke="#c9c7ee" strokeWidth="3" strokeLinecap="round" />

      {[0, 1, 2].map((unit) => {
        const y = 54 + unit * 48
        return (
          <g key={unit}>
            <rect x="30" y={y} width="270" height="46" rx="5" fill="#f8f9ff" stroke="#aeb3c7" />
            {[0, 1, 2, 3, 4].map((bay) => (
              <g key={bay}>
                <rect x={42 + bay * 36} y={y + 9} width="31" height="28" rx="3" fill="#1b2240" />
                <rect x={47 + bay * 36} y={y + 14} width="21" height="4" rx="2" fill="#3b4570" />
                <rect x={47 + bay * 36} y={y + 29} width="8" height="3" rx="1.5" fill={(unit + bay) % 3 === 0 ? '#3830e7' : '#6c7599'} />
              </g>
            ))}
            {[0, 1, 2, 3].map((vent) => (
              <rect key={vent} x={232 + vent * 9} y={y + 11} width="4" height="24" rx="2" fill="#c3c7da" />
            ))}
            <circle cx="282" cy={y + 17} r="5" fill="#3830e7" />
            <circle cx="282" cy={y + 31} r="3" fill="#aeb3c7" />
          </g>
        )
      })}
    </svg>
  )
}

/** Software twin of ServerStack: same canvas, projection, shadow and colours. */
export function CodeMonitor({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 220" className={className} aria-hidden="true">
      <ellipse cx="180" cy="204" rx="124" ry="10" fill="#0a0f1c" opacity="0.08" />
      {/* stand */}
      <path d="M149 172 H191 L196 192 H144 Z" fill="#c9ccda" stroke="#aeb3c7" strokeLinejoin="round" />
      <path d="M112 192 L128 184 H244 L228 192 Z" fill="#eeebff" stroke="#c9c7ee" strokeLinejoin="round" />
      <path d="M228 192 L244 184 V193 L228 202 Z" fill="#c9ccda" stroke="#aeb3c7" strokeLinejoin="round" />
      <rect x="112" y="192" width="116" height="10" rx="2" fill="#f8f9ff" stroke="#aeb3c7" />
      {/* top and side faces */}
      <path d="M46 30 L70 14 H318 L294 30 Z" fill="#eeebff" stroke="#c9c7ee" strokeLinejoin="round" />
      <path d="M294 30 L318 14 V156 L294 174 Z" fill="#c9ccda" stroke="#aeb3c7" strokeLinejoin="round" />
      <path d="M96 19 H276 M84 25 H264" stroke="#c9c7ee" strokeWidth="2" strokeLinecap="round" />
      {/* monitor front */}
      <rect x="46" y="30" width="248" height="144" rx="6" fill="#f8f9ff" stroke="#aeb3c7" />
      <rect x="56" y="40" width="228" height="108" rx="4" fill="#1b2240" />
      {/* code mark */}
      <g fill="none" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
        <path d="M136 70 L112 94 L136 118 M204 70 L228 94 L204 118" stroke="#eeebff" />
        <path d="M182 64 L158 124" stroke="#7b75ff" />
      </g>
      {/* controls */}
      <rect x="154" y="158" width="32" height="6" rx="3" fill="#3b4570" />
      <circle cx="262" cy="161" r="5" fill="#3830e7" />
      <circle cx="277" cy="161" r="3" fill="#aeb3c7" />
    </svg>
  )
}
