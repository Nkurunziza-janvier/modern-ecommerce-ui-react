import React from 'react'
import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import Header from './Header'
import Footer from './Footer'
import MobileNav from './MobileNav'
import FloatingCart from '@/components/cart/FloatingCart'
import QuickView from '@/components/product/QuickView'

const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
}

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
          <Outlet />
        </motion.div>
      </main>
      <Footer />
      <MobileNav />
      <FloatingCart />
      <QuickView />
    </div>
  )
}
