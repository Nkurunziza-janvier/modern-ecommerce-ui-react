import React from 'react'
import { Helmet } from 'react-helmet-async'
import { HiEnvelope, HiPhone, HiMapPin } from 'react-icons/hi2'
import Button from '@/components/ui/Button'
import Breadcrumb from '@/components/ui/Breadcrumb'

export default function Contact() {
 return (
  <>
   <Helmet><title>Contact Us - ShopPremium</title></Helmet>
   <section className="bg-secondary-50 border-b border-secondary-100">
    <div className="container-premium py-8">
     <Breadcrumb items={[{ label: 'Contact', path: '/contact' }]} />
     <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Contact Us</h1>
     <p className="text-secondary-500 mt-2">We'd love to hear from you</p>
    </div>
   </section>

   <div className="container-premium py-12">
    <div className="grid lg:grid-cols-3 gap-8">
     <div className="lg:col-span-2">
      <div className="bg-white rounded-2xl border border-secondary-100 p-6 sm:p-8">
       <h2 className="text-xl font-semibold text-gray-900 mb-6">Send us a message</h2>
       <form className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
         <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
          <input type="text" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
         </div>
         <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
          <input type="email" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
         </div>
        </div>
        <div>
         <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
         <input type="text" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
        </div>
        <div>
         <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
         <textarea rows={5} className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none resize-none" />
        </div>
        <Button type="submit">Send Message</Button>
       </form>
      </div>
     </div>

     <div className="space-y-4">
      {[
       { icon: HiEnvelope, label: 'Email', value: 'hello@shoppremium.com', action: 'Send us an email' },
       { icon: HiPhone, label: 'Phone', value: '+1 (555) 123-4567', action: 'Call us anytime' },
       { icon: HiMapPin, label: 'Address', value: '123 Premium Street, New York, NY 10001', action: 'Visit our store' },
      ].map((item, i) => (
       <div key={i} className="p-5 rounded-2xl bg-white border border-secondary-100 card-hover">
        <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center mb-3"><item.icon className="w-5 h-5 text-primary-500" /></div>
        <h3 className="font-semibold text-gray-900 mb-1">{item.label}</h3>
        <p className="text-sm text-secondary-500 mb-2">{item.value}</p>
        <p className="text-xs text-primary-500 font-medium">{item.action} →</p>
       </div>
      ))}
     </div>
    </div>
   </div>
  </>
 )
}
