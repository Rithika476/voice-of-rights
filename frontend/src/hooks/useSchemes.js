import { useState, useEffect, useCallback } from 'react'
import { schemesService } from '@services/schemeService'
import { frontendTranslationService } from '@services/frontendTranslationService'
import { useLanguage } from '@context/LanguageContext'
import { useDebounce } from '@hooks/useUtils'

const PAGE_SIZE = 9

/**
 * useSchemes — Data layer for the Government Schemes list page.
 *
 * Handles: fetching, debounced search, type/category/state filtering,
 * sort, pagination, and language.
 */
export function useSchemes() {
  const { language } = useLanguage()

  const [schemes,    setSchemes]    = useState([])
  const [pagination, setPagination] = useState(null)
  const [categories, setCategories] = useState([])
  const [loading,    setLoading]    = useState(true)
  const [error,      setError]      = useState(null)

  // Filter state
  const [search,   setSearch]   = useState('')
  const [type,     setType]     = useState('')   // 'Central' | 'State' | ''
  const [category, setCategory] = useState('')
  const [page,     setPage]     = useState(1)
  const [sort,     setSort]     = useState('order')

  const debouncedSearch = useDebounce(search, 450)

  // Fetch categories once on mount
  useEffect(() => {
    schemesService.getCategories()
      .then((res) => setCategories(res.data || []))
      .catch(() => {})
  }, [])

  // Fetch schemes whenever filters change
  const fetchSchemes = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const params = {
        page,
        limit: PAGE_SIZE,
        sort,
        search: debouncedSearch,
      }
      if (category && category !== 'All') {
        params.category = category
      }
      if (type) {
        params.type = type
      }

      const res = await schemesService.getAll(params)
      const rawData = res.data || []
      
      setSchemes(rawData)
      setPagination(res.pagination || null)
      setLoading(false)
      
      if (language && language !== 'en' && rawData.length > 0) {
        const translatedArray = [...rawData]
        for (let i = 0; i < rawData.length; i++) {
          try {
            const translatedItem = await frontendTranslationService.translateData(rawData[i])
            translatedArray[i] = translatedItem
            setSchemes([...translatedArray])
          } catch (e) {
            console.warn('Failed to translate item at index', i, e)
          }
        }
      }
    } catch (err) {
      setError(err.message || 'Failed to load schemes.')
      setLoading(false)
    }
  }, [page, sort, debouncedSearch, category, type, language])

  useEffect(() => { fetchSchemes() }, [fetchSchemes])
  // Reset to page 1 when filters change
  useEffect(() => { setPage(1) }, [debouncedSearch, type, category])

  return {
    schemes, pagination, categories, loading, error,
    search, setSearch, type, setType, category, setCategory,
    page, setPage, sort, setSort,
    refetch: fetchSchemes, language,
  }
}

/**
 * useSchemeDetail — Data layer for the Scheme detail page.
 *
 * Fetches by slug. Attempts translation merge when language !== 'en'.
 * Falls back to English on failure.
 *
 * @param {string} slug
 */
export function useSchemeDetail(slug) {
  const { language } = useLanguage()
  const [scheme,  setScheme]  = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  const fetchDetail = useCallback(async () => {
    if (!slug) return
    setLoading(true)
    setError(null)
    try {
      const res = await schemesService.getBySlug(slug)
      let baseScheme = res.data

      // Attempt translation merge
      baseScheme = await frontendTranslationService.translateData(baseScheme)

      setScheme(baseScheme)
    } catch (err) {
      setError(err.message || 'Failed to load scheme details.')
    } finally {
      setLoading(false)
    }
  }, [slug, language])

  useEffect(() => { fetchDetail() }, [fetchDetail])

  return { scheme, loading, error, refetch: fetchDetail }
}
