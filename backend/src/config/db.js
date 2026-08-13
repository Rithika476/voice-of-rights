import mongoose from 'mongoose'
import logger from '../utils/logger.js'
import config from '../config/env.js'

/**
 * connectDB — Establishes and manages a Mongoose connection to MongoDB.
 *
 * Features:
 *   - Configurable connection options (timeouts, pool size)
 *   - Lifecycle event listeners (disconnect, reconnect, error)
 *   - Returns the connection instance for potential reuse
 *
 * Called once at server startup. Subsequent reconnections are
 * handled automatically by Mongoose.
 */
const connectDB = async () => {
  // ── Mongoose global settings ────────────────────────────────
  // Disable buffering: throw immediately if connection is lost
  // instead of queuing operations indefinitely
  mongoose.set('bufferCommands', false)

  // Suppress deprecation warnings in logs
  mongoose.set('strictQuery', true)

  const connectionOptions = {
    // ── Timeouts ───────────────────────────────────────────────
    serverSelectionTimeoutMS: 5_000,   // Give up after 5s if no server found
    socketTimeoutMS:          45_000,  // Close idle sockets after 45s
    connectTimeoutMS:         10_000,  // TCP connection timeout

    // ── Connection pool ────────────────────────────────────────
    // Mongoose default pool = 5. Increase for higher concurrency.
    maxPoolSize: 10,
    minPoolSize: 2,

    // ── Heartbeat ─────────────────────────────────────────────
    // Detect broken connections faster
    heartbeatFrequencyMS: 10_000,
  }

  try {
    const conn = await mongoose.connect(config.mongoUri, connectionOptions)

    logger.info(`✅ MongoDB connected — host: ${conn.connection.host}, db: ${conn.connection.name}`)
    logger.info(`   Pool: min=${connectionOptions.minPoolSize}, max=${connectionOptions.maxPoolSize}`)

    return conn
  } catch (err) {
    logger.error(`❌ MongoDB connection failed: ${err.message}`)
    throw err // Rethrow — server.js handles process.exit
  }
}

// ── Connection lifecycle event listeners ─────────────────────────
// Registered once at module level (not inside the function)
// so they survive reconnection cycles.

mongoose.connection.on('disconnected', () => {
  logger.warn('⚠️  MongoDB disconnected. Mongoose will attempt to reconnect...')
})

mongoose.connection.on('reconnected', () => {
  logger.info('🔄 MongoDB reconnected successfully.')
})

mongoose.connection.on('error', (err) => {
  logger.error(`MongoDB connection error: ${err.message}`)
})

mongoose.connection.on('close', () => {
  logger.info('MongoDB connection closed.')
})

/**
 * disconnectDB — Gracefully closes the MongoDB connection.
 * Called during server shutdown (SIGTERM/SIGINT).
 */
export const disconnectDB = async () => {
  await mongoose.connection.close()
  logger.info('🔌 MongoDB connection closed gracefully.')
}

export default connectDB
