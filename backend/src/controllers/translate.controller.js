import { translateObject } from '../services/geminiTranslationService.js';

export const translateData = async (req, res, next) => {
  try {
    const { targetLanguage, data } = req.body;
    
    if (!targetLanguage || data === undefined) {
      return res.status(400).json({ 
        status: 'fail', 
        message: 'targetLanguage and data are required in the request body.' 
      });
    }

    if (targetLanguage === 'en' || targetLanguage.toLowerCase() === 'english') {
      return res.status(200).json({
        success: true,
        data: data
      });
    }

    const langMap = {
      hi: 'Hindi',
      ta: 'Tamil',
      te: 'Telugu',
      kn: 'Kannada',
      ml: 'Malayalam'
    };

    const fullLangName = langMap[targetLanguage] || targetLanguage;

    // Use the existing geminiTranslationService.js
    // This service handles deep recursion, caching, and returns original on failure
    const translatedData = await translateObject(data, fullLangName);

    return res.status(200).json({
      success: true,
      data: translatedData
    });

  } catch (error) {
    console.error('Translate API Error:', error);
    // If Gemini is unavailable or returns an error, return the original English object with HTTP 200
    return res.status(200).json({
      success: false,
      data: req.body.data
    });
  }
};
