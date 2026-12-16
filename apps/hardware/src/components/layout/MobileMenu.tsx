import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useUi } from '../../lib/ui'
import { usePushDrawer } from '../../hooks/usePushDrawer'
import { useActiveSection } from '../../hooks/useActiveSection'
import { navLinks } from '../../data/site'
import { goToSection } from '../../lib/scroll'
import { SOFTWARE_URL } from '../../lib/links'
import { EASE_OUT } from '../../lib/motion'
import { cn } from '../../lib/utils'

const item = {
  hidden: { opacity: 0, y: -16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
}

const link = 'flex min-h-[56px] items-center text-[26px] font-extrabold tracking-tight transition-colors hover:text-brand lg:min-h-[64px] lg:text-[28px]'

/** Navigation that sits under the page. Opening it pushes the whole page down. */
export function MobileMenu() {
  const open = useUi((s) => s.menuOpen)
  const setOpen = useUi((s) => s.setMenuOpen)
  const ref = useRef<HTMLElement>(null)
  const active = useActiveSection()
  const below = usePushDrawer(open, ref)

  const close = () => {
    setOpen(false)
    document.querySelector<HTMLElement>('[data-drawer-toggle]')?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => ref.current?.querySelector('a')?.focus({ preventScroll: true }), 60)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      document.removeEventListener('keydown', onKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  return (
    <>
      <nav
        id="site-drawer"
        ref={ref}
        aria-label="Menu"
        data-lenis-prevent
        className={cn('push-drawer fixed inset-x-0 top-0 z-0 overflow-y-auto overscroll-contain bg-soft', !open && 'push-drawer-closed')}
      >
        <motion.ul
          className="container-x grid py-6 lg:grid-cols-5 lg:gap-8 lg:py-14"
          initial="hidden"
          animate={open ? 'show' : 'hidden'}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } } }}
        >
          {navLinks.map((l) => (
            <motion.li key={l.id} variants={item} className="border-b border-line">
              <a
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  goToSection(l.id)
                }}
                className={cn(link, active === l.id && 'text-brand')}
              >
                {l.label}
              </a>
            </motion.li>
          ))}
          <motion.li variants={item} className="border-b border-line">
            <a href={SOFTWARE_URL} className={link}>
              Software
            </a>
          </motion.li>
        </motion.ul>
      </nav>

      {open && (
        <button type="button" aria-label="Close menu" tabIndex={-1} onClick={close} className="fixed inset-x-0 bottom-0 z-[80] touch-none" style={{ top: below, cursor: 'pointer' }} />
      )}
    </>
  )
}
