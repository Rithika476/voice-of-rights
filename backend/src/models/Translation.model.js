import mongoose from 'mongoose'

/**
 * Translation — stores translated versions of content documents.
 *
 * Architecture:
 *   Each Translation document holds the translated fields for ONE
 *   content document in ONE language. The source language is always 'en'.
 *
 *   Example: LegalRight "domestic-violence" in Tamil
 *   {
 *     contentType: 'legal_right',
 *     contentId:   ObjectId("..."),
 *     language:    'ta',
 *     translatedData: {
 *       title: 'குடும்ப வன்முறையிலிருந்து பாதுகாப்பு',
 *       description: '...',
 *       ...
 *     }
 *   }
 */
const translationSchema = new mongoose.Schema(
  {
    contentType: {
      type:     String,
      required: [true, 'Content type is required'],
      enum: {
        values:  ['legal_right', 'scheme', 'helpline', 'faq'],
        message: '{VALUE} is not a valid content type',
      },
    },

    contentId: {
      type:     mongoose.Schema.Types.ObjectId,
      required: [true, 'Content ID is required'],
      refPath:  'contentType',  // Dynamic population based on contentType
    },

    language: {
      type:     String,
      required: [true, 'Language is required'],
      enum: {
        values:  ['ta', 'hi', 'te', 'kn', 'ml'],
        message: '{VALUE} is not a supported language. English is the source language.',
      },
    },

    // Flexible translated fields — varies by content type
    translatedData: {
      type:     mongoose.Schema.Types.Mixed,
      required: [true, 'Translated data is required'],
    },

    // Quality metadata
    translatedBy: {
      type: String,
      enum: ['bhashini', 'libretranslate', 'manual', 'ai'],
      default: 'manual',
    },

    isVerified: { type: Boolean, default: false },
    verifiedAt: { type: Date, default: null },
  },
  {
    timestamps:  true,
    collection:  'translations',
    toJSON:      { virtuals: true },
    toObject:    { virtuals: true },
  }
)

// ── Compound unique index: one translation per (content, language) ─
translationSchema.index({ contentId: 1, language: 1 }, { unique: true })
translationSchema.index({ contentType: 1, language: 1 })
translationSchema.index({ isVerified: 1 })

const Translation = mongoose.model('Translation', translationSchema)
export default Translation
