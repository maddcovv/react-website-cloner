import { useState, useEffect } from 'react'

/**
 * Returns true if the media query matches.
 * Use for JS-side responsive logic that can't be handled in CSS alone.
 *
 * @example
 * const isMobile = useMediaQuery('(max-width: 767px)')
 * const isDesktop = useMediaQuery('(min-width: 1280px)')
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia(query)
    setMatches(mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => setMatches(e.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [query])

  return matches
}
