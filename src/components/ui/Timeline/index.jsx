import React from 'react'
import { cn } from '@/utils/helpers'

export default function Timeline({ steps = [], className }) {
 return (
  <div className={cn('space-y-0', className)}>
   {steps.map((step, i) => (
    <div key={i} className="flex gap-3">
     <div className="flex flex-col items-center">
      <div className={cn('w-3 h-3 rounded-full border-2', step.completed ? 'bg-primary-500 border-primary-500' : 'bg-white border-secondary-300')} />
      {i < steps.length - 1 && <div className="w-0.5 h-8 bg-secondary-200" />}
     </div>
     <div className={cn('pb-6', i === steps.length - 1 && 'pb-0')}>
      <p className={cn('text-sm font-medium', step.completed ? 'text-gray-900' : 'text-secondary-400')}>{step.label}</p>
      {step.date && <p className="text-xs text-secondary-500">{step.date}</p>}
      {step.description && <p className="text-xs text-secondary-400 mt-0.5">{step.description}</p>}
     </div>
    </div>
   ))}
  </div>
 )
}
