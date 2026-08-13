import api from './api.js'
import i18n from '../i18n/index.js'

const memoryCache = new Map()

/**
 * Creates a simple hash from a JSON string to use as a cache key.
 */
function hashData(data) {
  const str = JSON.stringify(data)
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (Math.imul(31, hash) + str.charCodeAt(i)) | 0
  }
  return hash.toString(36)
}

export const frontendTranslationService = {
  /**
   * Translates an object into the currently selected i18next language.
   * Leverages Memory and localStorage caching to prevent duplicate backend requests.
   * Fails gracefully to the original English data on any error.
   */
  translateData: async (data) => {
    // If no data or data is empty, return as is
    if (!data) return data

    const currentLanguage = i18n.language || 'en'

    // If English, return immediately without backend call
    if (currentLanguage === 'en') {
      return data
    }

    try {
      const cacheKey = `vor_trans_v5_${currentLanguage}_${hashData(data)}`

      // 3. Check memory cache
      if (memoryCache.has(cacheKey)) {
        console.log(`[Translation] Memory cache hit for ${currentLanguage}`)
        return memoryCache.get(cacheKey)
      }

      // 4. Check localStorage
      try {
        const stored = localStorage.getItem(cacheKey)
        if (stored) {
          const parsed = JSON.parse(stored)
          memoryCache.set(cacheKey, parsed)
          console.log(`[Translation] LocalStorage cache hit for ${currentLanguage}`)
          return parsed
        }
      } catch (e) {
        // Ignore parsing errors
      }

      console.log(`[Translation] Fetching translation for ${currentLanguage}...`)
      // 5. Send POST /api/v1/translate (Backend body limit is now 5mb, so we send entirely at once)
      const response = await api.post('/translate', {
        targetLanguage: currentLanguage,
        data: data
      })

      if (response.data && response.data.success === false) {
        throw new Error('Backend returned success: false (likely Gemini API rate limit or quota exceeded)')
      }

      const translatedData = response.data.data || response.data
      console.log(`[Translation] Translation successful for ${currentLanguage}!`)

      // 6. Save to caches (Only executes if translation succeeded)
      memoryCache.set(cacheKey, translatedData)
      try {
        localStorage.setItem(cacheKey, JSON.stringify(translatedData))
      } catch (e) {
        // Ignore localStorage quota exceeded errors
      }

      return translatedData
    } catch (error) {
      // Step 7: Fails gracefully to English data on any error
      console.warn('Frontend translation failed, falling back to English.', error)
      return data
    }
  }
}
