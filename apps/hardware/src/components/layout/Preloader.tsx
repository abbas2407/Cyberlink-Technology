import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE_IN_OUT, EASE_OUT } from '../../lib/motion'
import { Logo } from '../ui/Logo'

const KEY = 'cl-preloaded'

export function seen() {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

/** 900ms logo reveal, then a curtain wipe. First visit per session only. */
export function Preloader() {
  const [show, setShow] = useState(() => !seen())

  useEffect(() => {
    if (!show) return
    document.documentElement.style.overflow = 'hidden'
    const t = setTimeout(() => {
      try {
        sessionStorage.setItem(KEY, '1')
      } catch {
        /* ignore */
      }
      setShow(false)
    }, 1250)
    return () => {
      clearTimeout(t)
      document.documentElement.style.overflow = ''
    }
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="pre"
          role="status"
          aria-label="Loading Cyberlink Technology"
          className="fixed inset-0 z-[500] flex items-center justify-center bg-white"
          exit={{ y: '-100%', transition: { duration: 0.8, ease: EASE_IN_OUT } }}
        >
          <div className="relative">
            <div style={{ overflow: 'hidden', padding: '8px 0' }}>
              <motion.div initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.15 }}>
                <Logo link={false} height={64} />
              </motion.div>
            </div>
            <svg viewBox="0 0 300 20" className="absolute -bottom-1 left-0 w-full" aria-hidden="true">
              <motion.path
                d="M4 14 C 90 2, 210 2, 296 12"
                fill="none"
                stroke="#e11d2e"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.3 }}
              />
            </svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
