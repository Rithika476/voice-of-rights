import React from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@utils'

/**
 * Button — Primary reusable button component.
 *
 * Variants: primary | secondary | outline | ghost | danger
 * Sizes:    sm | md | lg | xl
 */
const Button = React.forwardRef(function Button(
  {
    children,
    variant  = 'primary',
    size     = 'md',
    loading  = false,
    disabled = false,
    leftIcon,
    rightIcon,
    className,
    ...props
  },
  ref
) {
  const base = 'btn'

  const variantMap = {
    primary:   'btn-primary',
    secondary: 'btn-secondary',
    outline:   'btn-outline',
    ghost:     'btn-ghost',
    danger:    'btn-danger',
  }

  const sizeMap = {
    sm: 'btn-sm',
    md: 'btn-md',
    lg: 'btn-lg',
    xl: 'btn-xl',
  }

  return (
    <button
      ref={ref}
      className={cn(
        base,
        variantMap[variant] ?? variantMap.primary,
        sizeMap[size]       ?? sizeMap.md,
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Loader2 size={16} className="animate-spin" />
      ) : leftIcon ? (
        <span className="shrink-0">{leftIcon}</span>
      ) : null}

      {children}

      {!loading && rightIcon && (
        <span className="shrink-0">{rightIcon}</span>
      )}
    </button>
  )
})

export default Button
