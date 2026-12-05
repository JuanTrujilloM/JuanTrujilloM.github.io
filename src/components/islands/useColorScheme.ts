import { useEffect, useLayoutEffect, useState } from 'react'

export type Scheme = 'dark' | 'light'

/**
 * Follows the site's dark mode, which accessible-astro-components applies as
 * `.darkmode` on <html>. Starts as 'dark' (the site default) to match SSR.
 */
const read = (): Scheme => (document.documentElement.classList.contains('darkmode') ? 'dark' : 'light')

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

export function useColorScheme(): Scheme {
  const [scheme, setScheme] = useState<Scheme>('dark')

  useIsoLayoutEffect(() => {
    const update = () => setScheme(read())
    const observer = new MutationObserver(update)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    update()
    return () => observer.disconnect()
  }, [])

  return scheme
}

/**
 * Brand colors for the islands (theme.config.ts: navy blue #2563eb + steel #5b7fae),
 * tuned per scheme. Mostly slate with one blue, so motion reads as texture, not decoration.
 */
export const brand = {
  dark: { primary: '#7aa2e3', secondary: '#94a3b8', soft: '#64748b' },
  light: { primary: '#2563eb', secondary: '#64748b', soft: '#94a3b8' },
} as const
