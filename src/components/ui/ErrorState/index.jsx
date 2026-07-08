import React from 'react'
import { motion } from 'framer-motion'
import { HiExclamationTriangle } from 'react-icons/hi2'
import Button from '@/components/ui/Button'

export default function ErrorState({ title = 'Something went wrong', description = 'An unexpected error occurred. Please try again.', onRetry }) {
 return (
  <motion.div
   initial={{ opacity: 0, scale: 0.95 }}
   animate={{ opacity: 1, scale: 1 }}
   className="flex flex-col items-center justify-center py-16 px-4 text-center"
  >
   <div className="w-20 h-20 rounded-2xl bg-danger-50 flex items-center justify-center mb-6">
    <HiExclamationTriangle className="w-10 h-10 text-danger-500" />
   </div>
   <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
   <p className="text-secondary-500 max-w-md mb-8">{description}</p>
   {onRetry && (
    <Button variant="primary" onClick={onRetry}>Try Again</Button>
   )}
  </motion.div>
 )
}
