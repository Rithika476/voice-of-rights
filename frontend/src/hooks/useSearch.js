import { useState, useCallback, useEffect } from 'react'
import { debounce } from '@utils/helpers'

/**
 * useSearch — Manages debounced search state.
 *
 * @param {number} delay - Debounce delay in milliseconds (default 350ms)
 * @returns {{ query, debouncedQuery, setQuery, clearQuery }}
 *
 * Usage:
 *   const { query, debouncedQuery, setQuery } = useSearch()
 *   // Use `debouncedQuery` for API calls, `query` for the input value
 */
function useSearch(delay = 350) {
  const [query, setQueryState]             = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const updateDebounced = useCallback(
    debounce((val) => setDebouncedQuery(val), delay),
    [delay]
  )

  const setQuery = (val) => {
    setQueryState(val)
    updateDebounced(val)
  }

  const clearQuery = () => {
    setQueryState('')
    setDebouncedQuery('')
  }

  return { query, debouncedQuery, setQuery, clearQuery }
}

export default useSearch
