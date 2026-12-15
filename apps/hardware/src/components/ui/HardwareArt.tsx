import type { ArtKind } from '../../data/types'

const INDIGO = '#3830e7'
const INK = '#0a0f1c'
const METAL = 'url(#metal)'
const GOLD = '#d9b25f'

function Defs() {
  return (
    <defs>
      <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f4f5f9" />
        <stop offset="1" stopColor="#c9ccda" />
      </linearGradient>
      <linearGradient id="pcb" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3830e7" />
        <stop offset="1" stopColor="#1b1792" />
      </linearGradient>
      <linearGradient id="dark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a3150" />
        <stop offset="1" stopColor="#0a0f1c" />
      </linearGradient>
    </defs>
  )
}

function Shape({ kind }: { kind: ArtKind }) {
  switch (kind) {
    case 'ram':
      return (
        <g>
          <rect x="14" y="68" width="172" height="58" rx="5" fill="url(#pcb)" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={26 + i * 19} y="78" width="15" height="24" rx="2" fill={INK} />
          ))}
          <rect x="14" y="126" width="172" height="10" fill={GOLD} />
          {Array.from({ length: 22 }).map((_, i) => (
            <rect key={i} x={18 + i * 7.6} y="126" width="3.6" height="10" fill="#8f6e24" />
          ))}
          <rect x="84" y="126" width="5" height="10" fill="url(#pcb)" />
          <rect x="30" y="108" width="52" height="12" rx="2" fill="#fff" opacity=".9" />
          <rect x="34" y="112" width="30" height="3" rx="1" fill={INK} />
        </g>
      )
    case 'drive':
      return (
        <g>
          <rect x="34" y="40" width="132" height="120" rx="10" fill={METAL} stroke="#aeb3c7" />
          <rect x="44" y="50" width="112" height="100" rx="6" fill="url(#dark)" />
          <circle cx="100" cy="100" r="34" fill="#1b2240" stroke="#3b4570" />
          <circle cx="100" cy="100" r="8" fill="#aeb3c7" />
          <rect x="98" y="40" width="3" height="2" fill={INK} />
          <path d="M100 100 L132 78" stroke="#c9ccda" strokeWidth="4" strokeLinecap="round" />
          <rect x="56" y="136" width="40" height="8" rx="2" fill={INDIGO} />
          <rect x="34" y="150" width="132" height="10" fill={GOLD} opacity=".9" />
        </g>
      )
    case 'switch':
      return (
        <g>
          <rect x="10" y="64" width="180" height="72" rx="8" fill={METAL} stroke="#aeb3c7" />
          <rect x="14" y="68" width="40" height="64" rx="4" fill="url(#dark)" />
          <circle cx="26" cy="82" r="3" fill="#2ee59d" />
          <circle cx="38" cy="82" r="3" fill={INDIGO} />
          <rect x="20" y="100" width="28" height="4" rx="2" fill="#7c86ad" />
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i}>
              <rect x={62 + i * 10.5} y="76" width="8.5" height="9" rx="1" fill={INK} />
              <rect x={62 + i * 10.5} y="115" width="8.5" height="9" rx="1" fill={INK} />
              <rect x={64 + i * 10.5} y="88" width="4" height="2" fill={i % 3 ? '#2ee59d' : '#f5a623'} />
            </g>
          ))}
          <rect x="140" y="98" width="42" height="14" rx="2" fill={INK} />
        </g>
      )
    case 'raid':
      return (
        <g>
          <rect x="22" y="56" width="156" height="92" rx="6" fill="url(#pcb)" />
          <rect x="62" y="76" width="44" height="44" rx="4" fill={INK} />
          <rect x="70" y="84" width="28" height="28" rx="2" fill="#2a3150" />
          <rect x="122" y="70" width="42" height="26" rx="3" fill="#e9eaf2" />
          <rect x="126" y="76" width="34" height="3" fill={INK} />
          <rect x="30" y="68" width="18" height="10" rx="2" fill="#c9ccda" />
          <rect x="30" y="84" width="18" height="10" rx="2" fill="#c9ccda" />
          <rect x="22" y="148" width="156" height="12" fill={GOLD} />
          {Array.from({ length: 24 }).map((_, i) => (
            <rect key={i} x={26 + i * 6.4} y="148" width="3" height="12" fill="#8f6e24" />
          ))}
          <rect x="10" y="56" width="12" height="92" fill={METAL} />
        </g>
      )
    case 'psu':
      return (
        <g>
          <rect x="22" y="56" width="156" height="88" rx="8" fill={METAL} stroke="#aeb3c7" />
          <circle cx="76" cy="100" r="30" fill="url(#dark)" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <path key={a} d="M76 100 L76 72 A28 28 0 0 1 98 86 Z" fill="#3b4570" transform={`rotate(${a} 76 100)`} />
          ))}
          <circle cx="76" cy="100" r="6" fill="#aeb3c7" />
          <rect x="126" y="72" width="40" height="56" rx="4" fill="url(#dark)" />
          <rect x="132" y="82" width="28" height="10" rx="2" fill="#7c86ad" />
          <circle cx="146" cy="110" r="4" fill="#2ee59d" />
        </g>
      )
    case 'nic':
      return (
        <g>
          <rect x="28" y="60" width="150" height="86" rx="6" fill="url(#pcb)" />
          <rect x="10" y="56" width="20" height="94" rx="3" fill={METAL} />
          <rect x="12" y="66" width="16" height="30" rx="2" fill={INK} />
          <rect x="12" y="108" width="16" height="30" rx="2" fill={INK} />
          <rect x="68" y="84" width="40" height="40" rx="4" fill={INK} />
          <rect x="120" y="72" width="44" height="16" rx="2" fill="#e9eaf2" />
          <rect x="28" y="146" width="150" height="12" fill={GOLD} />
          {Array.from({ length: 23 }).map((_, i) => (
            <rect key={i} x={32 + i * 6.3} y="146" width="3" height="12" fill="#8f6e24" />
          ))}
        </g>
      )
    case 'optic':
      return (
        <g>
          <rect x="52" y="64" width="96" height="48" rx="6" fill={METAL} stroke="#aeb3c7" />
          <rect x="148" y="72" width="30" height="32" rx="3" fill="url(#dark)" />
          <circle cx="163" cy="88" r="9" fill="#1b2240" />
          <circle cx="163" cy="88" r="4" fill="#3830e7" />
          <rect x="62" y="74" width="46" height="12" rx="2" fill="#fff" />
          <rect x="66" y="78" width="28" height="3" fill={INK} />
          <rect x="22" y="76" width="30" height="24" rx="2" fill={GOLD} />
          <path d="M60 112 L60 128 L140 128 L140 112" fill="none" stroke="#aeb3c7" strokeWidth="3" />
        </g>
      )
    case 'laptop':
      return (
        <g>
          <rect x="44" y="50" width="112" height="74" rx="6" fill="url(#dark)" />
          <rect x="50" y="56" width="100" height="62" rx="2" fill="#dfe3ff" />
          <rect x="62" y="68" width="40" height="5" rx="2" fill={INDIGO} />
          <rect x="62" y="80" width="64" height="4" rx="2" fill="#aeb3c7" />
          <rect x="62" y="90" width="52" height="4" rx="2" fill="#aeb3c7" />
          <path d="M30 128 H170 L162 144 H38 Z" fill={METAL} stroke="#aeb3c7" />
          <rect x="88" y="132" width="24" height="5" rx="2" fill="#aeb3c7" />
        </g>
      )
    case 'cable':
      return (
        <g fill="none" strokeLinecap="round">
          <path d="M40 120 C 40 60, 110 60, 110 100 S 170 140, 160 80" stroke={INK} strokeWidth="8" />
          <path d="M40 120 C 40 60, 110 60, 110 100 S 170 140, 160 80" stroke={INDIGO} strokeWidth="3" />
          <rect x="22" y="118" width="32" height="22" rx="3" fill={METAL} stroke="#aeb3c7" />
          <rect x="146" y="56" width="32" height="22" rx="3" fill={METAL} stroke="#aeb3c7" />
        </g>
      )
    case 'cpu':
      return (
        <g>
          <rect x="46" y="46" width="108" height="108" rx="8" fill="url(#dark)" />
          <rect x="60" y="60" width="80" height="80" rx="4" fill={METAL} />
          <rect x="74" y="74" width="52" height="52" rx="3" fill="#dfe3ff" />
          {Array.from({ length: 9 }).map((_, i) => (
            <g key={i}>
              <rect x={56 + i * 11} y="40" width="4" height="8" fill={GOLD} />
              <rect x={56 + i * 11} y="152" width="4" height="8" fill={GOLD} />
              <rect x="40" y={56 + i * 11} width="8" height="4" fill={GOLD} />
              <rect x="152" y={56 + i * 11} width="8" height="4" fill={GOLD} />
            </g>
          ))}
        </g>
      )
    case 'fan':
      return (
        <g>
          <rect x="40" y="40" width="120" height="120" rx="10" fill="url(#dark)" />
          <circle cx="100" cy="100" r="46" fill="#1b2240" />
          {[0, 72, 144, 216, 288].map((a) => (
            <path key={a} d="M100 100 C 92 70, 120 56, 136 70 C 124 78, 114 88, 100 100Z" fill="#7c86ad" transform={`rotate(${a} 100 100)`} />
          ))}
          <circle cx="100" cy="100" r="9" fill={INDIGO} />
        </g>
      )
    case 'server':
    default:
      return (
        <g>
          <rect x="10" y="70" width="180" height="60" rx="6" fill={METAL} stroke="#aeb3c7" />
          {Array.from({ length: 6 }).map((_, i) => (
            <g key={i}>
              <rect x={16 + i * 26} y="78" width="22" height="44" rx="2" fill="url(#dark)" />
              <rect x={20 + i * 26} y="112" width="14" height="3" fill={INDIGO} />
            </g>
          ))}
          <circle cx="178" cy="86" r="3" fill="#2ee59d" />
          <rect x="168" y="100" width="16" height="3" rx="1" fill="#7c86ad" />
        </g>
      )
  }
}

export function HardwareArt({ kind, className }: { kind: ArtKind; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-hidden="true" focusable="false">
      <Defs />
      <ellipse cx="100" cy="170" rx="70" ry="9" fill="#0a0f1c" opacity=".1" />
      <Shape kind={kind} />
    </svg>
  )
}
