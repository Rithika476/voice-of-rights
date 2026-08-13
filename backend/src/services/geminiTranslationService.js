import { GoogleGenAI } from '@google/genai';

let ai = null;
const initAI = () => {
  if (!ai) {
    if (!process.env.GEMINI_API_KEY) {
      console.warn('GEMINI_API_KEY is missing. Translations will fallback to original.');
      return null;
    }
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return ai;
};

const objectCache = new Map();

export const translateObject = async (object, targetLanguage) => {
  if (!object) return object;
  if (targetLanguage.toLowerCase().startsWith('en')) return object;

  const objectString = JSON.stringify(object);
  const cacheKey = `${targetLanguage}:${objectString}`;
  if (objectCache.has(cacheKey)) return JSON.parse(objectCache.get(cacheKey));

  const client = initAI();
  if (!client) return object;

  const modelName = 'gemini-3.5-flash-lite';
  const fallbackModel = 'gemini-3.1-flash-lite';

  const prompt = `Translate the following JSON object to ${targetLanguage}. 
Translate all user-visible string values. 
Do NOT translate JSON keys. 
Do NOT translate strings that represent: ids, slugs, phone numbers, URLs, emails, booleans, numbers, or dates.
Maintain the exact same JSON structure (arrays, nested objects, etc.).
Return ONLY valid JSON without any markdown formatting like \`\`\`json.

JSON:
${objectString}`;

  try {
    let resultText = '';
    try {
      const response = await client.models.generateContent({
        model: modelName,
        contents: prompt,
      });
      resultText = response.text.trim();
    } catch (apiError) {
      console.warn(`Quota exceeded for ${modelName}, falling back to ${fallbackModel}...`);
      const response = await client.models.generateContent({
        model: fallbackModel,
        contents: prompt,
      });
      resultText = response.text.trim();
    }
    
    // Safely extract JSON block
    const jsonMatch = resultText.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      resultText = jsonMatch[1].trim();
    } else {
      resultText = resultText.replace(/^```json\n?/, '').replace(/\n?```$/, '').trim();
      const firstBracket = resultText.search(/[[{]/);
      const lastBracket = resultText.search(/[\]}][^\]}]*$/);
      if (firstBracket !== -1 && lastBracket !== -1) {
        resultText = resultText.substring(firstBracket, lastBracket + 1);
      }
    }

    const translatedObject = JSON.parse(resultText);
    objectCache.set(cacheKey, JSON.stringify(translatedObject));
    return translatedObject;
  } catch (error) {
    console.error(`Translation Error (object):`, error.message || error);
    return object; // return original object on failure
  }
};
