import { useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useUi, openQuote } from '../../lib/ui'
import { useOverlay } from '../../hooks/useOverlay'
import { useActiveSection } from '../../hooks/useActiveSection'
import { navLinks } from '../../data/site'
import { scrollToId } from '../../lib/scroll'
import { Logo } from '../ui/Logo'
import { SOFTWARE_URL } from '../../lib/links'
import { EASE_OUT } from '../../lib/motion'
import { cn } from '../../lib/utils'

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
}

export function MobileMenu() {
  const open = useUi((s) => s.menuOpen)
  const setOpen = useUi((s) => s.setMenuOpen)
  const ref = useRef<HTMLDivElement>(null)
  const active = useActiveSection()
  const close = () => setOpen(false)
  useOverlay(ref, open, close)

  const go = (id: string) => {
    close()
    // wait for the overlay to release scroll lock before scrolling
    setTimeout(() => scrollToId(id), 450)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[400] overflow-y-auto bg-white lg:hidden"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          <div className="flex h-20 items-center justify-between px-4">
            <Logo height={32} />
            <button type="button" aria-label="Close menu" onClick={close} className="grid h-11 w-11 place-items-center rounded-full hover:bg-surface">
              <X size={26} aria-hidden="true" />
            </button>
          </div>
          <motion.ul className="px-4 pb-10 pt-4" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } } }}>
            {navLinks.map((l) => (
              <motion.li key={l.id} variants={item} className="border-b border-line">
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.id)
                  }}
                  className={cn('flex min-h-[64px] items-center text-[32px] font-extrabold tracking-tight', active === l.id && 'text-brand')}
                >
                  {l.label}
                </a>
              </motion.li>
            ))}
            <motion.li variants={item} className="border-b border-line">
              <a href={SOFTWARE_URL} onClick={close} className="flex min-h-[64px] items-center text-[32px] font-extrabold tracking-tight">
                Software
              </a>
            </motion.li>
            <motion.li variants={item} className="pt-8">
              <button type="button" className="btn btn-primary w-full" onClick={() => openQuote()}>
                Request a Quote
              </button>
            </motion.li>
          </motion.ul>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
