import { useState, useEffect, useRef } from 'react'

/**
 * useDebounce — Returns a debounced value that updates only after delay ms
 * of inactivity. Use for search inputs to avoid excessive API calls.
 *
 * @param {*}      value - Value to debounce
 * @param {number} delay - Debounce delay in milliseconds (default: 400)
 * @returns debounced value
 */
export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

/**
 * useLocalStorage — Persisted state that syncs with localStorage.
 *
 * @param {string} key          - localStorage key
 * @param {*}      initialValue - Default value if key is absent
 * @returns [storedValue, setValue]
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (err) {
      console.error('useLocalStorage write error:', err)
    }
  }

  return [storedValue, setValue]
}

/**
 * useScrollToTop — Scrolls window to top on route change.
 * Import and call inside a layout component.
 */
export function useScrollToTop() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])
}

/**
 * useClickOutside — Calls handler when a click occurs outside the ref'd element.
 *
 * @param {React.RefObject} ref
 * @param {Function}        handler
 */
export function useClickOutside(ref, handler) {
  useEffect(() => {
    const listener = (e) => {
      if (!ref.current || ref.current.contains(e.target)) return
      handler(e)
    }
    document.addEventListener('mousedown', listener)
    document.addEventListener('touchstart', listener)
    return () => {
      document.removeEventListener('mousedown', listener)
      document.removeEventListener('touchstart', listener)
    }
  }, [ref, handler])
}

/**
 * useMediaQuery — Returns true when the given CSS media query matches.
 *
 * @param {string} query - e.g. '(max-width: 768px)'
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches
  )

  useEffect(() => {
    const mql = window.matchMedia(query)
    const handler = (e) => setMatches(e.matches)
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [query])

  return matches
}

/**
 * usePrevious — Returns the previous value of any state or prop.
 */
export function usePrevious(value) {
  const ref = useRef()
  useEffect(() => { ref.current = value })
  return ref.current
}
