/**
 * constants.js — App-wide constants for Voice of Rights.
 * Import from here instead of hardcoding strings in components.
 */

// ── Supported languages ──────────────────────────────────────────
export const LANGUAGES = [
  { code: 'en', label: 'English',   nativeLabel: 'English'   },
  { code: 'ta', label: 'Tamil',     nativeLabel: 'தமிழ்'      },
  { code: 'hi', label: 'Hindi',     nativeLabel: 'हिंदी'       },
  { code: 'te', label: 'Telugu',    nativeLabel: 'తెలుగు'     },
  { code: 'kn', label: 'Kannada',   nativeLabel: 'ಕನ್ನಡ'      },
  { code: 'ml', label: 'Malayalam', nativeLabel: 'മലയാളം'     },
]

// ── Legal rights categories ──────────────────────────────────────
export const LEGAL_CATEGORIES = [
  'Domestic Violence',
  'Workplace Rights',
  'Property Rights',
  'Marriage & Divorce',
  'Dowry Laws',
  'Cyber Safety',
  'Sexual Harassment',
  'Legal Aid',
]

// ── Navigation links ─────────────────────────────────────────────
export const NAV_LINKS = [
  { path: '/',              labelKey: 'nav.home'         },
  { path: '/legal-rights',  labelKey: 'nav.legalRights'  },
  { path: '/schemes',       labelKey: 'nav.schemes'      },
  { path: '/helplines',     labelKey: 'nav.helplines'    },
  { path: '/ai-assistant',  labelKey: 'nav.aiAssistant'  },
  { path: '/about',         labelKey: 'nav.about'        },
]

// ── Pagination ───────────────────────────────────────────────────
export const DEFAULT_PAGE_SIZE = 12

// ── Storage keys ─────────────────────────────────────────────────
export const STORAGE_KEYS = {
  LANGUAGE: 'vor_language',
  CHAT_HISTORY: 'vor_chat_history',
}

// ── API base ─────────────────────────────────────────────────────
export const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1'
