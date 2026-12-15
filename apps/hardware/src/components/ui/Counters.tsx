import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useEnv'

interface CountUpProps {
  to: number
  decimals?: number
  duration?: number
  suffix?: string
  className?: string
}

/** Counts up when in view. Ease-out with a tiny overshoot. */
export function CountUp({ to, decimals = 0, duration = 1.6, suffix = '', className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const reduced = useReducedMotion()
  const [val, setVal] = useState(reduced ? to : 0)

  useEffect(() => {
    if (!inView || reduced) return
    const c = animate(0, to, { duration, ease: [0.22, 1.25, 0.36, 1], onUpdate: setVal })
    return () => c.stop()
  }, [inView, reduced, to, duration])

  const shown = decimals ? Math.min(val, to + 0.1).toFixed(decimals) : Math.round(val).toLocaleString('en-IN')
  return (
    <span ref={ref} className={className}>
      {shown}
      {suffix}
    </span>
  )
}
