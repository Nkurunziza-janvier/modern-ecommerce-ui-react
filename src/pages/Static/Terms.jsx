import React from 'react'
import { Helmet } from 'react-helmet-async'
import Breadcrumb from '@/components/ui/Breadcrumb'

export default function Terms() {
 return (
  <>
   <Helmet><title>Terms of Service - ShopPremium</title></Helmet>
   <section className="bg-secondary-50 border-b border-secondary-100">
    <div className="container-premium py-8">
     <Breadcrumb items={[{ label: 'Terms', path: '/terms' }]} />
     <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Terms of Service</h1>
    </div>
   </section>
   <div className="container-premium py-12 max-w-3xl prose">
    <p>Last updated: January 2026</p>
    <h2>Account Terms</h2>
    <p>You are responsible for maintaining the confidentiality of your account and password. You must provide accurate, current, and complete information.</p>
    <h2>Product Descriptions</h2>
    <p>We strive to ensure all product descriptions, images, and pricing are accurate. However, we do not warrant that product descriptions are error-free.</p>
    <h2>Pricing</h2>
    <p>All prices are in USD and subject to change without notice. We reserve the right to modify or discontinue any product without prior notice.</p>
    <h2>Returns</h2>
    <p>Our 30-day return policy applies to all products in unused condition with original packaging.</p>
   </div>
  </>
 )
}
