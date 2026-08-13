import express from 'express'
import asyncHandler from '../utils/asyncHandler.js'
import { aiRateLimiter } from '../middleware/rateLimiter.js'
import { handleChat } from '../controllers/ai.controller.js'

const router = express.Router()

// POST /api/v1/ai/chat  (rate limited)
router.post('/chat', aiRateLimiter, asyncHandler(handleChat))

export default router
