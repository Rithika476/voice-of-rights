/**
 * ai.service.js — Proxies chat requests to Python AI module.
 * Full implementation added in AI Assistant module phase.
 */

export const getChatResponse = async ({ message, language, history }) => {
  // TODO: POST to process.env.AI_MODULE_URL/chat with axios
  return { reply: 'AI response placeholder', language }
}
