import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useRichMotion } from '../../hooks/useEnv'
import { useUi } from '../../lib/ui'

/** Dot plus trailing ring. Ring grows and shows a label over [data-cursor] targets. Fine pointers only. */
export function Cursor() {
  const rich = useRichMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.5 })
  const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.5 })
  const [label, setLabel] = useState<string | null>(null)
  const [hot, setHot] = useState(false)
  const [visible, setVisible] = useState(false)
  // Popups (quote form, component details) use the normal system cursor, so text fields show the I-beam and caret.
  const popup = useUi((s) => s.quoteOpen || s.drawerId !== null)

  useEffect(() => {
    document.documentElement.classList.toggle('cursor-on', rich && !popup)
    return () => document.documentElement.classList.remove('cursor-on')
  }, [rich, popup])

  useEffect(() => {
    if (!rich) return
    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    const over = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null
      const tagged = el?.closest<HTMLElement>('[data-cursor]')
      setLabel(tagged?.dataset.cursor ?? null)
      setHot(Boolean(el?.closest('a, button, input, [role="button"]')))
    }
    const leave = () => setVisible(false)
    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mouseover', over, { passive: true })
    document.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      document.removeEventListener('mouseleave', leave)
    }
  }, [rich, x, y])

  if (!rich || popup) return null
  const big = Boolean(label)

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[300]" style={{ opacity: visible ? 1 : 0, transition: 'opacity .3s' }}>
      <motion.div style={{ x, y }} className="absolute left-0 top-0">
        <div className="-ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-brand" style={{ opacity: big ? 0 : 1 }} />
      </motion.div>
      <motion.div style={{ x: rx, y: ry }} className="absolute left-0 top-0">
        <motion.div
          animate={{ width: big ? 84 : hot ? 56 : 34, height: big ? 84 : hot ? 56 : 34 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-brand"
          style={{ background: big ? 'var(--brand)' : 'rgba(56,48,231,0.06)', boxShadow: '0 0 0 1px rgba(255,255,255,.55)' }}
        >
          {big && <span className="text-[14px] font-bold leading-none text-white">{label}</span>}
        </motion.div>
      </motion.div>
    </div>
  )
}
