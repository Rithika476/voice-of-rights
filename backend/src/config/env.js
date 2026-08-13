/**
 * env.js — Centralized, validated environment configuration.
 *
 * All application code reads config values from this module, NOT directly
 * from process.env. This provides:
 *   - A single source of truth for all env variables
 *   - Type coercion (strings → numbers, booleans)
 *   - Startup validation with clear error messages for missing vars
 *   - Intellisense-friendly named exports
 */

// ── Validation helper ────────────────────────────────────────────
const required = (key) => {
  const value = process.env[key]
  if (!value || value.trim() === '') {
    throw new Error(`[Config] Missing required environment variable: ${key}`)
  }
  return value.trim()
}

const optional = (key, defaultValue) => {
  const value = process.env[key]
  return value !== undefined && value.trim() !== '' ? value.trim() : defaultValue
}

const optionalInt = (key, defaultValue) => {
  const value = process.env[key]
  const parsed = parseInt(value, 10)
  return Number.isNaN(parsed) ? defaultValue : parsed
}

// ── Config object ────────────────────────────────────────────────
const config = {
  // ── Server ─────────────────────────────────────────────────────
  port:    optionalInt('PORT', 5000),
  nodeEnv: optional('NODE_ENV', 'development'),
  isDev:   optional('NODE_ENV', 'development') === 'development',
  isProd:  optional('NODE_ENV', 'development') === 'production',

  // ── MongoDB ────────────────────────────────────────────────────
  mongoUri: optional('MONGO_URI', 'mongodb://127.0.0.1:27017/voice_of_rights'),

  // ── AI Module ──────────────────────────────────────────────────
  aiModuleUrl: optional('AI_MODULE_URL', 'http://localhost:8000'),

  // ── CORS ───────────────────────────────────────────────────────
  corsOrigins: optional('CORS_ORIGINS', 'http://localhost:5173,http://localhost:4173')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),

  // ── Rate Limiting ──────────────────────────────────────────────
  rateLimitWindowMs:     optionalInt('RATE_LIMIT_WINDOW_MS', 60_000),
  rateLimitMaxRequests:  optionalInt('RATE_LIMIT_MAX_REQUESTS', 20),

  // ── Logging ────────────────────────────────────────────────────
  logLevel: optional('LOG_LEVEL', 'debug'),
}

// ── Production guard ─────────────────────────────────────────────
// Add required() calls here for vars that MUST exist in production
if (config.isProd) {
  // Example: required('MONGO_URI')  — uncomment when deploying
}

export default config
