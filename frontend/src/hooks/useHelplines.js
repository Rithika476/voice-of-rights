import { useState, useEffect, useCallback } from 'react'
import { helplinesService } from '@services/helplineService'
import { frontendTranslationService } from '@services/frontendTranslationService'
import { useLanguage } from '@context/LanguageContext'
import { useDebounce } from '@hooks/useUtils'

/**
 * useHelplines — Data layer for the Helplines list page.
 *
 * Handles: fetching, debounced search, category filtering, pagination.
 * All 5 helplines fit on one page (total=5), so pagination is minimal.
 */
export function useHelplines() {
  const { language } = useLanguage()

  const [helplines,  setHelplines]  = useState([])
  const [pagination, setPagination] = useState(null)
  const [categories, setCategories] = useState([])
  const [loading,    setLoading]    = useState(true)
  const [error,      setError]      = useState(null)

  // Filter state
  const [search,   setSearch]   = useState('')
  const [category, setCategory] = useState('')
  const [tollFree, setTollFree] = useState(false) // filter: toll-free only

  const debouncedSearch = useDebounce(search, 400)

  // Fetch categories once
  useEffect(() => {
    helplinesService.getCategories()
      .then((res) => setCategories(res.data || []))
      .catch(() => {})
  }, [])

  const fetchHelplines = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const params = {
        limit: 20,
        sort: 'order',
        ...(debouncedSearch && { search: debouncedSearch }),
        ...(category        && { category }),
        ...(tollFree        && { isTollFree: true }),
      }
      
      const res = await helplinesService.getAll(params)
      const rawData = res.data || []
      
      setHelplines(rawData)
      setPagination(res.pagination || null)
      setLoading(false)
      
      if (language && language !== 'en' && rawData.length > 0) {
        const translatedArray = [...rawData]
        for (let i = 0; i < rawData.length; i++) {
          try {
            const translatedItem = await frontendTranslationService.translateData(rawData[i])
            translatedArray[i] = translatedItem
            setHelplines([...translatedArray])
          } catch (e) {
            console.warn('Failed to translate item at index', i, e)
          }
        }
      }
    } catch (err) {
      setError(err.message || 'Failed to load helplines.')
      setLoading(false)
    }
  }, [debouncedSearch, category, tollFree, language])

  useEffect(() => { fetchHelplines() }, [fetchHelplines])

  return {
    helplines, pagination, categories, loading, error,
    search, setSearch, category, setCategory,
    tollFree, setTollFree,
    refetch: fetchHelplines, language,
  }
}

/**
 * useHelplineDetail — Data layer for the single helpline detail view.
 *
 * Fetches by MongoDB _id. Attempts translation merge when language !== 'en'.
 * Falls back to English on failure.
 *
 * @param {string} id - MongoDB ObjectId
 */
export function useHelplineDetail(id) {
  const { language } = useLanguage()
  const [helpline, setHelpline] = useState(null)
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState(null)

  const fetchDetail = useCallback(async () => {
    if (!id) return
    setLoading(true)
    setError(null)
    try {
      const res = await helplinesService.getById(id)
      let base = res.data

      // Translation merge
      base = await frontendTranslationService.translateData(base)
      
      setHelpline(base)
    } catch (err) {
      setError(err.message || 'Failed to load helpline details.')
    } finally {
      setLoading(false)
    }
  }, [id, language])

  useEffect(() => { fetchDetail() }, [fetchDetail])

  return { helpline, loading, error, refetch: fetchDetail }
}
