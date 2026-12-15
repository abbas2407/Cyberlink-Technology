import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useRichMotion } from '../hooks/useEnv'

/** Dot plus trailing ring. Ring grows over links. Fine pointers only. */
export function Cursor() {
  const rich = useRichMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.5 })
  const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.5 })
  const [hot, setHot] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!rich) return
    const root = document.documentElement
    const move = (e: MouseEvent) => {
      // Hide the native cursor only once ours has a position.
      root.classList.add('cursor-on')
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    const over = (e: MouseEvent) => setHot(Boolean((e.target as Element | null)?.closest('a')))
    const leave = () => setVisible(false)
    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mouseover', over, { passive: true })
    root.addEventListener('mouseleave', leave)
    return () => {
      root.classList.remove('cursor-on')
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      root.removeEventListener('mouseleave', leave)
    }
  }, [rich, x, y])

  if (!rich) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[300]" style={{ opacity: visible ? 1 : 0 }}>
      <motion.div style={{ x, y }} className="absolute top-0 left-0">
        <div className="-mt-[3px] -ml-[3px] h-[6px] w-[6px] rounded-full bg-brand" />
      </motion.div>
      <motion.div style={{ x: rx, y: ry }} className="absolute top-0 left-0">
        <motion.div
          initial={false}
          animate={{ scale: hot ? 1 : 0.6 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className="-mt-7 -ml-7 h-14 w-14 rounded-full border-[1.5px] border-brand bg-brand/5"
        />
      </motion.div>
    </div>
  )
}
