import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env vars from the backend root
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

async function testGemini() {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

    if (!apiKey) {
      console.error('Error: GEMINI_API_KEY is not defined in .env');
      process.exit(1);
    }

    const ai = new GoogleGenAI({ apiKey });

    console.log(`Connecting to Gemini using model: ${modelName}...`);
    
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: 'Reply with exactly: Gemini API Connected Successfully',
      });

      console.log('\n--- Gemini Response ---');
      console.log(response.text);
      console.log('-----------------------\n');
    } catch (generateError) {
      console.error('Error connecting to Gemini generateContent:', generateError);
      console.log('Fetching available models...');
      const models = await ai.models.list();
      const modelNames = [];
      for await (const m of models) {
        modelNames.push(m.name);
      }
      console.log('Available models:', modelNames);
    }
    
  } catch (error) {
    console.error('Error connecting to Gemini:', error);
  }
}

testGemini();
