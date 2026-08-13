import asyncHandler from '../utils/asyncHandler.js'
import { sendSuccess, sendCreated, sendPaginated, sendNoContent } from '../utils/apiResponse.js'
import * as schemeService from '../services/scheme.service.js'

/**
 * GET /api/v1/schemes
 * Query params: ?search=, ?type=Central|State, ?category=, ?state=, ?page=, ?limit=, ?sort=
 */
export const getAll = asyncHandler(async (req, res) => {
  const result = await schemeService.findAllSchemes(req.query)
  return sendPaginated(res, result.data, result.total, result.page, result.limit, 'Schemes retrieved')
})

/**
 * GET /api/v1/schemes/categories
 */
export const getCategories = asyncHandler(async (req, res) => {
  const categories = await schemeService.getCategories()
  return sendSuccess(res, categories, 'Scheme categories retrieved')
})

/**
 * GET /api/v1/schemes/states
 */
export const getStates = asyncHandler(async (req, res) => {
  const states = await schemeService.getStates()
  return sendSuccess(res, states, 'States with schemes retrieved')
})

/**
 * GET /api/v1/schemes/slug/:slug
 */
export const getBySlug = asyncHandler(async (req, res) => {
  const scheme = await schemeService.findBySlug(req.params.slug)
  return sendSuccess(res, scheme, 'Scheme retrieved')
})

/**
 * GET /api/v1/schemes/:id
 */
export const getById = asyncHandler(async (req, res) => {
  const scheme = await schemeService.findById(req.params.id)
  return sendSuccess(res, scheme, 'Scheme retrieved')
})

/**
 * POST /api/v1/schemes
 */
export const create = asyncHandler(async (req, res) => {
  const scheme = await schemeService.create(req.body)
  return sendCreated(res, scheme, 'Scheme created')
})

/**
 * PUT /api/v1/schemes/:id
 */
export const update = asyncHandler(async (req, res) => {
  const scheme = await schemeService.update(req.params.id, req.body)
  return sendSuccess(res, scheme, 'Scheme updated')
})

/**
 * DELETE /api/v1/schemes/:id
 */
export const remove = asyncHandler(async (req, res) => {
  if (req.query.hard === 'true') {
    await schemeService.hardDelete(req.params.id)
    return sendNoContent(res)
  }
  const scheme = await schemeService.remove(req.params.id)
  return sendSuccess(res, scheme, 'Scheme deactivated')
})
