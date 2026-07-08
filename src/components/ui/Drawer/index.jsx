import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiXMark } from 'react-icons/hi2'

export default function Drawer({ isOpen, onClose, title, children, side = 'right', size = 'md' }) {
 useEffect(() => {
  if (isOpen) {
   document.body.style.overflow = 'hidden'
  } else {
   document.body.style.overflow = ''
  }
  return () => { document.body.style.overflow = '' }
 }, [isOpen])

 useEffect(() => {
  const handleEsc = (e) => { if (e.key === 'Escape') onClose() }
  if (isOpen) window.addEventListener('keydown', handleEsc)
  return () => window.removeEventListener('keydown', handleEsc)
 }, [isOpen, onClose])

 const sizes = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg', xl: 'max-w-xl', full: 'max-w-full' }
 const isLeft = side === 'left'
 const slideFrom = isLeft ? { x: '-100%' } : { x: '100%' }

 return (
  <AnimatePresence>
   {isOpen && (
    <div className="fixed inset-0 z-50">
     <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
     />
     <motion.div
      initial={slideFrom}
      animate={{ x: 0 }}
      exit={slideFrom}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className={`fixed ${isLeft ? 'left-0' : 'right-0'} top-0 bottom-0 w-full ${sizes[size]} bg-white shadow-2xl flex flex-col`}
      role="dialog"
      aria-modal="true"
     >
      {title && (
       <div className="flex items-center justify-between p-4 sm:p-6 border-b border-secondary-100">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary-100:bg-secondary-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2" aria-label="Close drawer">
         <HiXMark className="w-5 h-5" />
        </button>
       </div>
      )}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
       {children}
      </div>
     </motion.div>
    </div>
   )}
  </AnimatePresence>
 )
}
