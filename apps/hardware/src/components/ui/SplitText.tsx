import { motion } from 'framer-motion'
import { EASE_OUT } from '../../lib/motion'
import { useReducedMotion } from '../../hooks/useEnv'

interface SplitTextProps {
  text: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
  delay?: number
  /** Animate on mount instead of on scroll. */
  immediate?: boolean
}

/** Headline reveal, word by word, through overflow masks. */
export function SplitText({ text, className, as = 'h2', delay = 0, immediate = false }: SplitTextProps) {
  const reduced = useReducedMotion()
  const Tag = motion[as]
  const words = text.split(' ')
  const trigger = immediate
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-10%' } }

  return (
    <Tag
      className={className}
      aria-label={text}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
      {...trigger}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '0.12em', marginBottom: '-0.12em' }}>
          <motion.span
            style={{ display: 'inline-block' }}
            variants={
              reduced
                ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
                : { hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 0.9, ease: EASE_OUT } } }
            }
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
