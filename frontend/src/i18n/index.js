import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import HttpBackend from 'i18next-http-backend'

/**
 * i18n initialization.
 *
 * - Uses HttpBackend to load locale JSON files from /public/locales/
 * - LanguageDetector checks: localStorage → navigator language → fallback
 * - All UI string translations are in /public/locales/{lang}/translation.json
 */
i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    supportedLngs: ['en', 'ta', 'hi', 'te', 'kn', 'ml'],

    // Load translation files from public folder
    backend: {
      loadPath: '/locales/{{lng}}/translation.json',
    },

    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      lookupLocalStorage: 'vor_language',
      cacheUserLanguage: true,
    },

    interpolation: {
      escapeValue: false, // React already escapes values
    },

    react: {
      useSuspense: true, // Enables Suspense-based loading
    },
  })

export default i18n
