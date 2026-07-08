import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { HiStar } from 'react-icons/hi2'
import { cn } from '@/utils/helpers'

export default function Rating({ value = 0, count, size = 'sm', interactive = false, onChange, showValue = true }) {
 const [hovered, setHovered] = useState(0)

 const sizes = { xs: 'w-3.5 h-3.5', sm: 'w-4 h-4', md: 'w-5 h-5', lg: 'w-6 h-6' }

 const handleClick = (index) => {
  if (interactive && onChange) onChange(index)
 }

 return (
  <div className="inline-flex items-center gap-1.5">
   <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((star) => {
     const filled = star <= (hovered || value)
     const half = !filled && star - 0.5 <= value
     return (
      <button
       key={star}
       type="button"
       disabled={!interactive}
       onClick={() => handleClick(star)}
       onMouseEnter={() => interactive && setHovered(star)}
       onMouseLeave={() => interactive && setHovered(0)}
       className={cn('transition-colors', interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default', 'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 rounded-sm')}
       aria-label={`${star} star${star > 1 ? 's' : ''}`}
      >
       <HiStar
        className={cn(
         'transition-all duration-150',
         sizes[size],
         filled ? 'text-warning-400' : 'text-secondary-200'
        )}
       />
      </button>
     )
    })}
   </div>
   {showValue && (
    <span className="text-sm font-medium text-secondary-500">
     {value.toFixed(1)}
     {count && <span className="text-secondary-400"> ({count.toLocaleString()})</span>}
    </span>
   )}
  </div>
 )
}
