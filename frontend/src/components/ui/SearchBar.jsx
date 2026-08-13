import React, { useRef } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@utils'

/**
 * SearchBar — Responsive search input with clear button.
 *
 * @param {string}   value       - Controlled value
 * @param {Function} onChange    - onChange handler
 * @param {Function} onClear     - Called when X is clicked
 * @param {string}   placeholder
 * @param {string}   size        - 'sm' | 'md' | 'lg'
 */
function SearchBar({
  value       = '',
  onChange,
  onClear,
  placeholder = 'Search...',
  size        = 'md',
  className,
  ...props
}) {
  const inputRef = useRef(null)

  const sizeClasses = {
    sm: 'py-2 pl-9 pr-8 text-sm',
    md: 'py-3 pl-10 pr-10 text-sm',
    lg: 'py-4 pl-12 pr-10 text-base',
  }

  const iconSizes = { sm: 15, md: 16, lg: 18 }

  const handleClear = () => {
    onClear?.()
    inputRef.current?.focus()
  }

  return (
    <div className={cn('relative w-full', className)}>
      {/* Search icon */}
      <Search
        size={iconSizes[size]}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none"
      />

      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={cn(
          'input-base',
          sizeClasses[size] ?? sizeClasses.md
        )}
        autoComplete="off"
        spellCheck="false"
        {...props}
      />

      {/* Clear button */}
      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2
                     text-neutral-500 hover:text-white transition-colors"
          aria-label="Clear search"
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
}

export default SearchBar
