/**
 * constants/index.js — Application-wide constants.
 */

// ── API ───────────────────────────────────────────────────────────
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1'

// ── Navigation ────────────────────────────────────────────────────
export const NAV_LINKS = [
  { path: '/',             label: 'nav.home',        icon: 'Home'         },
  { path: '/legal-rights', label: 'nav.legalRights', icon: 'Scale'        },
  { path: '/schemes',      label: 'nav.schemes',     icon: 'FileText'     },
  { path: '/helplines',    label: 'nav.helplines',   icon: 'Phone'        },
  { path: '/ai-assistant', label: 'nav.aiAssistant', icon: 'Bot'          },
  { path: '/about',        label: 'nav.about',       icon: 'Info'         },
]

// ── Supported Languages ───────────────────────────────────────────
export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English',   nativeLabel: 'English',  flag: '🇬🇧' },
  { code: 'ta', label: 'Tamil',     nativeLabel: 'தமிழ்',     flag: '🇮🇳' },
  { code: 'hi', label: 'Hindi',     nativeLabel: 'हिंदी',      flag: '🇮🇳' },
  { code: 'te', label: 'Telugu',    nativeLabel: 'తెలుగు',    flag: '🇮🇳' },
  { code: 'kn', label: 'Kannada',   nativeLabel: 'ಕನ್ನಡ',     flag: '🇮🇳' },
  { code: 'ml', label: 'Malayalam', nativeLabel: 'മലയാളം',    flag: '🇮🇳' },
]

// ── Legal Rights Categories ────────────────────────────────────────
export const LEGAL_CATEGORIES = [
  'Domestic Violence',
  'Workplace Rights',
  'Property Rights',
  'Marriage & Divorce',
  'Dowry Laws',
  'Cyber Safety',
  'Sexual Harassment',
  'Legal Aid',
  'Reproductive Rights',
  'Child Protection',
]

// ── Scheme Categories ─────────────────────────────────────────────
export const SCHEME_CATEGORIES = [
  'Financial Assistance',
  'Education',
  'Health',
  'Housing',
  'Employment',
  'Safety & Protection',
  'Legal Aid',
  'Social Security',
]

// ── Scheme Types ──────────────────────────────────────────────────
export const SCHEME_TYPES = ['Central', 'State']

// ── Helpline Categories ───────────────────────────────────────────
export const HELPLINE_CATEGORIES = [
  'Women', 'Police', 'Cyber Crime', 'Legal Aid',
  'One Stop Centre', 'NGO', 'Child', 'Other',
]

// ── FAQ Categories ────────────────────────────────────────────────
export const FAQ_CATEGORIES = [
  'Legal Rights', 'Government Schemes', 'Helplines',
  'Legal Aid', 'AI Assistant', 'General',
]

// ── Pagination Defaults ───────────────────────────────────────────
export const DEFAULT_PAGE_SIZE = 10

// ── Storage Keys ─────────────────────────────────────────────────
export const STORAGE_LANGUAGE_KEY = 'vor_language'
