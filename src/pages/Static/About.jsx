import React from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { HiShieldCheck, HiTruck, HiArrowPath, HiChatBubbleLeftRight } from 'react-icons/hi2'
import Breadcrumb from '@/components/ui/Breadcrumb'

export default function About() {
 return (
  <>
   <Helmet><title>About Us - ShopPremium</title></Helmet>
   <section className="bg-secondary-50 border-b border-secondary-100">
    <div className="container-premium py-12">
     <Breadcrumb items={[{ label: 'About', path: '/about' }]} />
     <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-4">About ShopPremium</h1>
     <p className="text-lg text-secondary-500 mt-3 max-w-2xl">We're on a mission to bring you the finest products from around the world, curated with care and delivered with excellence.</p>
    </div>
   </section>

   <div className="container-premium py-12 space-y-16">
    <div className="grid md:grid-cols-2 gap-12 items-center">
     <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
      <p className="text-secondary-500 leading-relaxed mb-4">Founded in 2024, ShopPremium started with a simple idea: make premium products accessible to everyone. We partner with the world's finest brands and artisans to bring you carefully curated collections.</p>
      <p className="text-secondary-500 leading-relaxed">Today, we serve millions of customers across the globe, offering everything from cutting-edge electronics to timeless fashion pieces.</p>
     </motion.div>
     <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="rounded-2xl overflow-hidden">
      <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80" alt="Our team" className="w-full h-80 object-cover" />
     </motion.div>
    </div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
     {[
      { icon: HiTruck, title: 'Free Shipping', desc: 'Free shipping on all orders over $50' },
      { icon: HiShieldCheck, title: 'Secure Payment', desc: '100% secure transactions' },
      { icon: HiArrowPath, title: 'Easy Returns', desc: '30-day hassle-free returns' },
      { icon: HiChatBubbleLeftRight, title: '24/7 Support', desc: 'Round-the-clock customer service' },
     ].map((item, i) => (
      <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="p-6 rounded-2xl bg-white border border-secondary-100 card-hover text-center">
       <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mx-auto mb-4"><item.icon className="w-6 h-6 text-primary-500" /></div>
       <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
       <p className="text-sm text-secondary-500">{item.desc}</p>
      </motion.div>
     ))}
    </div>
   </div>
  </>
 )
}
