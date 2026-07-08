import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { HiShoppingBag, HiArrowRight } from 'react-icons/hi2'
import { useCart } from '@/contexts/CartContext'
import CartItemComponent from '@/components/cart/CartItem'
import Breadcrumb from '@/components/ui/Breadcrumb'
import Button from '@/components/ui/Button'
import EmptyState from '@/components/ui/EmptyState'

export default function Cart() {
 const { items, updateQuantity, removeItem, subtotal, clearCart } = useCart()

 if (items.length === 0) {
  return (
   <>
    <Helmet><title>Shopping Cart - ShopPremium</title></Helmet>
    <div className="container-premium py-8">
     <Breadcrumb items={[{ label: 'Cart', path: '/cart' }]} />
     <EmptyState
      icon={HiShoppingBag}
      title="Your cart is empty"
      description="Looks like you haven't added anything yet. Start shopping to fill it up!"
      action={{ label: 'Continue Shopping', to: '/shop' }}
     />
    </div>
   </>
  )
 }

 return (
  <>
   <Helmet><title>Shopping Cart ({items.length}) - ShopPremium</title></Helmet>

   <section className="bg-secondary-50 border-b border-secondary-100">
    <div className="container-premium py-8">
     <Breadcrumb items={[{ label: 'Cart', path: '/cart' }]} />
     <div className="flex items-center justify-between">
      <div>
       <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
       <p className="text-secondary-500 mt-1">{items.reduce((s, i) => s + i.quantity, 0)} items in your cart</p>
      </div>
      <button onClick={clearCart} className="text-sm text-danger-500 hover:underline">Clear Cart</button>
     </div>
    </div>
   </section>

   <div className="container-premium py-8">
    <div className="grid lg:grid-cols-3 gap-8">
     {/* Cart Items */}
     <div className="lg:col-span-2 space-y-4">
      {items.map((item, idx) => (
       <motion.div key={`${item.id}-${item.variant || idx}`}
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}>
        <CartItemComponent item={item} onUpdateQuantity={updateQuantity} onRemove={removeItem} />
       </motion.div>
      ))}
     </div>

     {/* Order Summary */}
     <div className="lg:col-span-1">
      <div className="bg-white rounded-2xl border border-secondary-100 p-6 space-y-4 sticky top-28">
       <h3 className="text-lg font-semibold text-gray-900">Order Summary</h3>

       <div className="space-y-3">
        <div className="flex justify-between text-sm">
         <span className="text-secondary-500">Subtotal</span>
         <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
         <span className="text-secondary-500">Shipping</span>
         <span className="font-medium text-success-600">Free</span>
        </div>
        <div className="flex justify-between text-sm">
         <span className="text-secondary-500">Tax</span>
         <span className="text-secondary-400">Calculated at checkout</span>
        </div>
        <div className="border-t border-secondary-100 pt-3">
         <div className="flex justify-between">
          <span className="text-base font-semibold text-gray-900">Total</span>
          <span className="text-xl font-bold text-gray-900">${subtotal.toFixed(2)}</span>
         </div>
        </div>
       </div>

       <Link to="/checkout">
        <Button fullWidth size="lg" className="mt-2">
         Proceed to Checkout <HiArrowRight className="w-5 h-5" />
        </Button>
       </Link>

       <Link to="/shop" className="block text-center text-sm text-primary-500 hover:text-primary-600 font-medium">
        Continue Shopping
       </Link>

       {/* Coupon */}
       <div className="pt-4 border-t border-secondary-100">
        <p className="text-sm font-medium text-gray-900 mb-3">Have a coupon?</p>
        <div className="flex gap-2">
         <input type="text" placeholder="Coupon code" className="flex-1 px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
         <Button variant="outline" size="md">Apply</Button>
        </div>
       </div>
      </div>
     </div>
    </div>
   </div>
  </>
 )
}
