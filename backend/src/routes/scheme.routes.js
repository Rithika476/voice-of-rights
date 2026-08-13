import express from 'express'
import * as ctrl from '../controllers/scheme.controller.js'

const router = express.Router()

/**
 * Government Schemes REST API
 *
 * GET    /api/v1/schemes                    List (search, type, category, state, paginate)
 * GET    /api/v1/schemes/categories          All scheme categories
 * GET    /api/v1/schemes/states              All states with schemes
 * GET    /api/v1/schemes/slug/:slug          Get by slug
 * GET    /api/v1/schemes/:id                 Get by ID
 * POST   /api/v1/schemes                    Create
 * PUT    /api/v1/schemes/:id                 Update
 * DELETE /api/v1/schemes/:id                 Soft delete
 */

router.get('/categories', ctrl.getCategories)
router.get('/states',     ctrl.getStates)
router.get('/slug/:slug', ctrl.getBySlug)

router
  .route('/')
  .get(ctrl.getAll)
  .post(ctrl.create)

router
  .route('/:id')
  .get(ctrl.getById)
  .put(ctrl.update)
  .delete(ctrl.remove)

export default router
