import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { HiCheckCircle, HiArrowRight } from 'react-icons/hi2'
import Button from '@/components/ui/Button'

export default function OrderSuccess() {
 return (
  <>
   <Helmet><title>Order Confirmed - ShopPremium</title></Helmet>
   <div className="min-h-[70vh] flex items-center justify-center py-16 px-4">
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-lg">
     <div className="w-20 h-20 rounded-2xl bg-success-50 flex items-center justify-center mx-auto mb-6">
      <HiCheckCircle className="w-10 h-10 text-success-500" />
     </div>
     <h1 className="text-3xl font-bold text-gray-900 mb-3">Order Confirmed!</h1>
     <p className="text-secondary-500 mb-2">Thank you for your purchase. Your order has been placed successfully.</p>
     <p className="text-sm text-secondary-400 mb-8">Order #ORD-2026004</p>
     <p className="text-sm text-secondary-500 mb-8">A confirmation email has been sent to your email address.</p>
     <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <Link to="/account/orders"><Button variant="outline">View Order</Button></Link>
      <Link to="/shop"><Button icon={<HiArrowRight className="w-5 h-5" />}>Continue Shopping</Button></Link>
     </div>
    </motion.div>
   </div>
  </>
 )
}
