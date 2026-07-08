import React from 'react'
import Button from '@/components/ui/Button'

export default function Newsletter({ title = 'Stay in the Loop', description = 'Subscribe to get exclusive offers and updates.', className }) {
  return (
    <div className={`p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-primary-500 to-accent-500 text-white text-center ${className || ''}`}>
      <h3 className="text-2xl sm:text-3xl font-bold mb-3">{title}</h3>
      <p className="text-white/80 mb-8 max-w-md mx-auto">{description}</p>
      <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={e => e.preventDefault()}>
        <input type="email" placeholder="Enter your email" className="flex-1 px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:ring-2 focus:ring-white/50 outline-none" />
        <Button variant="secondary" size="lg" className="!bg-white !text-primary-600 hover:!bg-gray-100">Subscribe</Button>
      </form>
    </div>
  )
}
