import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiChevronDown } from 'react-icons/hi2'
import { cn } from '@/utils/helpers'

export function AccordionItem({ title, children, defaultOpen = false }) {
 const [isOpen, setIsOpen] = useState(defaultOpen)

 return (
  <div className="border-b border-secondary-100">
   <button
    onClick={() => setIsOpen(!isOpen)}
    className="w-full flex items-center justify-between py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
    aria-expanded={isOpen}
   >
    <span className="font-medium text-gray-900">{title}</span>
    <HiChevronDown className={cn('w-5 h-5 text-secondary-400 transition-transform duration-200', isOpen && 'rotate-180')} />
   </button>
   <AnimatePresence>
    {isOpen && (
     <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="overflow-hidden"
     >
      <div className="pb-4 text-sm text-secondary-500 leading-relaxed">
       {children}
      </div>
     </motion.div>
    )}
   </AnimatePresence>
  </div>
 )
}

export default function Accordion({ children, className }) {
 return <div className={cn('divide-y divide-secondary-100', className)}>{children}</div>
}
