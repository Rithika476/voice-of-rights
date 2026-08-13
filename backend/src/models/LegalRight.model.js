import mongoose from 'mongoose'

// ── Sub-schemas ──────────────────────────────────────────────────
const faqSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, 'FAQ question is required'],
      trim: true,
      maxlength: [500, 'FAQ question must be under 500 characters'],
    },
    answer: {
      type: String,
      required: [true, 'FAQ answer is required'],
      trim: true,
      maxlength: [2000, 'FAQ answer must be under 2000 characters'],
    },
  },
  { _id: true }
)

const officialResourceSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    url:   { type: String, required: true, trim: true },
  },
  { _id: false }
)

// ── Main Schema ──────────────────────────────────────────────────
const legalRightSchema = new mongoose.Schema(
  {
    slug: {
      type:      String,
      required:  [true, 'Slug is required'],
      unique:    true,
      lowercase: true,
      trim:      true,
      match:     [/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'],
    },

    category: {
      type:     String,
      required: [true, 'Category is required'],
      enum: {
        values: [
          'Domestic Violence',
          'Workplace Rights',
          'Property Rights',
          'Marriage & Divorce',
          'Dowry Laws',
          'Cyber Safety',
          'Sexual Harassment',
          'Legal Aid',
          'Reproductive Rights',
          'Child Protection',
        ],
        message: '{VALUE} is not a valid category',
      },
    },

    title: {
      type:      String,
      required:  [true, 'Title is required'],
      trim:      true,
      minlength: [5, 'Title must be at least 5 characters'],
      maxlength: [150, 'Title must be under 150 characters'],
    },

    description: {
      type:      String,
      required:  [true, 'Description is required'],
      trim:      true,
      maxlength: [1000, 'Description must be under 1000 characters'],
    },

    rightsExplained: {
      type:    [String],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 20,
        message:   'Maximum 20 rights points allowed',
      },
    },

    keyFacts: {
      type:    [String],
      default: [],
    },

    faqs:              { type: [faqSchema],             default: [] },
    relatedActs:       { type: [String],                default: [] },
    officialResources: { type: [officialResourceSchema], default: [] },

    icon:     { type: String, default: 'Scale',          trim: true },
    color:    { type: String, default: '#7C3AED',        match: [/^#[0-9A-Fa-f]{6}$/, 'Invalid hex color'] },
    language: { type: String, default: 'en',             enum: ['en', 'ta', 'hi', 'te', 'kn', 'ml'] },
    isActive: { type: Boolean, default: true },
    order:    { type: Number, default: 0 },
  },
  {
    timestamps:  true,
    collection:  'legal_rights',
    toJSON:      { virtuals: true },
    toObject:    { virtuals: true },
  }
)

// ── Virtuals ─────────────────────────────────────────────────────
legalRightSchema.virtual('faqCount').get(function () {
  return this.faqs?.length ?? 0
})

legalRightSchema.virtual('hasOfficialResources').get(function () {
  return (this.officialResources?.length ?? 0) > 0
})

// ── Indexes ───────────────────────────────────────────────────────
legalRightSchema.index({ category: 1 })
legalRightSchema.index({ isActive: 1, order: 1 })
legalRightSchema.index({ title: 'text', description: 'text', rightsExplained: 'text' }, {
  weights: { title: 10, description: 5, rightsExplained: 1 },
  name: 'legal_rights_text_index',
})

// ── Pre-save ──────────────────────────────────────────────────────
legalRightSchema.pre('save', function (next) {
  // Auto-generate slug from title if not provided
  if (this.isNew && !this.slug && this.title) {
    this.slug = this.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  }
  next()
})

const LegalRight = mongoose.model('LegalRight', legalRightSchema)
export default LegalRight
