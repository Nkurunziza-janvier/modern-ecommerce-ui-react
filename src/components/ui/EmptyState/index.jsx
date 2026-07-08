import React from 'react'
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'

export default function EmptyState({ icon: Icon, title, description, action, className }) {
 return (
  <motion.div
   initial={{ opacity: 0, y: 20 }}
   animate={{ opacity: 1, y: 0 }}
   className={`flex flex-col items-center justify-center py-16 px-4 text-center ${className || ''}`}
  >
   {Icon && (
    <div className="w-20 h-20 rounded-2xl bg-secondary-100 flex items-center justify-center mb-6">
     <Icon className="w-10 h-10 text-secondary-400" />
    </div>
   )}
   <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
   {description && (
    <p className="text-secondary-500 max-w-md mb-8">{description}</p>
   )}
   {action && (
    <Button onClick={action.onClick} variant={action.variant || 'primary'} size={action.size || 'lg'}>
     {action.label}
    </Button>
   )}
  </motion.div>
 )
}
