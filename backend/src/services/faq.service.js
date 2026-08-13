import FAQ from '../models/FAQ.model.js'
import AppError from '../utils/AppError.js'
import { paginate, buildTextSearchFilter, buildSortFromQuery } from '../utils/queryHelper.js'

// ── GET ALL ───────────────────────────────────────────────────────
export const findAllFAQs = async (queryParams = {}) => {
  const { search, category, tags, page, limit, sort, isActive = true } = queryParams

  const filter = {}
  if (isActive !== 'all') filter.isActive = isActive !== false
  if (category) filter.category = category
  if (tags)     filter.tags     = { $in: Array.isArray(tags) ? tags : [tags] }

  const searchFilter = buildTextSearchFilter(search)
  const finalFilter  = { ...filter, ...searchFilter }

  const sortStr = search
    ? { score: { $meta: 'textScore' } }
    : buildSortFromQuery(sort, 'order')

  return paginate(FAQ, finalFilter, { page, limit, sort: sortStr })
}

// ── GET BY ID ─────────────────────────────────────────────────────
export const findById = async (id) => {
  const faq = await FAQ.findById(id).lean()
  if (!faq) throw AppError.notFound('FAQ')
  return faq
}

// ── GET CATEGORIES ────────────────────────────────────────────────
export const getCategories = async () => {
  return FAQ.distinct('category', { isActive: true })
}

// ── GET ALL TAGS ──────────────────────────────────────────────────
export const getAllTags = async () => {
  return FAQ.distinct('tags', { isActive: true })
}

// ── INCREMENT VIEWS ───────────────────────────────────────────────
export const incrementViews = async (id) => {
  return FAQ.findByIdAndUpdate(id, { $inc: { views: 1 } }, { new: true }).lean()
}

// ── CREATE ────────────────────────────────────────────────────────
export const create = async (data) => {
  const faq = await FAQ.create(data)
  return faq.toObject()
}

// ── UPDATE ────────────────────────────────────────────────────────
export const update = async (id, data) => {
  const faq = await FAQ.findByIdAndUpdate(
    id,
    { $set: data },
    { new: true, runValidators: true }
  ).lean()
  if (!faq) throw AppError.notFound('FAQ')
  return faq
}

// ── DELETE (soft) ─────────────────────────────────────────────────
export const remove = async (id) => {
  const faq = await FAQ.findByIdAndUpdate(
    id,
    { $set: { isActive: false } },
    { new: true }
  ).lean()
  if (!faq) throw AppError.notFound('FAQ')
  return faq
}

// ── HARD DELETE ───────────────────────────────────────────────────
export const hardDelete = async (id) => {
  const result = await FAQ.findByIdAndDelete(id)
  if (!result) throw AppError.notFound('FAQ')
  return { deleted: true, id }
}
