import { useState, useEffect, useCallback } from 'react'
import { faqService } from '@services/faqService'
import { frontendTranslationService } from '@services/frontendTranslationService'
import { useLanguage } from '@context/LanguageContext'
import { useDebounce } from '@hooks/useUtils'

const PAGE_SIZE = 10

export function useFAQs() {
  const { language } = useLanguage()

  const [faqs, setFaqs] = useState([])
  const [pagination, setPagination] = useState(null)
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [page, setPage] = useState(1)

  const debouncedSearch = useDebounce(search, 400)

  useEffect(() => {
    faqService.getCategories()
      .then((res) => setCategories(res.data || []))
      .catch(() => {})
  }, [])

  const fetchFaqs = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = {
        page,
        limit: PAGE_SIZE,
        ...(debouncedSearch && { search: debouncedSearch }),
        ...(category && { category }),
      }
      const res = await faqService.getAll(params)
      
      const translatedFaqs = await frontendTranslationService.translateData(res.data || [])
      
      setFaqs(translatedFaqs)
      setPagination(res.pagination || null)
    } catch (err) {
      setError(err.message || 'Failed to load FAQs.')
    } finally {
      setLoading(false)
    }
  }, [page, debouncedSearch, category, language])

  useEffect(() => { fetchFaqs() }, [fetchFaqs])

  useEffect(() => { setPage(1) }, [debouncedSearch, category])

  return {
    faqs, pagination, categories, loading, error,
    search, setSearch, category, setCategory,
    page, setPage,
    refetch: fetchFaqs, language,
  }
}
