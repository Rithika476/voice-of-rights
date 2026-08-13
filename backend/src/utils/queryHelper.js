/**
 * queryHelper.js — Reusable pagination, filtering, and sorting utilities.
 *
 * Used by all service modules to avoid repetition.
 */

/**
 * paginate — Executes a Mongoose query with pagination and returns
 *            the data array alongside pagination metadata.
 *
 * @param {mongoose.Model}  Model
 * @param {object}          filter     - Mongoose query filter
 * @param {object}          options
 * @param {number}          options.page   - 1-indexed page number
 * @param {number}          options.limit  - Items per page
 * @param {string}          options.sort   - Sort string (e.g. '-createdAt', 'title')
 * @param {string}          options.select - Fields to include/exclude
 * @param {object}          options.populate - Populate config
 * @returns {{ data, total, page, limit, totalPages }}
 */
export const paginate = async (Model, filter, options = {}) => {
  const page  = Math.max(1, parseInt(options.page  ?? 1,  10))
  const limit = Math.min(100, Math.max(1, parseInt(options.limit ?? 10, 10)))
  const sort  = options.sort   ?? '-createdAt'
  const skip  = (page - 1) * limit

  let query = Model.find(filter).sort(sort).skip(skip).limit(limit)

  if (options.select)   query = query.select(options.select)
  if (options.populate) query = query.populate(options.populate)

  const [data, total] = await Promise.all([
    query.lean(),
    Model.countDocuments(filter),
  ])

  return {
    data,
    total,
    page,
    limit,
    totalPages:  Math.ceil(total / limit),
    hasNextPage: page < Math.ceil(total / limit),
    hasPrevPage: page > 1,
  }
}

/**
 * buildTextSearchFilter — Returns a $text search filter if query is non-empty.
 * Falls back to empty object if no query (returns all documents).
 *
 * @param {string} searchQuery
 * @returns {object} filter
 */
export const buildTextSearchFilter = (searchQuery) => {
  if (!searchQuery || searchQuery.trim().length < 2) return {}
  return { $text: { $search: searchQuery.trim() } }
}

/**
 * buildSortFromQuery — Converts URL sort param to Mongoose sort string.
 * Accepts:  'title', '-title', 'createdAt', '-createdAt'
 * Sanitizes against injection (only allows alphanumeric + _ + - prefix).
 *
 * @param {string} sortParam
 * @param {string} defaultSort
 * @returns {string}
 */
export const buildSortFromQuery = (sortParam, defaultSort = '-createdAt') => {
  if (!sortParam) return defaultSort
  // Allow optional leading '-' followed by word chars only
  const sanitized = String(sortParam).match(/^-?[\w]+$/)?.[0]
  return sanitized ?? defaultSort
}
