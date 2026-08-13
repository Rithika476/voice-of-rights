/**
 * utils/index.js — General utility functions.
 */

/**
 * cn — Conditional className builder (lightweight clsx alternative).
 * @param {...(string|boolean|null|undefined)} args
 * @returns {string}
 */
export function cn(...args) {
  return args.filter(Boolean).join(' ')
}

/**
 * truncate — Truncates text to maxLength characters, appending an ellipsis.
 * @param {string} text
 * @param {number} maxLength
 */
export function truncate(text, maxLength = 120) {
  if (!text || text.length <= maxLength) return text
  return text.slice(0, maxLength).trimEnd() + '…'
}

/**
 * slugify — Converts a string to a URL-safe slug.
 * @param {string} text
 */
export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/**
 * formatNumber — Formats a number with locale-aware separators.
 * @param {number} n
 */
export function formatNumber(n) {
  return new Intl.NumberFormat('en-IN').format(n)
}

/**
 * getInitials — Extracts up to 2 initials from a name string.
 * @param {string} name
 */
export function getInitials(name) {
  if (!name) return '?'
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')
}

/**
 * isValidObjectId — Checks if a string looks like a MongoDB ObjectId.
 * @param {string} id
 */
export function isValidObjectId(id) {
  return /^[a-f\d]{24}$/i.test(id)
}

/**
 * buildQueryString — Converts an object of params to a query string,
 * omitting null/undefined/empty values.
 * @param {object} params
 */
export function buildQueryString(params = {}) {
  const qs = Object.entries(params)
    .filter(([, v]) => v !== null && v !== undefined && v !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
  return qs ? `?${qs}` : ''
}
