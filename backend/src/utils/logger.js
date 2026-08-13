import winston from 'winston'
import config from '../config/env.js'

/**
 * logger — Winston logger instance.
 *
 * Log levels (lowest to highest priority):
 *   error > warn > info > http > debug
 *
 * Development:  colored, human-readable console output (all levels)
 * Production:   structured JSON to console, info+ only
 *
 * Import this module everywhere instead of using console.log/console.error
 */

const { combine, timestamp, colorize, printf, json, errors } = winston.format

// ── Custom log level for HTTP requests (Morgan integration) ──────
const HTTP_LEVEL_PRIORITY = { error: 0, warn: 1, info: 2, http: 3, debug: 4 }

const devFormat = combine(
  errors({ stack: true }),
  colorize({ all: true }),
  timestamp({ format: 'HH:mm:ss' }),
  printf(({ level, message, timestamp: ts, stack }) =>
    stack
      ? `[${ts}] ${level}: ${message}\n${stack}`
      : `[${ts}] ${level}: ${message}`
  )
)

const prodFormat = combine(
  errors({ stack: true }),
  timestamp(),
  json()
)

const logger = winston.createLogger({
  levels:      HTTP_LEVEL_PRIORITY,
  level:       config.isDev ? 'debug' : 'info',
  format:      config.isDev ? devFormat : prodFormat,
  transports:  [new winston.transports.Console()],
  exitOnError: false,
})

export default logger
