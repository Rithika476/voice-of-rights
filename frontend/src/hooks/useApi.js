import { useState, useEffect, useCallback, useRef } from 'react'

/**
 * useApi — Generic hook for async data fetching with loading/error state.
 *
 * @param {Function} fetchFn    - Async function that returns data
 * @param {Array}    deps       - Re-fetch when these change (like useEffect deps)
 * @param {object}   options
 * @param {boolean}  options.immediate  - Fetch on mount (default: true)
 * @param {*}        options.initialData - Initial data value
 *
 * @returns {{ data, loading, error, refetch }}
 */
export function useApi(fetchFn, deps = [], options = {}) {
  const { immediate = true, initialData = null } = options

  const [data,    setData]    = useState(initialData)
  const [loading, setLoading] = useState(immediate)
  const [error,   setError]   = useState(null)

  const fetchFnRef = useRef(fetchFn)
  fetchFnRef.current = fetchFn

  const fetch = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetchFnRef.current()
      setData(result)
    } catch (err) {
      setError(err.message || 'An error occurred.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (immediate) fetch()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return { data, loading, error, refetch: fetch }
}
