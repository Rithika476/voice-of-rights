import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env vars
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

import { translateText, translateObject } from './geminiTranslationService.js';

async function runTests() {
  console.log('--- Testing translateText ---');
  const textEn = 'Hello, how can I help you today?';
  
  // Test translation to Hindi
  const textHi = await translateText(textEn, 'Hindi');
  console.log(`Original: ${textEn}`);
  console.log(`Translated (Hindi): ${textHi}`);

  // Test target language = English (should return original)
  const textEn2 = await translateText(textEn, 'English');
  console.log(`Translated (English): ${textEn2} (Should match original exactly)`);

  console.log('\n--- Testing translateObject ---');
  const sampleObject = {
    id: "60b9b3f3e1b9b30015f3b3a1",
    title: "Women Helpline Scheme",
    description: "A scheme to support women in distress.",
    slug: "women-helpline-scheme",
    isActive: true,
    contactInfo: {
      phone: "+91-9876543210",
      email: "support@voiceofrights.in",
      website: "https://voiceofrights.in"
    },
    benefits: [
      "Free legal aid",
      "Counseling services"
    ],
    updatedAt: "2026-07-30T22:24:08.000Z"
  };

  // Test object translation to Tamil
  const translatedObjTa = await translateObject(sampleObject, 'Tamil');
  console.log(`\nOriginal Object:`);
  console.log(JSON.stringify(sampleObject, null, 2));
  console.log(`\nTranslated Object (Tamil):`);
  console.log(JSON.stringify(translatedObjTa, null, 2));

  // Test caching (should be fast)
  console.log('\nTesting cache (should be very fast)...');
  const start = Date.now();
  await translateObject(sampleObject, 'Tamil');
  console.log(`Cache hit took ${Date.now() - start}ms`);

}

runTests().catch(console.error);
