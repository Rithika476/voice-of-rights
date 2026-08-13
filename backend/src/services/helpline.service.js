import Helpline from '../models/Helpline.model.js'
import AppError from '../utils/AppError.js'
import { paginate, buildTextSearchFilter, buildSortFromQuery } from '../utils/queryHelper.js'

// ── GET ALL ───────────────────────────────────────────────────────
export const findAllHelplines = async (queryParams = {}) => {
  const { search, category, isTollFree, isNational, page, limit, sort, isActive = true } = queryParams

  const filter = {}
  if (isActive !== 'all') filter.isActive = isActive !== false
  if (category)  filter.category  = category
  if (isTollFree !== undefined) filter.isTollFree = isTollFree === 'true'
  if (isNational !== undefined) filter.isNational = isNational === 'true'

  const searchFilter = buildTextSearchFilter(search)
  const finalFilter  = { ...filter, ...searchFilter }

  const sortStr = search
    ? { score: { $meta: 'textScore' } }
    : buildSortFromQuery(sort, 'order')

  return paginate(Helpline, finalFilter, { page, limit, sort: sortStr })
}

// ── GET BY ID ─────────────────────────────────────────────────────
export const findById = async (id) => {
  const helpline = await Helpline.findById(id).lean()
  if (!helpline) throw AppError.notFound('Helpline')
  return helpline
}

// ── GET CATEGORIES ────────────────────────────────────────────────
export const getCategories = async () => {
  return Helpline.distinct('category', { isActive: true })
}

// ── CREATE ────────────────────────────────────────────────────────
export const create = async (data) => {
  const helpline = await Helpline.create(data)
  return helpline.toObject()
}

// ── UPDATE ────────────────────────────────────────────────────────
export const update = async (id, data) => {
  const helpline = await Helpline.findByIdAndUpdate(
    id,
    { $set: data },
    { new: true, runValidators: true }
  ).lean()
  if (!helpline) throw AppError.notFound('Helpline')
  return helpline
}

// ── DELETE (soft) ─────────────────────────────────────────────────
export const remove = async (id) => {
  const helpline = await Helpline.findByIdAndUpdate(
    id,
    { $set: { isActive: false } },
    { new: true }
  ).lean()
  if (!helpline) throw AppError.notFound('Helpline')
  return helpline
}

// ── HARD DELETE ───────────────────────────────────────────────────
export const hardDelete = async (id) => {
  const result = await Helpline.findByIdAndDelete(id)
  if (!result) throw AppError.notFound('Helpline')
  return { deleted: true, id }
}
