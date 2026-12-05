import { useEffect, useLayoutEffect, useState } from 'react'

/**
 * True when the visitor wants less motion, either through the OS setting
 * (`prefers-reduced-motion`) or through the site's own ReducedMotion toggle
 * (accessible-astro-components), which sets `.reduce-motion` on <html> and
 * fires `reducemotion:change` on document.
 *
 * Starts as `false` so the server render and the first client render match,
 * then corrects itself before the first paint.
 */
const query = '(prefers-reduced-motion: reduce)'

const read = (): boolean =>
  window.matchMedia?.(query).matches || document.documentElement.classList.contains('reduce-motion')

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false)

  useIsoLayoutEffect(() => {
    const update = () => setReduced(read())
    const media = window.matchMedia?.(query)
    media?.addEventListener('change', update)
    document.addEventListener('reducemotion:change', update)
    update()
    return () => {
      media?.removeEventListener('change', update)
      document.removeEventListener('reducemotion:change', update)
    }
  }, [])

  return reduced
}
