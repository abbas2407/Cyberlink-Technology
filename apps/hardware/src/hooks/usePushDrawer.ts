import { useEffect, useRef, useState, type RefObject } from 'react'
import { lenisRef } from './useLenis'
import { useUi } from '../lib/ui'

/** Matches the CSS transition on .push-page / .push-fixed. */
export const DRAWER_MS = 600

/**
 * Push-down drawer: the page slides down and reveals `panelRef` underneath.
 * Returns where the pushed-down header ends, so the rest of the page can close the drawer on click.
 */
export function usePushDrawer(open: boolean, panelRef: RefObject<HTMLElement | null>) {
  const [below, setBelow] = useState(0)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const panel = panelRef.current
    if (!open || !panel) return
    const root = document.documentElement
    const header = document.querySelector('[data-drawer-header]')
    const inert = Array.from(document.querySelectorAll<HTMLElement>('[data-drawer-inert]'))

    window.clearTimeout(timer.current)
    // Where the header ends on screen before anything moves.
    const already = root.classList.contains('drawer-open') ? parseFloat(root.style.getPropertyValue('--drawer-y')) : 0
    const headerEnd = Math.max(0, (header?.getBoundingClientRect().bottom ?? 0) - already)

    const measure = () => {
      // Always leave the header and a strip of the page visible.
      panel.style.maxHeight = `${window.innerHeight - headerEnd - 48}px`
      const h = panel.offsetHeight
      root.style.setProperty('--drawer-clip', `${window.scrollY}px`)
      root.style.setProperty('--drawer-y', `${h}px`)
      setBelow(h + headerEnd)
    }

    lenisRef?.stop()
    root.classList.add('drawer-active')
    measure()
    root.classList.add('drawer-open')
    inert.forEach((el) => (el.inert = true))

    const observer = new ResizeObserver(measure)
    observer.observe(panel)
    window.addEventListener('resize', measure)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      root.classList.remove('drawer-open')
      inert.forEach((el) => (el.inert = false))
      timer.current = window.setTimeout(() => {
        root.classList.remove('drawer-active')
        if (!useUi.getState().quoteOpen) lenisRef?.start()
      }, DRAWER_MS)
    }
  }, [open, panelRef])

  return below
}
