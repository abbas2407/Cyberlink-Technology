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

const NODES: [number, number, number][] = [
  [46, 58, 11],
  [96, 164, 15],
  [128, 40, 8],
  [180, 110, 26],
  [248, 46, 14],
  [318, 82, 9],
  [278, 168, 12],
  [34, 132, 6],
  [326, 148, 6],
]

const LINKS: [number, number][] = [
  [0, 2],
  [0, 3],
  [0, 7],
  [1, 3],
  [1, 7],
  [2, 3],
  [3, 4],
  [3, 6],
  [4, 5],
  [4, 2],
  [6, 8],
  [5, 8],
]

export function NodeGraph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 220" className={className} aria-hidden="true" fill="none">
      <g stroke="var(--brand)" strokeWidth="1.5" opacity="0.38">
        {LINKS.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} />
        ))}
      </g>
      <circle cx="180" cy="110" r="44" stroke="var(--brand)" strokeWidth="1.5" strokeDasharray="3 7" opacity="0.5" />
      {NODES.map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill={i === 3 ? 'var(--brand)' : '#fff'} stroke="var(--brand)" strokeWidth="2" />
          {r >= 9 && <circle cx={x} cy={y} r={r * 0.34} fill={i === 3 ? '#fff' : 'var(--brand)'} />}
        </g>
      ))}
    </svg>
  )
}
