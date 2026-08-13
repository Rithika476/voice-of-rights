import Translation from '../models/Translation.model.js'
import AppError from '../utils/AppError.js'

// ── GET TRANSLATION ───────────────────────────────────────────────
export const findTranslation = async (contentType, contentId, language) => {
  const translation = await Translation.findOne({ contentType, contentId, language }).lean()
  if (!translation) {
    throw AppError.notFound(
      `Translation for ${contentType} in language "${language}"`
    )
  }
  return translation
}

// ── UPSERT TRANSLATION ────────────────────────────────────────────
// Creates if not exists, updates if exists (idempotent)
export const upsertTranslation = async ({ contentType, contentId, language, translatedData, translatedBy = 'manual' }) => {
  const translation = await Translation.findOneAndUpdate(
    { contentType, contentId, language },
    {
      $set: {
        translatedData,
        translatedBy,
        isVerified: false,   // Reset verification on update
      },
    },
    { new: true, upsert: true, runValidators: true }
  ).lean()
  return translation
}

// ── VERIFY TRANSLATION ────────────────────────────────────────────
export const verifyTranslation = async (id) => {
  const translation = await Translation.findByIdAndUpdate(
    id,
    { $set: { isVerified: true, verifiedAt: new Date() } },
    { new: true }
  ).lean()
  if (!translation) throw AppError.notFound('Translation')
  return translation
}

// ── GET ALL TRANSLATIONS FOR A CONTENT ───────────────────────────
export const findAllForContent = async (contentType, contentId) => {
  return Translation.find({ contentType, contentId }).lean()
}

// ── DELETE ────────────────────────────────────────────────────────
export const remove = async (id) => {
  const result = await Translation.findByIdAndDelete(id)
  if (!result) throw AppError.notFound('Translation')
  return { deleted: true, id }
}
