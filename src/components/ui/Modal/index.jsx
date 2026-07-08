import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiXMark } from 'react-icons/hi2'

export default function Modal({ isOpen, onClose, title, children, size = 'md', showClose = true }) {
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

 const sizes = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl', full: 'max-w-[95vw]' }

 return (
  <AnimatePresence>
   {isOpen && (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
     <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
     />
     <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 20 }}
      transition={{ type: 'spring', duration: 0.5 }}
      className={`relative w-full ${sizes[size]} bg-white rounded-2xl shadow-2xl max-h-[85vh] overflow-y-auto`}
      role="dialog"
      aria-modal="true"
     >
      {title && (
       <div className="flex items-center justify-between p-6 border-b border-secondary-100">
        <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
        {showClose && (
         <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary-100:bg-secondary-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2" aria-label="Close modal">
          <HiXMark className="w-5 h-5" />
         </button>
        )}
       </div>
      )}
      <div className={title ? 'p-6' : 'p-6'}>
       {children}
      </div>
     </motion.div>
    </div>
   )}
  </AnimatePresence>
 )
}
