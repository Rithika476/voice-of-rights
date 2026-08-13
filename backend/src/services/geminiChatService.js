import { GoogleGenAI } from '@google/genai';
import { getSystemPrompt } from '../prompts/systemPrompt.js';
import { retrieveKnowledge } from './knowledgeRetrievalService.js';
import config from '../config/env.js';

let ai = null;
const initAI = () => {
  if (!ai) {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is missing.');
    }
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return ai;
};

/**
 * Handles the AI chat module using Gemini SDK
 * @param {string} message - Current user message
 * @param {Array} history - Array of previous messages [{role: 'user' | 'model', parts: [{text: '...'}]}]
 * @param {string} language - Language code (e.g., 'en', 'ta')
 * @returns {Promise<string>} Assistant reply
 */
export const generateChatResponse = async (message, history = [], language = 'en') => {
  const client = initAI();
  const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

  let systemPrompt = getSystemPrompt(language);

  try {
    const contextData = await retrieveKnowledge(message);
    
    if (contextData) {
      systemPrompt += `\n\nPROJECT KNOWLEDGE FROM MONGODB:\n${contextData}\n\nInstructions:\n1. Use the project knowledge as the primary source whenever relevant.\n2. Expand the answer using your own knowledge when it improves the explanation.\n3. Do not repeat information.\n4. Do not invent project records.\n5. If project information conflicts with general knowledge, prioritize project information.\n6. Mention emergency helplines whenever the situation involves violence, abuse or immediate danger.\n7. Keep answers concise, structured and user-friendly.`;
    }

    let contents = [];
    
    if (history && history.length > 0) {
      contents = history.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.parts?.[0]?.text || msg.text || '' }]
      }));
    }

    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    let resultText = '';
    try {
      const response = await client.models.generateContent({
        model: modelName,
        contents: contents,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        }
      });
      resultText = response.text?.trim();
    } catch (apiError) {
      console.warn(`Quota exceeded or error for ${modelName}, falling back to gemini-3.1-flash-lite...`);
      const response = await client.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: contents,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        }
      });
      resultText = response.text?.trim();
    }

    if (!resultText) {
      throw new Error('Empty response received from Gemini API');
    }

    return resultText;
  } catch (error) {
    console.error('Gemini Chat Error:', error.message || error);
    throw new Error('Failed to generate AI response. Please try again later.');
  }
};
