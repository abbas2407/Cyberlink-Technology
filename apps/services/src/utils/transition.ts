/** Runs `update` inside a page reveal (old page slides up, new one opens from a box).
 *  Returns false, without calling `update`, when the browser or the user's settings rule it out. */
export function reveal(update: () => void): boolean {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
  if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  doc.startViewTransition(update)
  return true
}
