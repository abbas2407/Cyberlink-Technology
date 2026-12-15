import { motion, useMotionValue, useSpring } from 'framer-motion'
import type { ReactNode } from 'react'
import { useRichMotion } from '../hooks/useEnv'

const SPRING = { stiffness: 220, damping: 16, mass: 0.4 }

/** Shifts a few pixels toward the cursor. Desktop only. The hit area stays still. */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const rich = useRichMotion()
  const x = useSpring(useMotionValue(0), SPRING)
  const y = useSpring(useMotionValue(0), SPRING)

  return (
    <span
      className="-m-4 inline-block p-4"
      onPointerMove={(e) => {
        if (!rich || e.pointerType === 'touch') return
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      <motion.span className="block" style={rich ? { x, y } : undefined}>
        {children}
      </motion.span>
    </span>
  )
}
