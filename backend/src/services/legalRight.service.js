import LegalRight from '../models/LegalRight.model.js'
import AppError from '../utils/AppError.js'
import { paginate, buildTextSearchFilter, buildSortFromQuery } from '../utils/queryHelper.js'

// ── GET ALL ───────────────────────────────────────────────────────
export const findAllLegalRights = async (queryParams = {}) => {
  const { search, category, language, page, limit, sort, isActive = true } = queryParams

  // Base filter
  const filter = {}
  if (isActive !== 'all') filter.isActive = isActive !== false

  // Category filter
  if (category) filter.category = category

  // Language filter
  if (language) filter.language = language

  // Text search (overrides default sort to relevance sort)
  const searchFilter = buildTextSearchFilter(search)
  const finalFilter  = { ...filter, ...searchFilter }

  const sortStr = search
    ? { score: { $meta: 'textScore' } }  // Sort by relevance when searching
    : buildSortFromQuery(sort, 'order')

  return paginate(LegalRight, finalFilter, { page, limit, sort: sortStr })
}

// ── GET BY SLUG ───────────────────────────────────────────────────
export const findBySlug = async (slug) => {
  const right = await LegalRight.findOne({ slug: slug.toLowerCase(), isActive: true }).lean()
  if (!right) throw AppError.notFound(`Legal right with slug "${slug}"`)
  return right
}

// ── GET BY ID ─────────────────────────────────────────────────────
export const findById = async (id) => {
  const right = await LegalRight.findById(id).lean()
  if (!right) throw AppError.notFound('Legal right')
  return right
}

// ── GET CATEGORIES ────────────────────────────────────────────────
export const getCategories = async () => {
  return LegalRight.distinct('category', { isActive: true })
}

// ── CREATE ────────────────────────────────────────────────────────
export const create = async (data) => {
  const right = await LegalRight.create(data)
  return right.toObject()
}

// ── UPDATE ────────────────────────────────────────────────────────
export const update = async (id, data) => {
  const right = await LegalRight.findByIdAndUpdate(
    id,
    { $set: data },
    { new: true, runValidators: true }
  ).lean()
  if (!right) throw AppError.notFound('Legal right')
  return right
}

// ── DELETE (soft delete) ──────────────────────────────────────────
export const remove = async (id) => {
  const right = await LegalRight.findByIdAndUpdate(
    id,
    { $set: { isActive: false } },
    { new: true }
  ).lean()
  if (!right) throw AppError.notFound('Legal right')
  return right
}

// ── HARD DELETE ───────────────────────────────────────────────────
export const hardDelete = async (id) => {
  const result = await LegalRight.findByIdAndDelete(id)
  if (!result) throw AppError.notFound('Legal right')
  return { deleted: true, id }
}
