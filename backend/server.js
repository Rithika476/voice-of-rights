/**
 * server.js — Voice of Rights API entry point.
 *
 * Startup sequence:
 *   1. Load env variables from .env
 *   2. Validate config
 *   3. Connect to MongoDB
 *   4. Start HTTP server
 *
 * Shutdown sequence (SIGTERM / SIGINT):
 *   1. Stop accepting new connections
 *   2. Close existing connections (with timeout)
 *   3. Close MongoDB connection
 *   4. Exit cleanly
 */

import 'dotenv/config'
import http from 'http'
import app from './src/app.js'
import config from './src/config/env.js'
import connectDB, { disconnectDB } from './src/config/db.js'
import logger from './src/utils/logger.js'

// ── Create HTTP server separately (needed for graceful shutdown) ──
const server = http.createServer(app)

// ── Startup ───────────────────────────────────────────────────────
const startServer = async () => {
  try {
    // Step 1: Connect to MongoDB
    await connectDB()

    // Step 2: Start listening
    server.listen(config.port, () => {
      logger.info('══════════════════════════════════════════════════')
      logger.info('  🚀 Voice of Rights API — Server Started         ')
      logger.info('══════════════════════════════════════════════════')
      logger.info(`  URL:         http://localhost:${config.port}`)
      logger.info(`  Environment: ${config.nodeEnv}`)
      logger.info(`  Health:      http://localhost:${config.port}/api/v1/health`)
      logger.info('══════════════════════════════════════════════════')
    })
  } catch (err) {
    logger.error(`❌ Failed to start server: ${err.message}`)
    process.exit(1)
  }
}

// ── Graceful shutdown ─────────────────────────────────────────────
const gracefulShutdown = async (signal) => {
  logger.info(`\n[Shutdown] ${signal} received. Shutting down gracefully...`)

  // Step 1: Stop accepting new connections
  // Existing connections have 10s to complete
  server.close(async () => {
    logger.info('[Shutdown] HTTP server closed.')

    try {
      // Step 2: Close MongoDB connection
      await disconnectDB()
      logger.info('[Shutdown] All connections closed. Process exiting cleanly. 👋')
      process.exit(0)
    } catch (err) {
      logger.error(`[Shutdown] Error during cleanup: ${err.message}`)
      process.exit(1)
    }
  })

  // Force exit after 10s if graceful shutdown hangs
  setTimeout(() => {
    logger.error('[Shutdown] Forced exit after 10s timeout.')
    process.exit(1)
  }, 10_000).unref() // .unref() prevents the timer from keeping the event loop alive
}

// ── Process event handlers ────────────────────────────────────────

// SIGTERM: sent by process managers (Docker, PM2, Render) for clean shutdown
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'))

// SIGINT: Ctrl+C in terminal
process.on('SIGINT', () => gracefulShutdown('SIGINT'))

// Unhandled promise rejections — log and exit
process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Promise Rejection:', { reason, promise })
  // In production, exit so the process manager restarts with a clean state
  if (config.isProd) process.exit(1)
})

// Uncaught exceptions — always fatal
process.on('uncaughtException', (err) => {
  logger.error(`Uncaught Exception: ${err.message}`, { stack: err.stack })
  process.exit(1)
})

// ── Run ───────────────────────────────────────────────────────────
startServer()
