import express from 'express'
import * as ctrl from '../controllers/faq.controller.js'

const router = express.Router()

/**
 * FAQs REST API
 *
 * GET    /api/v1/faqs              List (search, category, tags, paginate)
 * GET    /api/v1/faqs/categories   All categories
 * GET    /api/v1/faqs/tags         All tags
 * GET    /api/v1/faqs/:id          Get by ID (increments view count)
 * POST   /api/v1/faqs              Create
 * PUT    /api/v1/faqs/:id          Update
 * DELETE /api/v1/faqs/:id          Soft delete
 */

router.get('/categories', ctrl.getCategories)
router.get('/tags',       ctrl.getTags)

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
