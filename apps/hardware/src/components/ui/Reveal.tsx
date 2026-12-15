import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'
import { fadeVariants, revealItem, stagger } from '../../lib/motion'
import { useReducedMotion } from '../../hooks/useEnv'

const viewport = { once: true, margin: '-10%' } as const

interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'variants' | 'initial' | 'animate' | 'whileInView'> {
  children: ReactNode
  delay?: number
}

/** Fade-up reveal, once, when scrolled into view. */
export function Reveal({ children, delay = 0, ...rest }: RevealProps) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      variants={reduced ? fadeVariants : revealItem}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      transition={delay ? { delay } : undefined}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

/** Parent that staggers its RevealItem children (80ms). */
export function RevealGroup({ children, gap = 0.08, ...rest }: RevealProps & { gap?: number }) {
  return (
    <motion.div variants={stagger(gap)} initial="hidden" whileInView="show" viewport={viewport} {...rest}>
      {children}
    </motion.div>
  )
}

export function RevealItem({ children, ...rest }: RevealProps) {
  const reduced = useReducedMotion()
  return (
    <motion.div variants={reduced ? fadeVariants : revealItem} {...rest}>
      {children}
    </motion.div>
  )
}
