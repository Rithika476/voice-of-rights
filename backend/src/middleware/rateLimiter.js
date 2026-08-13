import rateLimit from 'express-rate-limit'
import config from '../config/env.js'

/**
 * rateLimiter.js — Rate limiting middleware configurations.
 *
 * Two limiters:
 *   1. aiRateLimiter   — Strict limit on /api/v1/ai/chat
 *                        Prevents AI model abuse (Ollama is resource-intensive)
 *
 *   2. apiRateLimiter  — Broad limit on all /api/v1/* routes
 *                        Basic DDoS protection for data endpoints
 */

// ── Shared error response builder ────────────────────────────────
const rateLimitHandler = (req, res) => {
  res.status(429).json({
    success: false,
    message: 'Too many requests. Please wait a moment before trying again.',
    code: 'RATE_LIMITED',
    retryAfter: Math.ceil(config.rateLimitWindowMs / 1000),
  })
}

// ── AI Chat limiter — tight window ───────────────────────────────
// Default: 20 requests per 60 seconds per IP
export const aiRateLimiter = rateLimit({
  windowMs:        config.rateLimitWindowMs,
  max:             config.rateLimitMaxRequests,
  standardHeaders: 'draft-7',  // RateLimit-Policy header
  legacyHeaders:   false,
  handler:         rateLimitHandler,
  keyGenerator:    (req) => req.ip,
  skip:            (req) => req.method === 'OPTIONS',
})

// ── General API limiter — loose window ───────────────────────────
// 200 requests per minute per IP — stops scrapers and DDoS attempts
export const apiRateLimiter = rateLimit({
  windowMs:        60_000,
  max:             200,
  standardHeaders: 'draft-7',
  legacyHeaders:   false,
  handler:         rateLimitHandler,
  skip:            (req) => req.method === 'OPTIONS',
})
