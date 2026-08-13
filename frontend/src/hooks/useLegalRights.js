import { useState, useEffect, useCallback } from 'react'
import { legalRightsService } from '@services/legalService'
import { frontendTranslationService } from '@services/frontendTranslationService'
import { useLanguage } from '@context/LanguageContext'
import { useDebounce } from '@hooks/useUtils'

const PAGE_SIZE = 9

/**
 * useLegalRights — Data layer for the Legal Rights list page.
 *
 * Handles: fetching, searching (debounced), category filtering,
 * pagination, and multilingual content merging.
 *
 * @returns state object and handlers for LegalRightsPage
 */
export function useLegalRights() {
  const { language } = useLanguage()

  const [rights,      setRights]      = useState([])
  const [pagination,  setPagination]  = useState(null)
  const [categories,  setCategories]  = useState([])
  const [loading,     setLoading]     = useState(true)
  const [error,       setError]       = useState(null)

  // Filter/search state
  const [search,    setSearch]    = useState('')
  const [category,  setCategory]  = useState('')
  const [page,      setPage]      = useState(1)
  const [sort,      setSort]      = useState('order')

  const debouncedSearch = useDebounce(search, 450)

  // ── Fetch categories once ──────────────────────────────────────
  useEffect(() => {
    legalRightsService.getCategories()
      .then((res) => setCategories(res.data || []))
      .catch(() => {}) // fail silently — not critical
  }, [])

  // ── Fetch rights ───────────────────────────────────────────────
  const fetchRights = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const params = {
        page,
        limit: 10,
        sort,
        search: debouncedSearch,
      }
      if (category !== 'All') {
        params.category = category
      }

      const res = await legalRightsService.getAll(params)
      const rawData = res.data || []
      
      // 1. Immediately display English data so skeletons disappear instantly
      setRights(rawData)
      setPagination(res.pagination || null)
      setLoading(false) // UI is ready!
      
      // 2. Progressively translate if language is not English
      if (language && language !== 'en' && rawData.length > 0) {
        const translatedArray = [...rawData]
        
        // Translate one item at a time so Gemini doesn't truncate large JSON payloads
        for (let i = 0; i < rawData.length; i++) {
          try {
            const translatedItem = await frontendTranslationService.translateData(rawData[i])
            translatedArray[i] = translatedItem
            // Update React state one card at a time for a beautiful progressive UX
            setRights([...translatedArray])
          } catch (e) {
            console.warn('Failed to translate item at index', i, e)
          }
        }
      }
    } catch (err) {
      setError(err.message || 'Failed to load legal rights.')
      setLoading(false)
    }
  }, [page, sort, debouncedSearch, category, language])

  useEffect(() => { fetchRights() }, [fetchRights])

  // Reset to page 1 when search or category changes
  useEffect(() => { setPage(1) }, [debouncedSearch, category])

  return {
    rights,
    pagination,
    categories,
    loading,
    error,
    search,
    setSearch,
    category,
    setCategory,
    page,
    setPage,
    sort,
    setSort,
    refetch: fetchRights,
    language,
  }
}

/**
 * useLegalRightDetail — Data layer for the Legal Right detail page.
 *
 * Fetches a single right by slug. If the current language is not English,
 * it attempts to load translated content and merges it with the original.
 * Falls back gracefully to English on translation failure.
 *
 * @param {string} slug - URL slug from React Router params
 * @returns { right, loading, error, refetch }
 */
export function useLegalRightDetail(slug) {
  const { language } = useLanguage()

  const [right,   setRight]   = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  const fetchDetail = useCallback(async () => {
    if (!slug) return
    setLoading(true)
    setError(null)
    try {
      // Always fetch English base first
      const res = await legalRightsService.getBySlug(slug)
      let baseRight = res.data

      // Translate the entire baseRight
      baseRight = await frontendTranslationService.translateData(baseRight)

      setRight(baseRight)
    } catch (err) {
      setError(err.message || 'Failed to load legal right details.')
    } finally {
      setLoading(false)
    }
  }, [slug, language])

  useEffect(() => { fetchDetail() }, [fetchDetail])

  return { right, loading, error, refetch: fetchDetail }
}
