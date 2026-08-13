import React, { useState, useRef } from 'react'
import { Globe, ChevronDown, Check } from 'lucide-react'
import { useLanguage } from '@context/LanguageContext'
import { useClickOutside } from '@hooks/useUtils'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@utils'

/**
 * LanguageSelector — Dropdown language picker.
 *
 * @param {string} variant - 'icon' (icon only) | 'full' (icon + label)
 */
function LanguageSelector({ variant = 'full', className }) {
  const { language, setLanguage, supportedLanguages } = useLanguage()
  const [open, setOpen] = useState(false)
  const ref  = useRef(null)

  useClickOutside(ref, () => setOpen(false))

  const current = supportedLanguages.find((l) => l.code === language)

  return (
    <div ref={ref} className={cn('relative', className)}>
      {/* Trigger */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl
                   text-neutral-400 hover:text-white
                   hover:bg-white/8 border border-transparent
                   hover:border-white/10 transition-all duration-200 text-sm"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <Globe size={15} className="shrink-0" />
        {variant === 'full' && (
          <span className="font-medium hidden sm:inline">
            {current?.nativeLabel ?? current?.label}
          </span>
        )}
        <ChevronDown
          size={13}
          className={cn('transition-transform duration-200', open && 'rotate-180')}
        />
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit={{    opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-48 z-50
                       bg-neutral-900 border border-white/10 rounded-xl
                       shadow-xl overflow-hidden py-1"
          >
            {supportedLanguages.map((lang) => (
              <li key={lang.code}>
                <button
                  role="option"
                  aria-selected={lang.code === language}
                  onClick={() => { setLanguage(lang.code); setOpen(false) }}
                  className={cn(
                    'w-full flex items-center justify-between gap-2 px-4 py-2.5 text-sm',
                    'hover:bg-white/8 transition-colors duration-150',
                    lang.code === language ? 'text-purple-300' : 'text-neutral-300'
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span>{lang.flag}</span>
                    <span className="font-medium">{lang.nativeLabel}</span>
                  </span>
                  {lang.code === language && (
                    <Check size={13} className="text-purple-400 shrink-0" />
                  )}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

export default LanguageSelector
