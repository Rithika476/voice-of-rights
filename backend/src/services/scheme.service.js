import Scheme from '../models/Scheme.model.js'
import AppError from '../utils/AppError.js'
import { paginate, buildTextSearchFilter, buildSortFromQuery } from '../utils/queryHelper.js'

// ── GET ALL ───────────────────────────────────────────────────────
export const findAllSchemes = async (queryParams = {}) => {
  const { search, type, category, state, page, limit, sort, isActive = true } = queryParams

  const filter = {}
  if (isActive !== 'all') filter.isActive = isActive !== false
  if (type)     filter.type     = type
  if (category) filter.category = category
  if (state)    filter.state    = new RegExp(state, 'i')

  const searchFilter = buildTextSearchFilter(search)
  const finalFilter  = { ...filter, ...searchFilter }

  const sortStr = search
    ? { score: { $meta: 'textScore' } }
    : buildSortFromQuery(sort, 'order')

  return paginate(Scheme, finalFilter, { page, limit, sort: sortStr })
}

// ── GET BY SLUG ───────────────────────────────────────────────────
export const findBySlug = async (slug) => {
  const scheme = await Scheme.findOne({ slug: slug.toLowerCase(), isActive: true }).lean()
  if (!scheme) throw AppError.notFound(`Scheme with slug "${slug}"`)
  return scheme
}

// ── GET BY ID ─────────────────────────────────────────────────────
export const findById = async (id) => {
  const scheme = await Scheme.findById(id).lean()
  if (!scheme) throw AppError.notFound('Scheme')
  return scheme
}

// ── GET CATEGORIES ────────────────────────────────────────────────
export const getCategories = async () => {
  return Scheme.distinct('category', { isActive: true })
}

// ── GET STATES ────────────────────────────────────────────────────
export const getStates = async () => {
  return Scheme.distinct('state', { type: 'State', isActive: true, state: { $ne: null } })
}

// ── CREATE ────────────────────────────────────────────────────────
export const create = async (data) => {
  const scheme = await Scheme.create(data)
  return scheme.toObject()
}

// ── UPDATE ────────────────────────────────────────────────────────
export const update = async (id, data) => {
  const scheme = await Scheme.findByIdAndUpdate(
    id,
    { $set: data },
    { new: true, runValidators: true }
  ).lean()
  if (!scheme) throw AppError.notFound('Scheme')
  return scheme
}

// ── DELETE (soft) ─────────────────────────────────────────────────
export const remove = async (id) => {
  const scheme = await Scheme.findByIdAndUpdate(
    id,
    { $set: { isActive: false } },
    { new: true }
  ).lean()
  if (!scheme) throw AppError.notFound('Scheme')
  return scheme
}

// ── HARD DELETE ───────────────────────────────────────────────────
export const hardDelete = async (id) => {
  const result = await Scheme.findByIdAndDelete(id)
  if (!result) throw AppError.notFound('Scheme')
  return { deleted: true, id }
}
