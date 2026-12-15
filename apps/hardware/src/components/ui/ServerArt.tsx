/** Illustrated fallbacks used until real photography is dropped into public/images. */

export function HeroServerArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 600" className={className} role="img" aria-label="Open rack server on a bench" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="hs-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7f8ff" />
          <stop offset="1" stopColor="#dfe2f7" />
        </linearGradient>
        <linearGradient id="hs-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2f3f9" />
          <stop offset="1" stopColor="#c3c7da" />
        </linearGradient>
        <linearGradient id="hs-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b6bad0" />
          <stop offset="1" stopColor="#8f94b0" />
        </linearGradient>
        <linearGradient id="hs-int" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2240" />
          <stop offset="1" stopColor="#0a0f1c" />
        </linearGradient>
        <radialGradient id="hs-glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#3830e7" stopOpacity=".28" />
          <stop offset="1" stopColor="#3830e7" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#hs-bg)" />
      <ellipse cx="400" cy="300" rx="380" ry="230" fill="url(#hs-glow)" />
      <path d="M0 470 L800 430 L800 600 L0 600Z" fill="#fff" opacity=".55" />
      <ellipse cx="410" cy="500" rx="330" ry="34" fill="#0a0f1c" opacity=".14" />

      <g transform="translate(40,60)">
        {/* right side */}
        <path d="M560 300 L700 200 L700 330 L560 430Z" fill="url(#hs-side)" />
        {/* front */}
        <rect x="80" y="300" width="480" height="130" rx="6" fill="url(#hs-front)" stroke="#aeb3c7" />
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={i}>
            <rect x={96 + i * 54} y="316" width="46" height="98" rx="3" fill="#1b2240" />
            <rect x={102 + i * 54} y="326" width="34" height="6" rx="2" fill="#3b4570" />
            <rect x={102 + i * 54} y="400" width="12" height="4" rx="1" fill={i === 2 || i === 5 ? '#2ee59d' : '#3830e7'} />
            <rect x={118 + i * 54} y="400" width="10" height="4" rx="1" fill="#6c7599" />
          </g>
        ))}
        {/* open top */}
        <path d="M80 300 L560 300 L700 200 L220 200Z" fill="#9fa4bf" />
        <g transform="matrix(1 0 -1 0.714 220 200)">
          <rect x="6" y="6" width="468" height="128" rx="6" fill="url(#hs-int)" />
          {/* DIMMs */}
          {Array.from({ length: 8 }).map((_, i) => (
            <g key={i}>
              <rect x={286 + i * 20} y="14" width="12" height="52" rx="2" fill="#3830e7" />
              <rect x={288 + i * 20} y="20" width="8" height="14" fill="#0a0f1c" />
            </g>
          ))}
          {/* CPU + heatsink */}
          <rect x="190" y="18" width="70" height="60" rx="4" fill="#c9ccda" />
          {Array.from({ length: 7 }).map((_, i) => (
            <rect key={i} x={196 + i * 9} y="22" width="4" height="52" fill="#8f94b0" />
          ))}
          {/* drives */}
          <rect x="16" y="14" width="150" height="56" rx="4" fill="#232d52" />
          {Array.from({ length: 6 }).map((_, i) => (
            <rect key={i} x={22 + i * 24} y="20" width="19" height="44" rx="2" fill="#3b4570" />
          ))}
          {/* fans */}
          {Array.from({ length: 4 }).map((_, i) => (
            <g key={i}>
              <circle cx={214 + i * 52} cy="100" r="19" fill="#161d38" stroke="#3b4570" strokeWidth="2" />
              <circle cx={214 + i * 52} cy="100" r="5" fill="#7c86ad" />
              <path d={`M${214 + i * 52} 100 L${214 + i * 52} 84 M${214 + i * 52} 100 L${214 + i * 52 + 14} 108 M${214 + i * 52} 100 L${214 + i * 52 - 14} 108`} stroke="#7c86ad" strokeWidth="3" />
            </g>
          ))}
          {/* RAID + NIC */}
          <rect x="30" y="86" width="120" height="30" rx="4" fill="#3830e7" />
          <rect x="52" y="92" width="26" height="18" rx="2" fill="#0a0f1c" />
          {/* PSU */}
          <rect x="400" y="76" width="68" height="52" rx="4" fill="#2a3150" />
          <circle cx="426" cy="102" r="16" fill="#161d38" />
          <circle cx="426" cy="102" r="4" fill="#7c86ad" />
        </g>
      </g>
    </svg>
  )
}

/** Top-down open server used as the stage for the "Inside a server" section. 1000 x 600. */
export function ServerTopArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 600" className={className} role="img" aria-label="Top-down view of an open server" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="st-chassis" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a2342" />
          <stop offset="1" stopColor="#0f1630" />
        </linearGradient>
      </defs>
      <rect x="20" y="40" width="960" height="520" rx="26" fill="url(#st-chassis)" stroke="#2f3b66" strokeWidth="3" />
      <rect x="42" y="62" width="916" height="476" rx="16" fill="#0b1124" />

      {/* drive cage */}
      <rect x="60" y="100" width="300" height="220" rx="12" fill="#151d3b" stroke="#2f3b66" strokeWidth="2" />
      {[0, 1].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <g key={`${r}${c}`}>
            <rect x={72 + c * 72} y={112 + r * 100} width="64" height="90" rx="6" fill="#232d52" stroke="#3b4570" />
            <rect x={80 + c * 72} y={120 + r * 100} width="48" height="8" rx="3" fill="#3b4570" />
            <circle cx={84 + c * 72} cy={188 + r * 100} r="3.5" fill={(r + c) % 3 === 0 ? '#2ee59d' : '#3830e7'} />
          </g>
        ))
      )}

      {/* CPU */}
      <rect x="398" y="128" width="112" height="112" rx="8" fill="#232d52" stroke="#3b4570" strokeWidth="2" />
      {Array.from({ length: 10 }).map((_, i) => (
        <rect key={i} x={408 + i * 10} y="138" width="5" height="92" rx="2" fill="#7c86ad" opacity=".7" />
      ))}

      {/* memory */}
      <rect x="548" y="112" width="244" height="160" rx="8" fill="#101835" stroke="#2f3b66" />
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i}>
          <rect x={558 + i * 28} y="122" width="18" height="140" rx="3" fill="#3830e7" />
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x={561 + i * 28} y={132 + k * 28} width="12" height="18" rx="2" fill="#0a0f1c" />
          ))}
        </g>
      ))}

      {/* fans */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle cx={430 + i * 85} cy="330" r="32" fill="#10172f" stroke="#3b4570" strokeWidth="3" />
          <circle cx={430 + i * 85} cy="330" r="7" fill="#7c86ad" />
          {[0, 72, 144, 216, 288].map((a) => (
            <path key={a} d={`M${430 + i * 85} 330 C ${430 + i * 85 - 6} 312, ${430 + i * 85 + 14} 304, ${430 + i * 85 + 22} 312`} stroke="#5b6694" strokeWidth="4" fill="none" strokeLinecap="round" transform={`rotate(${a} ${430 + i * 85} 330)`} />
          ))}
        </g>
      ))}

      {/* RAID controller */}
      <rect x="300" y="390" width="220" height="80" rx="8" fill="#3830e7" />
      <rect x="326" y="404" width="52" height="52" rx="4" fill="#0a0f1c" />
      <rect x="400" y="404" width="96" height="22" rx="3" fill="#e9eaf2" />
      <rect x="400" y="436" width="40" height="20" rx="3" fill="#c9ccda" />
      <rect x="300" y="470" width="220" height="10" fill="#d9b25f" />

      {/* network card */}
      <rect x="560" y="410" width="160" height="110" rx="8" fill="#5a52f5" />
      <rect x="570" y="420" width="64" height="26" rx="3" fill="#0a0f1c" />
      <rect x="570" y="454" width="64" height="26" rx="3" fill="#0a0f1c" />
      <rect x="650" y="430" width="50" height="50" rx="4" fill="#161d38" />

      {/* PSU */}
      <rect x="790" y="330" width="150" height="200" rx="12" fill="#1d2646" stroke="#3b4570" strokeWidth="2" />
      <circle cx="865" cy="400" r="42" fill="#10172f" stroke="#3b4570" strokeWidth="3" />
      <circle cx="865" cy="400" r="9" fill="#7c86ad" />
      <rect x="812" y="466" width="106" height="42" rx="5" fill="#2a3560" />
      <rect x="822" y="478" width="44" height="6" rx="2" fill="#7c86ad" />

      {/* cables */}
      <path d="M790 480 C 740 520, 560 540, 300 520" fill="none" stroke="#2f3b66" strokeWidth="6" strokeLinecap="round" />
      <path d="M360 210 C 380 210, 380 190, 398 190" fill="none" stroke="#2f3b66" strokeWidth="4" strokeLinecap="round" />

      {/* expansion slots */}
      {[0, 1, 2].map((i) => (
        <rect key={i} x="76" y={360 + i * 52} width="190" height="30" rx="4" fill="#111a36" stroke="#26325a" />
      ))}
    </svg>
  )
}
