import { useState, useEffect, useCallback, useRef } from 'react'

/**
 * useFetch — Generic data-fetching hook.
 *
 * @param {Function} fetchFn  - Async function that performs the API call
 * @param {Array}    deps     - Dependency array that triggers re-fetch
 *
 * @returns {{ data, loading, error, refetch }}
 *
 * Usage:
 *   const { data, loading, error } = useFetch(() => getLegalRights(), [language])
 */
function useFetch(fetchFn, deps = []) {
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)
  const abortRef              = useRef(null)

  const fetch = useCallback(async () => {
    // Cancel any in-flight request
    if (abortRef.current) abortRef.current.abort()
    abortRef.current = new AbortController()

    setLoading(true)
    setError(null)

    try {
      const result = await fetchFn()
      setData(result)
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Failed to load data.')
      }
    } finally {
      setLoading(false)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  useEffect(() => {
    fetch()
    return () => abortRef.current?.abort()
  }, [fetch])

  return { data, loading, error, refetch: fetch }
}

export default useFetch
