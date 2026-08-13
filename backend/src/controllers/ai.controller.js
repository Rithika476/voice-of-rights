import { sendSuccess, sendError } from '../utils/apiResponse.js'

/**
 * AI Controller scaffold.
 * Proxies chat requests to the Python FastAPI AI module.
 * Full implementation added in AI Assistant module phase.
 */

export const handleChat = async (req, res) => {
  const { message, language = 'en', history = [] } = req.body

  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return sendError(res, 'Message is required.', 400)
  }

  // TODO: delegate to ai.service.js which calls Python AI module
  sendSuccess(res, {
    reply: 'AI Assistant endpoint is ready. Implementation coming in Phase 5.',
    language,
  }, 'AI chat endpoint ready')
}
