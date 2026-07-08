import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/helpers'

export default function ProgressBar({ value = 0, max = 100, size = 'md', color = 'primary', showLabel = false, className }) {
 const percentage = Math.min(100, Math.max(0, (value / max) * 100))
 const sizes = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' }
 const colors = {
  primary: 'bg-primary-500',
  success: 'bg-success-500',
  warning: 'bg-warning-500',
  danger: 'bg-danger-500',
  info: 'bg-info-500',
 }

 return (
  <div className={cn('w-full', className)}>
   <div className={cn('w-full bg-secondary-100 rounded-full overflow-hidden', sizes[size])}>
    <motion.div
     initial={{ width: 0 }}
     animate={{ width: `${percentage}%` }}
     transition={{ duration: 0.8, ease: 'easeOut' }}
     className={cn('h-full rounded-full', colors[color])}
    />
   </div>
   {showLabel && (
    <p className="mt-1.5 text-xs text-secondary-500 text-right">{Math.round(percentage)}%</p>
   )}
  </div>
 )
}
