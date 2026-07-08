import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiChevronDown } from 'react-icons/hi2'
import { useOutsideClick } from '@/hooks/useOutsideClick'
import { cn } from '@/utils/helpers'

export default function Dropdown({ trigger, children, align = 'left', className }) {
 const [isOpen, setIsOpen] = useState(false)
 const ref = useOutsideClick(() => setIsOpen(false))

 return (
  <div ref={ref} className="relative inline-block">
   <button
    onClick={() => setIsOpen(!isOpen)}
    className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
    aria-expanded={isOpen}
    aria-haspopup="true"
   >
    {trigger}
    <HiChevronDown className={cn('w-4 h-4 transition-transform', isOpen && 'rotate-180')} />
   </button>
   <AnimatePresence>
    {isOpen && (
     <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.95 }}
      transition={{ duration: 0.15 }}
      className={cn(
       'absolute top-full mt-2 min-w-[200px] bg-white rounded-xl border border-secondary-100 shadow-xl z-40 py-2',
       align === 'right' ? 'right-0' : 'left-0',
       className
      )}
      role="menu"
     >
      {children}
     </motion.div>
    )}
   </AnimatePresence>
  </div>
 )
}

export function DropdownItem({ children, onClick, icon, danger }) {
 return (
  <button
   onClick={onClick}
   className={cn(
    'w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
    danger ? 'text-danger-600 hover:bg-danger-50:bg-danger-900/20' : 'text-secondary-700 hover:bg-secondary-50:bg-secondary-800'
   )}
   role="menuitem"
  >
   {icon && <span className="text-lg">{icon}</span>}
   {children}
  </button>
 )
}

export function DropdownDivider() {
 return <div className="my-1 border-t border-secondary-100" />
}
