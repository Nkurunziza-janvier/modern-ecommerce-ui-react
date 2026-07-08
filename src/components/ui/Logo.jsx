import React from 'react'
import { cn } from '@/utils/helpers'

export default function Logo({ className, iconOnly = false, size = 'md' }) {
  const sizes = {
    sm: { icon: 28, text: 'text-lg' },
    md: { icon: 32, text: 'text-xl' },
    lg: { icon: 40, text: 'text-2xl' },
  }
  const { icon: iconSize, text: textSize } = sizes[size]

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <img
        src="/TPebG.jpg"
        alt="ShopPremium"
        width={iconSize}
        height={iconSize}
        className="flex-shrink-0 rounded-lg object-cover"
      />
      {!iconOnly && (
        <span className={cn('font-bold text-gray-900 dark:text-white', textSize)}>ShopPremium</span>
      )}
    </div>
  )
}
