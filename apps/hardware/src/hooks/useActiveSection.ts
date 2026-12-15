import { useEffect, useState } from 'react'
import { navLinks, type SectionId } from '../data/site'

/** Which section is under the header while scrolling. */
export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>('hero')

  useEffect(() => {
    const check = () => {
      const y = window.scrollY + 140
      let current: SectionId = 'hero'
      for (const l of navLinks) {
        const el = document.getElementById(l.id)
        if (el && el.getBoundingClientRect().top + window.scrollY <= y) current = l.id
      }
      // at the very bottom the footer (Contact) is the active one even if it is short
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact'
      setActive((a) => (a === current ? a : current))
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [])

  return active
}
