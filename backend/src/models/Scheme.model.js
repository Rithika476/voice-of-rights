import mongoose from 'mongoose'

// ── Sub-schemas ──────────────────────────────────────────────────
const faqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true, maxlength: 500 },
    answer:   { type: String, required: true, trim: true, maxlength: 2000 },
  },
  { _id: true }
)

// ── Main Schema ──────────────────────────────────────────────────
const schemeSchema = new mongoose.Schema(
  {
    slug: {
      type:      String,
      required:  [true, 'Slug is required'],
      unique:    true,
      lowercase: true,
      trim:      true,
    },

    name: {
      type:      String,
      required:  [true, 'Scheme name is required'],
      trim:      true,
      minlength: [5, 'Name must be at least 5 characters'],
      maxlength: [200, 'Name must be under 200 characters'],
    },

    shortName: {
      type:  String,
      trim:  true,
      maxlength: 50,
    },

    description: {
      type:      String,
      required:  [true, 'Description is required'],
      trim:      true,
      maxlength: [2000, 'Description must be under 2000 characters'],
    },

    type: {
      type:     String,
      required: [true, 'Scheme type is required'],
      enum: {
        values:  ['Central', 'State'],
        message: '{VALUE} must be Central or State',
      },
    },

    state: {
      type:    String,
      default: null,
      trim:    true,
    },

    category: {
      type: String,
      enum: [
        'Financial Assistance',
        'Education',
        'Health',
        'Housing',
        'Employment',
        'Safety & Protection',
        'Legal Aid',
        'Social Security',
      ],
      required: [true, 'Category is required'],
    },

    eligibility:       { type: [String], default: [] },
    benefits:          { type: [String], default: [] },
    requiredDocuments: { type: [String], default: [] },
    applicationProcess:{ type: [String], default: [] },
    keyFacts:          { type: [String], default: [] },
    faqs:              { type: [faqSchema], default: [] },

    officialWebsite: { type: String, default: null, trim: true },
    applyLink:       { type: String, default: null, trim: true },
    ministry:        { type: String, trim: true, default: null },

    icon:     { type: String, default: 'FileText', trim: true },
    color:    { type: String, default: '#2563EB', match: [/^#[0-9A-Fa-f]{6}$/, 'Invalid hex color'] },
    language: { type: String, default: 'en', enum: ['en', 'ta', 'hi', 'te', 'kn', 'ml'] },
    isActive: { type: Boolean, default: true },
    order:    { type: Number, default: 0 },
  },
  {
    timestamps: true,
    collection: 'government_schemes',
    toJSON:     { virtuals: true },
    toObject:   { virtuals: true },
  }
)

// ── Virtuals ─────────────────────────────────────────────────────
schemeSchema.virtual('isStateScheme').get(function () {
  return this.type === 'State'
})

schemeSchema.virtual('eligibilityCount').get(function () {
  return this.eligibility?.length ?? 0
})

// ── Indexes ───────────────────────────────────────────────────────
schemeSchema.index({ type: 1, category: 1 })
schemeSchema.index({ isActive: 1, order: 1 })
schemeSchema.index({ state: 1 })
schemeSchema.index(
  { name: 'text', description: 'text', shortName: 'text' },
  { weights: { name: 10, shortName: 8, description: 3 }, name: 'schemes_text_index' }
)

// ── Pre-save ──────────────────────────────────────────────────────
schemeSchema.pre('save', function (next) {
  if (this.isNew && !this.slug && this.name) {
    this.slug = this.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  }
  // State schemes must have a state
  if (this.type === 'State' && !this.state) {
    return next(new Error('State schemes must specify a state.'))
  }
  next()
})

const Scheme = mongoose.model('Scheme', schemeSchema)
export default Scheme
