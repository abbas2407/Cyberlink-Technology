import { useEffect } from 'react'
import Lenis from 'lenis'
import { useRichMotion } from './useEnv'

export let lenisRef: Lenis | null = null

/** Smooth scrolling on desktop only. Off for touch and reduced motion. */
export function useLenis() {
  const rich = useRichMotion()
  useEffect(() => {
    if (!rich) return
    const lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 3) })
    lenisRef = lenis
    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      lenisRef = null
    }
  }, [rich])
}
