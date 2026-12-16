import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { SOFTWARE_URL } from '../../lib/links'
import { Magnetic } from '../ui/Magnetic'
import { navLinks } from '../../data/site'
import { openQuote, useUi } from '../../lib/ui'
import { goToSection } from '../../lib/scroll'
import { useActiveSection } from '../../hooks/useActiveSection'
import { cn } from '../../lib/utils'

function TopBar() {
  return (
    <div className="flex h-9 items-center justify-center bg-ink px-4 text-center text-[14px] font-medium text-white">
      <span className="truncate">
        Quote in 24 hours · 90-day warranty<span className="hidden sm:inline"> · Ships Pan-India</span>
      </span>
    </div>
  )
}

export function Header() {
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 })
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const active = useActiveSection()
  const setMenuOpen = useUi((s) => s.setMenuOpen)
  const menuOpen = useUi((s) => s.menuOpen)

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(v > 40)
    setHidden(v > prev && v > 240)
  })

  return (
    <>
      <TopBar />
      <motion.header
        data-drawer-header
        className="sticky top-0 z-[60]"
        animate={{ y: hidden && !menuOpen ? '-100%' : '0%' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className={cn(
            'relative border-b transition-[height,background-color,border-color,backdrop-filter] duration-300',
            scrolled ? 'h-[68px] border-line bg-white/75 backdrop-blur-xl' : 'h-20 border-transparent bg-white',
          )}
        >
          <motion.div aria-hidden="true" className="absolute left-0 top-0 h-[3px] w-full origin-left bg-brand" style={{ scaleX: progress }} />
          <div className="container-x flex h-full items-center justify-between gap-4">
            <Logo height={scrolled ? 30 : 34} />

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-10">
                {navLinks.map((l) => (
                  <li key={l.id}>
                    <a
                      href={`#${l.id}`}
                      aria-current={active === l.id ? 'location' : undefined}
                      onClick={(e) => {
                        e.preventDefault()
                        goToSection(l.id)
                      }}
                      className={cn('link-draw py-2 text-[16px]', active === l.id ? 'text-brand' : 'text-ink')}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={SOFTWARE_URL} className="link-draw py-2 text-[16px] text-ink">
                    Software
                  </a>
                </li>
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <Magnetic>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => openQuote()}>
                  <span className="sm:hidden">Get a Quote</span>
                  <span className="hidden sm:inline">Request a Quote</span>
                </button>
              </Magnetic>
              <button
                type="button"
                data-drawer-toggle
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                aria-controls="site-drawer"
                onClick={() => setMenuOpen(!menuOpen)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-surface"
              >
                {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>
    </>
  )
}
