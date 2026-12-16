import { lenisRef } from '../hooks/useLenis'
import { useUi } from './ui'

const HEADER_OFFSET = 76

/** Like scrollToId, but lets the menu drawer close first so the target position is right. */
export function goToSection(id: string) {
  if (!useUi.getState().menuOpen) return scrollToId(id)
  useUi.getState().setMenuOpen(false)
  setTimeout(() => scrollToId(id), 650)
}

/** Smooth-scrolls to a section id (Lenis when active), accounting for the sticky header. */
export function scrollToId(id: string) {
  if (id === 'hero') {
    if (lenisRef) lenisRef.scrollTo(0)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(id)
  if (!el) return
  if (lenisRef) {
    lenisRef.scrollTo(el, { offset: -HEADER_OFFSET })
  } else {
    const y = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
  }
}
