import express from 'express'
import * as ctrl from '../controllers/helpline.controller.js'

const router = express.Router()

/**
 * Helplines REST API
 *
 * GET    /api/v1/helplines              List (search, category, isTollFree, paginate)
 * GET    /api/v1/helplines/categories   All helpline categories
 * GET    /api/v1/helplines/:id          Get by ID
 * POST   /api/v1/helplines              Create
 * PUT    /api/v1/helplines/:id          Update
 * DELETE /api/v1/helplines/:id          Soft delete
 */

router.get('/categories', ctrl.getCategories)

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
