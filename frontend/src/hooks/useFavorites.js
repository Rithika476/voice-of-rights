import { useState, useCallback } from 'react'

const FAVORITES_KEY = 'vor_favorites_schemes'

/**
 * useFavorites — Bookmark/favorite toggle backed by localStorage.
 *
 * Stores a Set of scheme IDs in localStorage.
 * Works generically for any content type by namespacing with the key.
 *
 * @returns {{ favorites: Set<string>, toggleFavorite, isFavorite }}
 */
export function useFavorites() {
  // Initialize from localStorage
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY)
      return new Set(stored ? JSON.parse(stored) : [])
    } catch {
      return new Set()
    }
  })

  const persist = useCallback((newSet) => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify([...newSet]))
    } catch {
      // Fail silently
    }
    setFavorites(newSet)
  }, [])

  const toggleFavorite = useCallback(
    (id) => {
      const next = new Set(favorites)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      persist(next)
    },
    [favorites, persist]
  )

  const isFavorite = useCallback(
    (id) => favorites.has(id),
    [favorites]
  )

  return { favorites, toggleFavorite, isFavorite, count: favorites.size }
}

export default useFavorites
