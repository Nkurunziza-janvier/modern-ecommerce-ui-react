import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { HiArrowLeft } from 'react-icons/hi2'
import Badge from '@/components/ui/Badge'

export default function OrderDetails() {
 const { id } = useParams()

 return (
  <div className="space-y-6">
   <Link to="/account/orders" className="inline-flex items-center gap-2 text-sm text-secondary-500 hover:text-primary-500"><HiArrowLeft className="w-4 h-4" /> Back to Orders</Link>
   <div className="flex items-center justify-between">
    <h2 className="text-2xl font-bold text-gray-900">{id}</h2>
    <Badge variant="success">Delivered</Badge>
   </div>

   <div className="p-6 rounded-2xl bg-white border border-secondary-100 space-y-4">
    <h3 className="font-semibold text-gray-900">Order Timeline</h3>
    <div className="space-y-4">
     {[{label: 'Order Placed', date: 'Mar 15, 2026', completed: true}, {label: 'Payment Confirmed', date: 'Mar 15, 2026', completed: true}, {label: 'Processing', date: 'Mar 16, 2026', completed: true}, {label: 'Shipped', date: 'Mar 17, 2026', completed: true}, {label: 'Delivered', date: 'Mar 19, 2026', completed: true}].map((step, i) => (
      <div key={i} className="flex gap-3">
       <div className="flex flex-col items-center">
        <div className={`w-3 h-3 rounded-full ${step.completed ? 'bg-success-500' : 'bg-secondary-200'}`} />
        {i < 4 && <div className="w-0.5 h-8 bg-secondary-200" />}
       </div>
       <div>
        <p className="text-sm font-medium text-gray-900">{step.label}</p>
        <p className="text-xs text-secondary-500">{step.date}</p>
       </div>
      </div>
     ))}
    </div>
   </div>

   <div className="p-6 rounded-2xl bg-white border border-secondary-100 space-y-4">
    <h3 className="font-semibold text-gray-900">Order Items</h3>
    {[1, 2].map(i => (
     <div key={i} className="flex items-center gap-4 py-3 border-b border-secondary-100 last:border-0">
      <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80" alt="" className="w-16 h-16 rounded-lg object-cover" />
      <div className="flex-1">
       <p className="text-sm font-medium text-gray-900">Premium Wireless Headphones</p>
       <p className="text-xs text-secondary-500">Qty: 1</p>
      </div>
      <p className="text-sm font-semibold">$299.99</p>
     </div>
    ))}
    <div className="border-t border-secondary-100 pt-4 space-y-1">
     <div className="flex justify-between text-sm"><span className="text-secondary-500">Subtotal</span><span>$299.99</span></div>
     <div className="flex justify-between text-sm"><span className="text-secondary-500">Shipping</span><span className="text-success-600">Free</span></div>
     <div className="flex justify-between font-semibold text-base"><span>Total</span><span>$299.99</span></div>
    </div>
   </div>
  </div>
 )
}
