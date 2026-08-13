import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import { generateChatResponse } from '../services/geminiChatService.js';

/**
 * POST /api/v1/chat
 * Body: { message: string, history: array, language: string }
 */
export const handleChat = asyncHandler(async (req, res) => {
  const { message, history, language } = req.body;

  if (!message || typeof message !== 'string') {
    return sendError(res, 'Message is required and must be a string.', 400);
  }

  try {
    const reply = await generateChatResponse(message, history || [], language || 'en');
    
    return res.status(200).json({ success: true, reply });
  } catch (error) {
    return sendError(res, error.message || 'Failed to process chat', 500);
  }
});
