import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { HiCheck, HiCreditCard, HiLockClosed } from 'react-icons/hi2'
import { useCart } from '@/contexts/CartContext'
import Button from '@/components/ui/Button'
import Breadcrumb from '@/components/ui/Breadcrumb'
import { checkoutSchema } from '@/utils/validation'

const steps = ['Shipping', 'Payment', 'Review']

export default function Checkout() {
 const navigate = useNavigate()
 const { items, subtotal, clearCart } = useCart()
 const [step, setStep] = useState(0)
 const [shippingMethod, setShippingMethod] = useState('free')

 const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(checkoutSchema),
 })

 const onSubmit = () => {
  if (step < 2) {
   setStep(step + 1)
  } else {
   clearCart()
   navigate('/checkout/success')
  }
 }

 if (items.length === 0) {
  return (
   <div className="container-premium py-20 text-center">
    <h2 className="text-2xl font-bold text-gray-900">Your cart is empty</h2>
    <Link to="/shop" className="mt-4 text-primary-500 font-medium hover:underline inline-block">Continue Shopping</Link>
   </div>
  )
 }

 return (
  <>
   <Helmet><title>Checkout - ShopPremium</title></Helmet>

   <div className="container-premium py-8">
    <Breadcrumb items={[{ label: 'Cart', path: '/cart' }, { label: 'Checkout', path: '/checkout' }]} />

    <div className="grid lg:grid-cols-3 gap-8">
     {/* Main */}
     <div className="lg:col-span-2">
      {/* Steps */}
      <div className="flex items-center gap-2 mb-8">
       {steps.map((s, i) => (
        <React.Fragment key={i}>
         <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${i <= step ? 'bg-primary-500 text-white' : 'bg-secondary-100 text-secondary-500'}`}>
           {i < step ? <HiCheck className="w-4 h-4" /> : i + 1}
          </div>
          <span className={`text-sm font-medium ${i <= step ? 'text-gray-900' : 'text-secondary-500'}`}>{s}</span>
         </div>
         {i < steps.length - 1 && <div className={`flex-1 h-0.5 ${i < step ? 'bg-primary-500' : 'bg-secondary-200'}`} />}
        </React.Fragment>
       ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
       {step === 0 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-2xl border border-secondary-100 p-6 space-y-5">
         <h2 className="text-xl font-semibold text-gray-900">Shipping Address</h2>
         <div className="grid sm:grid-cols-2 gap-4">
          <div>
           <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
           <input {...register('firstName')} className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
           {errors.firstName && <p className="text-xs text-danger-500 mt-1">{errors.firstName.message}</p>}
          </div>
          <div>
           <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
           <input {...register('lastName')} className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
           {errors.lastName && <p className="text-xs text-danger-500 mt-1">{errors.lastName.message}</p>}
          </div>
          <div>
           <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
           <input {...register('email')} type="email" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
           {errors.email && <p className="text-xs text-danger-500 mt-1">{errors.email.message}</p>}
          </div>
          <div>
           <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
           <input {...register('phone')} type="tel" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
           {errors.phone && <p className="text-xs text-danger-500 mt-1">{errors.phone.message}</p>}
          </div>
          <div className="sm:col-span-2">
           <label className="block text-sm font-medium text-gray-700 mb-1.5">Address</label>
           <input {...register('address')} className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
           {errors.address && <p className="text-xs text-danger-500 mt-1">{errors.address.message}</p>}
          </div>
          <div>
           <label className="block text-sm font-medium text-gray-700 mb-1.5">City</label>
           <input {...register('city')} className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
           {errors.city && <p className="text-xs text-danger-500 mt-1">{errors.city.message}</p>}
          </div>
          <div>
           <label className="block text-sm font-medium text-gray-700 mb-1.5">State</label>
           <input {...register('state')} className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
           {errors.state && <p className="text-xs text-danger-500 mt-1">{errors.state.message}</p>}
          </div>
          <div>
           <label className="block text-sm font-medium text-gray-700 mb-1.5">ZIP Code</label>
           <input {...register('zipCode')} className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
           {errors.zipCode && <p className="text-xs text-danger-500 mt-1">{errors.zipCode.message}</p>}
          </div>
          <div>
           <label className="block text-sm font-medium text-gray-700 mb-1.5">Country</label>
           <select {...register('country')} className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none">
            <option value="">Select country</option>
            <option value="US">United States</option>
            <option value="UK">United Kingdom</option>
            <option value="CA">Canada</option>
            <option value="AU">Australia</option>
           </select>
           {errors.country && <p className="text-xs text-danger-500 mt-1">{errors.country.message}</p>}
          </div>
         </div>

         {/* Shipping Method */}
         <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Shipping Method</h3>
          <div className="space-y-3">
           {[
            { id: 'free', label: 'Free Shipping', desc: '7-10 business days', price: 0 },
            { id: 'standard', label: 'Standard Shipping', desc: '5-7 business days', price: 4.99 },
            { id: 'express', label: 'Express Shipping', desc: '2-3 business days', price: 12.99 },
           ].map(method => (
            <label key={method.id} className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${shippingMethod === method.id ? 'border-primary-500 bg-primary-50' : 'border-secondary-200 hover:border-primary-300'}`}>
             <div className="flex items-center gap-3">
              <input type="radio" name="shipping" value={method.id} checked={shippingMethod === method.id} onChange={e => setShippingMethod(e.target.value)} className="accent-primary-500" />
              <div>
               <p className="text-sm font-medium text-gray-900">{method.label}</p>
               <p className="text-xs text-secondary-500">{method.desc}</p>
              </div>
             </div>
             <span className="text-sm font-medium">{method.price === 0 ? 'Free' : `$${method.price}`}</span>
            </label>
           ))}
          </div>
         </div>
        </motion.div>
       )}

       {step === 1 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-2xl border border-secondary-100 p-6 space-y-5">
         <h2 className="text-xl font-semibold text-gray-900">Payment Method</h2>
         <div className="space-y-3">
          {[
           { id: 'card', label: 'Credit / Debit Card', icon: HiCreditCard },
           { id: 'paypal', label: 'PayPal', icon: HiLockClosed },
          ].map(method => (
           <label key={method.id} className="flex items-center gap-3 p-4 rounded-xl border border-secondary-200 cursor-pointer hover:border-primary-300 transition-all">
            <input type="radio" name="payment" defaultChecked={method.id === 'card'} className="accent-primary-500" />
            <method.icon className="w-5 h-5 text-secondary-500" />
            <span className="text-sm font-medium text-gray-900">{method.label}</span>
           </label>
          ))}
         </div>
         <div className="space-y-4">
          <div>
           <label className="block text-sm font-medium text-gray-700 mb-1.5">Card Number</label>
           <input type="text" placeholder="4242 4242 4242 4242" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Expiry Date</label>
            <input type="text" placeholder="MM/YY" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
           </div>
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">CVC</label>
            <input type="text" placeholder="123" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
           </div>
          </div>
         </div>
        </motion.div>
       )}

       {step === 2 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-2xl border border-secondary-100 p-6 space-y-4">
         <h2 className="text-xl font-semibold text-gray-900">Review Your Order</h2>
         {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-4 py-3 border-b border-secondary-100 last:border-0">
           <img src={item.images[0]} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
           <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">{item.name}</p>
            <p className="text-xs text-secondary-500">Qty: {item.quantity}</p>
           </div>
           <p className="text-sm font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
          </div>
         ))}
        </motion.div>
       )}

       <div className="flex items-center justify-between">
        <button type="button" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}
         className="text-sm font-medium text-primary-500 hover:text-primary-600 disabled:opacity-50 disabled:cursor-not-allowed">
         ← Back
        </button>
        <Button type="submit" size="lg">
         {step === 2 ? `Pay $${subtotal.toFixed(2)}` : 'Continue'}
        </Button>
       </div>
      </form>
     </div>

     {/* Summary Sidebar */}
     <div className="lg:col-span-1">
      <div className="bg-white rounded-2xl border border-secondary-100 p-6 space-y-4 sticky top-28">
       <h3 className="text-lg font-semibold text-gray-900">Order Summary</h3>
       <div className="space-y-3">
        {items.map((item, i) => (
         <div key={i} className="flex items-center gap-3">
          <img src={item.images[0]} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
          <div className="flex-1 min-w-0">
           <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
           <p className="text-xs text-secondary-500">Qty: {item.quantity}</p>
          </div>
          <p className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</p>
         </div>
        ))}
       </div>
       <div className="border-t border-secondary-100 pt-4 space-y-2">
        <div className="flex justify-between text-sm"><span className="text-secondary-500">Subtotal</span><span className="font-medium">${subtotal.toFixed(2)}</span></div>
        <div className="flex justify-between text-sm"><span className="text-secondary-500">Shipping</span><span className="font-medium text-success-600">Free</span></div>
        <div className="flex justify-between text-base font-semibold border-t border-secondary-100 pt-2"><span>Total</span><span>${subtotal.toFixed(2)}</span></div>
       </div>
      </div>
     </div>
    </div>
   </div>
  </>
 )
}
