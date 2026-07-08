import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/helpers'

export default function Tabs({ tabs, defaultIndex = 0, onChange, className }) {
 const [activeIndex, setActiveIndex] = useState(defaultIndex)

 const handleClick = (index) => {
  setActiveIndex(index)
  if (onChange) onChange(index)
 }

 return (
  <div className={className}>
   <div className="flex border-b border-secondary-100" role="tablist">
    {tabs.map((tab, index) => (
     <button
      key={index}
      role="tab"
      aria-selected={index === activeIndex}
      onClick={() => handleClick(index)}
      className={cn(
       'relative px-4 sm:px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
       index === activeIndex
        ? 'text-primary-600'
        : 'text-secondary-500 hover:text-secondary-700:text-secondary-300'
      )}
     >
      {tab.label}
      {tab.count !== undefined && (
       <span className={cn('ml-2 px-2 py-0.5 rounded-full text-xs', index === activeIndex ? 'bg-primary-50 text-primary-600' : 'bg-secondary-100 text-secondary-500')}>
        {tab.count}
       </span>
      )}
      {index === activeIndex && (
       <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500" />
      )}
     </button>
    ))}
   </div>
   <div className="pt-6" role="tabpanel">
    {tabs[activeIndex]?.content}
   </div>
  </div>
 )
}
