import React from 'react'
import { cn } from '@/utils/helpers'

const variants = {
 primary: 'bg-primary-50 text-primary-700',
 secondary: 'bg-secondary-100 text-secondary-700',
 success: 'bg-success-50 text-success-700',
 danger: 'bg-danger-50 text-danger-700',
 warning: 'bg-warning-50 text-warning-700',
 info: 'bg-info-50 text-info-700',
 accent: 'bg-accent-50 text-accent-700',
}

const sizes = { sm: 'px-2 py-0.5 text-xs', md: 'px-2.5 py-1 text-xs', lg: 'px-3 py-1 text-sm' }

export default function Badge({ children, variant = 'primary', size = 'md', className, dot }) {
 return (
  <span className={cn('inline-flex items-center gap-1.5 font-medium rounded-full', variants[variant], sizes[size], className)}>
   {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
   {children}
  </span>
 )
}
