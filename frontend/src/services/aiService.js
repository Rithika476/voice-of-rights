import api from './api'

/**
 * aiService — API calls for the AI Assistant module.
 *
 * The backend proxies this to the Python FastAPI AI module.
 */

/**
 * Send a chat message to the AI assistant.
 * @param {string} message  - The user's question
 * @param {string} language - BCP-47 language code (e.g., 'en', 'ta')
 * @param {Array}  history  - Previous messages for context (optional)
 */
export const sendChatMessage = ({ message, language = 'en', history = [] }) =>
  api
    .post('/ai/chat', { message, language, history })
    .then((res) => res.data)
