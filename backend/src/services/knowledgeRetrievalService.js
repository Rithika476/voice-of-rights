import LegalRight from '../models/LegalRight.model.js';
import Scheme from '../models/Scheme.model.js';
import Helpline from '../models/Helpline.model.js';
import FAQ from '../models/FAQ.model.js';

/**
 * Clean up the user query by removing stop words and common phrases
 * to create a better search pattern.
 */
const extractKeywords = (query) => {
  const stopWords = ['what', 'is', 'are', 'the', 'how', 'to', 'can', 'i', 'get', 'for', 'a', 'an', 'in', 'of', 'about', 'my', 'me', 'tell', 'available'];
  const words = query.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(/\s+/);
  return words.filter(w => w.length > 2 && !stopWords.includes(w));
};

/**
 * Searches MongoDB for relevant project knowledge
 * @param {string} query - The user's question
 * @returns {Promise<string>} - Formatted string of retrieved context
 */
export const retrieveKnowledge = async (query) => {
  try {
    const keywords = extractKeywords(query);
    
    if (keywords.length === 0) {
      return '';
    }

    const regexPattern = new RegExp(keywords.join('|'), 'i');

    const [rights, schemes, helplines, faqs] = await Promise.all([
      LegalRight.find(
        { $or: [{ title: regexPattern }, { description: regexPattern }, { category: regexPattern }] },
        'title description category rightsExplained keyFacts'
      ).lean().limit(2),
      
      Scheme.find(
        { $or: [{ name: regexPattern }, { description: regexPattern }, { category: regexPattern }] },
        'name description category eligibility benefits'
      ).lean().limit(2),
      
      Helpline.find(
        { $or: [{ name: regexPattern }, { category: regexPattern }] },
        'name number description category'
      ).lean().limit(2),
      
      FAQ.find(
        { $or: [{ question: regexPattern }, { answer: regexPattern }, { category: regexPattern }] },
        'question answer category'
      ).lean().limit(2)
    ]);

    let contextBlocks = [];

    if (rights.length > 0) {
      contextBlocks.push('### LEGAL RIGHTS:');
      rights.forEach(r => {
        contextBlocks.push(`- Title: ${r.title}\n  Category: ${r.category}\n  Description: ${r.description}\n  Rights: ${r.rightsExplained?.join(', ') || ''}`);
      });
    }

    if (schemes.length > 0) {
      contextBlocks.push('### GOVERNMENT SCHEMES:');
      schemes.forEach(s => {
        contextBlocks.push(`- Name: ${s.name}\n  Category: ${s.category}\n  Description: ${s.description}\n  Eligibility: ${s.eligibility?.join(', ') || ''}\n  Benefits: ${s.benefits?.join(', ') || ''}`);
      });
    }

    if (helplines.length > 0) {
      contextBlocks.push('### HELPLINES:');
      helplines.forEach(h => {
        contextBlocks.push(`- Name: ${h.name} | Number: ${h.number} | Category: ${h.category}\n  Description: ${h.description}`);
      });
    }

    if (faqs.length > 0) {
      contextBlocks.push('### FAQs:');
      faqs.forEach(f => {
        contextBlocks.push(`- Q: ${f.question}\n  A: ${f.answer}`);
      });
    }

    return contextBlocks.join('\n\n');
  } catch (error) {
    console.error('Knowledge Retrieval Error:', error);
    return '';
  }
};
