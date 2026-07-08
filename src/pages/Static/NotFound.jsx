import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Button from '@/components/ui/Button'

export default function NotFound() {
 return (
  <>
   <Helmet><title>404 - Page Not Found - ShopPremium</title></Helmet>
   <div className="min-h-[70vh] flex items-center justify-center py-16 px-4">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-md">
     <div className="text-8xl font-bold text-gradient mb-6">404</div>
     <h1 className="text-3xl font-bold text-gray-900 mb-3">Page Not Found</h1>
     <p className="text-secondary-500 mb-8">The page you're looking for doesn't exist or has been moved.</p>
     <Link to="/">
      <Button size="lg">Back to Home</Button>
     </Link>
    </motion.div>
   </div>
  </>
 )
}
