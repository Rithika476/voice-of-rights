import React, { createContext, useContext, useState, useEffect } from 'react'
import i18n from '@i18n/index'

/**
 * LanguageContext — provides global language state.
 *
 * Responsibilities:
 *  - Store the active language code
 *  - Persist selection in localStorage
 *  - Sync changes with i18n instance
 */

const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English',    nativeLabel: 'English'    },
  { code: 'ta', label: 'Tamil',      nativeLabel: 'தமிழ்'       },
  { code: 'hi', label: 'Hindi',      nativeLabel: 'हिंदी'        },
  { code: 'te', label: 'Telugu',     nativeLabel: 'తెలుగు'      },
  { code: 'kn', label: 'Kannada',    nativeLabel: 'ಕನ್ನಡ'       },
  { code: 'ml', label: 'Malayalam',  nativeLabel: 'മലയാളം'      },
]

const STORAGE_KEY = 'vor_language'
const DEFAULT_LANG = 'en'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(
    () => localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG
  )

  // Sync i18n on mount and on language change
  useEffect(() => {
    i18n.changeLanguage(language)
    localStorage.setItem(STORAGE_KEY, language)
    // Set html lang attribute for accessibility
    document.documentElement.setAttribute('lang', language)
  }, [language])

  const setLanguage = (code) => {
    if (SUPPORTED_LANGUAGES.some((l) => l.code === code)) {
      setLanguageState(code)
    }
  }

  const value = {
    language,
    setLanguage,
    supportedLanguages: SUPPORTED_LANGUAGES,
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

/**
 * useLanguage — hook to consume language context.
 * Throws if used outside LanguageProvider.
 */
export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export default LanguageContext
