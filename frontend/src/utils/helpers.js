/**
 * helpers.js — Generic utility functions for Voice of Rights.
 */

/**
 * Truncate a string to a maximum length, appending "..." if trimmed.
 * @param {string} str
 * @param {number} maxLength
 */
export const truncate = (str, maxLength = 120) => {
  if (!str || str.length <= maxLength) return str
  return `${str.slice(0, maxLength).trimEnd()}...`
}

/**
 * Debounce a function call.
 * @param {Function} fn
 * @param {number}   delay - milliseconds
 */
export const debounce = (fn, delay = 300) => {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

/**
 * Capitalize the first letter of a string.
 * @param {string} str
 */
export const capitalize = (str) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : ''

/**
 * Format a phone number for display (adds spaces every 5 digits).
 * @param {string} number
 */
export const formatPhone = (number) =>
  number ? number.replace(/(\d{5})(\d+)/, '$1 $2') : number

/**
 * Generate a URL-friendly slug from a string.
 * @param {string} str
 */
export const slugify = (str) =>
  str
    ? str
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '')
    : ''

/**
 * Check if a value is empty (null, undefined, empty string/array/object).
 * @param {*} value
 */
export const isEmpty = (value) => {
  if (value === null || value === undefined) return true
  if (typeof value === 'string') return value.trim().length === 0
  if (Array.isArray(value)) return value.length === 0
  if (typeof value === 'object') return Object.keys(value).length === 0
  return false
}
