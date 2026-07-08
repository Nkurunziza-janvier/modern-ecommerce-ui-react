import React from 'react'
import { cn } from '@/utils/helpers'

const sizes = {
 xs: 'w-6 h-6 text-xs',
 sm: 'w-8 h-8 text-sm',
 md: 'w-10 h-10 text-base',
 lg: 'w-12 h-12 text-lg',
 xl: 'w-16 h-16 text-xl',
 '2xl': 'w-20 h-20 text-2xl',
}

export default function Avatar({ src, alt = '', name, size = 'md', className, status }) {
 const initials = name
  ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  : '?'

 return (
  <div className={cn('relative inline-flex shrink-0', className)}>
   {src ? (
    <img
     src={src}
     alt={alt || name || 'Avatar'}
     className={cn('rounded-full object-cover', sizes[size])}
    />
   ) : (
    <div className={cn('rounded-full bg-gradient-to-br from-primary-400 to-accent-500 flex items-center justify-center text-white font-semibold', sizes[size])}>
     {initials}
    </div>
   )}
   {status && (
    <span
     className={cn(
      'absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white',
      status === 'online' && 'bg-success-500',
      status === 'away' && 'bg-warning-500',
      status === 'busy' && 'bg-danger-500'
     )}
    />
   )}
  </div>
 )
}
