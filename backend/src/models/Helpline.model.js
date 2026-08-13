import mongoose from 'mongoose'

const helplineSchema = new mongoose.Schema(
  {
    name: {
      type:      String,
      required:  [true, 'Helpline name is required'],
      trim:      true,
      maxlength: [150, 'Name must be under 150 characters'],
    },

    number: {
      type:     String,
      required: [true, 'Helpline number is required'],
      trim:     true,
      validate: {
        validator: (v) => /^[0-9 +-]{3,20}$/.test(v),
        message:   'Please provide a valid helpline number',
      },
    },

    description: {
      type:      String,
      required:  [true, 'Description is required'],
      trim:      true,
      maxlength: [1000, 'Description must be under 1000 characters'],
    },

    category: {
      type:     String,
      required: [true, 'Category is required'],
      enum: {
        values: ['Women', 'Police', 'Cyber Crime', 'Legal Aid', 'One Stop Centre', 'NGO', 'Child', 'Other'],
        message: '{VALUE} is not a valid category',
      },
    },

    availability:       { type: String, default: '24×7', trim: true },
    languageCoverage:   { type: String, default: 'All India', trim: true },
    officialWebsite:    { type: String, default: null, trim: true },
    whoCanCall:         { type: String, default: 'Anyone', trim: true },
    servicesCovered: { type: [String], default: [] },

    isTollFree: { type: Boolean, default: true },
    isNational:  { type: Boolean, default: true },

    icon:     { type: String, default: 'Phone', trim: true },
    color:    { type: String, default: '#DC2626', match: [/^#[0-9A-Fa-f]{6}$/, 'Invalid hex color'] },
    isActive: { type: Boolean, default: true },
    order:    { type: Number, default: 0 },
  },
  {
    timestamps:  true,
    collection:  'helplines',
    toJSON:      { virtuals: true },
    toObject:    { virtuals: true },
  }
)

// ── Virtual ───────────────────────────────────────────────────────
helplineSchema.virtual('displayNumber').get(function () {
  return this.number.replace(/\s+/g, '')
})

// ── Indexes ───────────────────────────────────────────────────────
helplineSchema.index({ category: 1 })
helplineSchema.index({ isActive: 1, order: 1 })
helplineSchema.index({ number: 1 }, { unique: true })
helplineSchema.index(
  { name: 'text', description: 'text' },
  { weights: { name: 10, description: 3 }, name: 'helplines_text_index' }
)

const Helpline = mongoose.model('Helpline', helplineSchema)
export default Helpline
