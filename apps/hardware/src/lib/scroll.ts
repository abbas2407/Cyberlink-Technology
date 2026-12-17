import { lenisRef } from '../hooks/useLenis'
import { useUi } from './ui'
import { reveal } from './transition'

const HEADER_OFFSET = 76

/** Page-reveal jump to a section. Falls back to a smooth scroll when reveals are unavailable. */
function revealToSection(id: string) {
  const el = id === 'hero' ? null : document.getElementById(id)
  if (id !== 'hero' && !el) return
  const y = el ? Math.max(0, el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET) : 0
  if (Math.abs(y - window.scrollY) < 8) return
  const jumped = reveal(() => {
    if (lenisRef) lenisRef.scrollTo(y, { immediate: true, force: true })
    else window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior })
  })
  if (!jumped) scrollToId(id)
}

/** Nav jump: the old page slides away and the section opens up. Lets the menu drawer close first. */
export function goToSection(id: string) {
  if (!useUi.getState().menuOpen) return revealToSection(id)
  useUi.getState().setMenuOpen(false)
  setTimeout(() => revealToSection(id), 650)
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
