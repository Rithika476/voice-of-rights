import asyncHandler from '../utils/asyncHandler.js'
import { sendSuccess, sendCreated, sendPaginated, sendNoContent } from '../utils/apiResponse.js'
import * as legalRightService from '../services/legalRight.service.js'

/**
 * GET /api/v1/legal-rights
 * Query params: ?search=, ?category=, ?language=, ?page=, ?limit=, ?sort=, ?isActive=
 */
export const getAll = asyncHandler(async (req, res) => {
  const result = await legalRightService.findAllLegalRights(req.query)
  return sendPaginated(res, result.data, result.total, result.page, result.limit, 'Legal rights retrieved')
})

/**
 * GET /api/v1/legal-rights/categories
 */
export const getCategories = asyncHandler(async (req, res) => {
  const categories = await legalRightService.getCategories()
  return sendSuccess(res, categories, 'Categories retrieved')
})

/**
 * GET /api/v1/legal-rights/slug/:slug
 */
export const getBySlug = asyncHandler(async (req, res) => {
  const right = await legalRightService.findBySlug(req.params.slug)
  return sendSuccess(res, right, 'Legal right retrieved')
})

/**
 * GET /api/v1/legal-rights/:id
 */
export const getById = asyncHandler(async (req, res) => {
  const right = await legalRightService.findById(req.params.id)
  return sendSuccess(res, right, 'Legal right retrieved')
})

/**
 * POST /api/v1/legal-rights
 */
export const create = asyncHandler(async (req, res) => {
  const right = await legalRightService.create(req.body)
  return sendCreated(res, right, 'Legal right created')
})

/**
 * PUT /api/v1/legal-rights/:id
 */
export const update = asyncHandler(async (req, res) => {
  const right = await legalRightService.update(req.params.id, req.body)
  return sendSuccess(res, right, 'Legal right updated')
})

/**
 * DELETE /api/v1/legal-rights/:id
 * Soft delete by default. Pass ?hard=true for permanent deletion.
 */
export const remove = asyncHandler(async (req, res) => {
  if (req.query.hard === 'true') {
    await legalRightService.hardDelete(req.params.id)
    return sendNoContent(res)
  }
  const right = await legalRightService.remove(req.params.id)
  return sendSuccess(res, right, 'Legal right deactivated')
})
