import { useEffect, useState } from 'react'

function useMedia(query: string) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setMatch(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])
  return match
}

export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)')
const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)')

/** True when rich motion (parallax, tilt, magnetic, cursor) is allowed. */
export function useRichMotion() {
  const reduced = useReducedMotion()
  const fine = useFinePointer()
  return fine && !reduced
}
