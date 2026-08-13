import mongoose from 'mongoose'

const faqSchema = new mongoose.Schema(
  {
    question: {
      type:      String,
      required:  [true, 'Question is required'],
      trim:      true,
      minlength: [10, 'Question must be at least 10 characters'],
      maxlength: [500, 'Question must be under 500 characters'],
    },

    answer: {
      type:      String,
      required:  [true, 'Answer is required'],
      trim:      true,
      minlength: [20, 'Answer must be at least 20 characters'],
      maxlength: [3000, 'Answer must be under 3000 characters'],
    },

    category: {
      type:    String,
      enum:    ['Legal Rights', 'Government Schemes', 'Helplines', 'Legal Aid', 'AI Assistant', 'General'],
      default: 'General',
    },

    tags: {
      type:    [String],
      default: [],
    },

    relatedLinks: [
      {
        label: { type: String, required: true },
        url:   { type: String, required: true },
        _id:   false,
      },
    ],

    language: { type: String, default: 'en', enum: ['en', 'ta', 'hi', 'te', 'kn', 'ml'] },
    isActive: { type: Boolean, default: true },
    order:    { type: Number, default: 0 },
    views:    { type: Number, default: 0, min: 0 },
  },
  {
    timestamps:  true,
    collection:  'faqs',
    toJSON:      { virtuals: true },
    toObject:    { virtuals: true },
  }
)

// ── Virtual ───────────────────────────────────────────────────────
faqSchema.virtual('shortAnswer').get(function () {
  return this.answer?.slice(0, 120) + (this.answer?.length > 120 ? '…' : '')
})

// ── Indexes ───────────────────────────────────────────────────────
faqSchema.index({ category: 1, isActive: 1 })
faqSchema.index({ order: 1 })
faqSchema.index({ tags: 1 })
faqSchema.index(
  { question: 'text', answer: 'text', tags: 'text' },
  { weights: { question: 10, tags: 5, answer: 3 }, name: 'faqs_text_index' }
)

const FAQ = mongoose.model('FAQ', faqSchema)
export default FAQ
