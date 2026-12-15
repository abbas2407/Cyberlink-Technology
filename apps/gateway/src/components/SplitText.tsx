import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useEnv'
import { EASE_OUT } from '../lib/motion'

/** Headline reveal, word by word, through overflow masks. Same pattern as apps/hardware. */
export function SplitText({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  const words = text.split(' ')

  return (
    <motion.h1
      className={className}
      aria-label={text}
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
    >
      {words.map((word, i) => (
        <span key={i} aria-hidden="true" className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top whitespace-pre">
          <motion.span
            className="inline-block"
            variants={
              reduced
                ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
                : { hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 0.9, ease: EASE_OUT } } }
            }
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </motion.h1>
  )
}
