import React from 'react'
import { Helmet } from 'react-helmet-async'
import Breadcrumb from '@/components/ui/Breadcrumb'

export default function PrivacyPolicy() {
 return (
  <>
   <Helmet><title>Privacy Policy - ShopPremium</title></Helmet>
   <section className="bg-secondary-50 border-b border-secondary-100">
    <div className="container-premium py-8">
     <Breadcrumb items={[{ label: 'Privacy Policy', path: '/privacy-policy' }]} />
     <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Privacy Policy</h1>
    </div>
   </section>
   <div className="container-premium py-12 max-w-3xl prose">
    <p>Last updated: January 2026</p>
    <h2>Information We Collect</h2>
    <p>We collect information you provide directly to us, including your name, email address, shipping address, and payment information when you make a purchase.</p>
    <h2>How We Use Your Information</h2>
    <p>We use your information to process orders, provide customer support, send order updates, and improve our services.</p>
    <h2>Data Protection</h2>
    <p>We implement industry-standard security measures to protect your personal information. All payment data is encrypted and processed through PCI-compliant payment processors.</p>
    <h2>Contact</h2>
    <p>If you have questions about this policy, please contact us at privacy@shoppremium.com.</p>
   </div>
  </>
 )
}
