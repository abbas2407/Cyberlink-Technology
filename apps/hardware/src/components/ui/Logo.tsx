import { useState } from 'react'
import { asset } from '../../lib/asset'
import { GATEWAY_URL } from '../../lib/links'

interface LogoProps {
  /** White version for dark surfaces. */
  light?: boolean
  height?: number
  link?: boolean
  className?: string
}

/** Renders the real transparent /logo.png. Falls back to an inline SVG wordmark if it is missing. */
export function Logo({ light = false, height = 36, link = true, className }: LogoProps) {
  const [failed, setFailed] = useState(false)
  const filter = light ? 'brightness(0) invert(1)' : undefined

  const mark = failed ? (
    <svg
      role="img"
      aria-label="Cyberlink"
      viewBox="0 0 260 60"
      height={height}
      style={{ filter, display: 'block' }}
    >
      <text x="0" y="44" fontFamily="Plus Jakarta Sans Variable, sans-serif" fontWeight="800" fontSize="46" fill="#0A0F1C" letterSpacing="-2">
        cyberlink
      </text>
      <path d="M170 6 C 210 -2 250 8 256 24" fill="none" stroke="#e11d2e" strokeWidth="3" strokeLinecap="round" />
    </svg>
  ) : (
    <img
      src={asset("/logo.png")}
      alt="Cyberlink Technology"
      height={height}
      width={Math.round(height * 4.37)}
      decoding="async"
      onError={() => setFailed(true)}
      style={{ height, width: 'auto', filter, display: 'block' }}
      draggable={false}
    />
  )

  if (!link) return <span className={className}>{mark}</span>
  return (
    <a href={GATEWAY_URL} aria-label="Cyberlink Technology, choose a division" className={className} style={{ display: 'inline-block' }}>
      {mark}
    </a>
  )
}
