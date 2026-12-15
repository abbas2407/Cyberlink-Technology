import { useEffect, useState } from 'react'

function useMedia(query: string, initial = false) {
  const [match, setMatch] = useState(() =>
    typeof window === 'undefined' ? initial : window.matchMedia(query).matches,
  )
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setMatch(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])
  return match
}

export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)')
export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)')
export const useDesktop = () => useMedia('(min-width: 1024px)')

/** True when rich motion (parallax, tilt, cursor, pinned scrub) is allowed. */
export function useRichMotion() {
  const reduced = useReducedMotion()
  const fine = useFinePointer()
  return fine && !reduced
}

export const useMd = () => useMedia('(min-width: 768px)')
