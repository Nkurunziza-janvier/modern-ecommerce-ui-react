import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/helpers'

const variants = {
 primary: 'bg-primary-500 text-white hover:bg-primary-600 shadow-primary-500/25',
 secondary: 'bg-secondary-100 text-secondary-900 hover:bg-secondary-200:bg-secondary-700',
 accent: 'bg-accent-500 text-white hover:bg-accent-600 shadow-accent-500/25',
 outline: 'border-2 border-primary-500 text-primary-500 hover:bg-primary-50:bg-primary-900/20',
 ghost: 'text-secondary-600 hover:bg-secondary-100:bg-secondary-800',
 danger: 'bg-danger-500 text-white hover:bg-danger-600 shadow-danger-500/25',
 success: 'bg-success-500 text-white hover:bg-success-600 shadow-success-500/25',
}

const sizes = {
 xs: 'px-3 py-1.5 text-xs',
 sm: 'px-4 py-2 text-sm',
 md: 'px-6 py-2.5 text-sm',
 lg: 'px-8 py-3 text-base',
 xl: 'px-10 py-4 text-lg',
 icon: 'p-2.5',
}

export default function Button({
 children,
 variant = 'primary',
 size = 'md',
 className,
 disabled,
 loading,
 icon,
 iconPosition = 'left',
 fullWidth,
 as: Component = 'button',
 ...props
}) {
 return (
  <motion.button
   whileHover={!disabled ? { scale: 1.01 } : {}}
   whileTap={!disabled ? { scale: 0.99 } : {}}
   className={cn(
    'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed',
    variants[variant],
    sizes[size],
    fullWidth && 'w-full',
    className
   )}
   disabled={disabled || loading}
   {...props}
  >
   {loading ? (
    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
   ) : icon && iconPosition === 'left' ? (
    <span className="text-lg">{icon}</span>
   ) : null}
   {children}
   {!loading && icon && iconPosition === 'right' ? (
    <span className="text-lg">{icon}</span>
   ) : null}
  </motion.button>
 )
}
