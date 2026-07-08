import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { HiMagnifyingGlass } from 'react-icons/hi2'
import Button from '@/components/ui/Button'

export default function TrackOrder() {
 const [orderId, setOrderId] = useState('')
 const [email, setEmail] = useState('')

 const handleSubmit = (e) => { e.preventDefault() }

 return (
  <>
   <Helmet><title>Track Order - ShopPremium</title></Helmet>
   <section className="bg-secondary-50 border-b border-secondary-100">
    <div className="container-premium py-8">
     <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Track Your Order</h1>
     <p className="text-secondary-500 mt-2">Enter your order number and email to track your package</p>
    </div>
   </section>

   <div className="container-premium py-12">
    <div className="max-w-md mx-auto">
     <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-secondary-100 p-6 sm:p-8 space-y-4">
      <div>
       <label className="block text-sm font-medium text-gray-700 mb-1.5">Order Number</label>
       <input type="text" value={orderId} onChange={e => setOrderId(e.target.value)} placeholder="ORD-2026001" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
      </div>
      <div>
       <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
       <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
      </div>
      <Button type="submit" fullWidth icon={<HiMagnifyingGlass className="w-5 h-5" />}>Track Order</Button>
     </form>
    </div>
   </div>
  </>
 )
}
