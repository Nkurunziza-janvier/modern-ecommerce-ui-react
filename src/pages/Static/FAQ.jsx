import React from 'react'
import { Helmet } from 'react-helmet-async'
import Accordion, { AccordionItem } from '@/components/ui/Accordion'
import Breadcrumb from '@/components/ui/Breadcrumb'

export default function FAQ() {
 return (
  <>
   <Helmet><title>FAQ - ShopPremium</title></Helmet>
   <section className="bg-secondary-50 border-b border-secondary-100">
    <div className="container-premium py-8">
     <Breadcrumb items={[{ label: 'FAQ', path: '/faq' }]} />
     <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Frequently Asked Questions</h1>
     <p className="text-secondary-500 mt-2">Find answers to common questions</p>
    </div>
   </section>

   <div className="container-premium py-12 max-w-3xl">
    <Accordion>
     <AccordionItem title="What payment methods do you accept?" defaultOpen>We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, Google Pay, and ShopPay. All transactions are encrypted and secure.</AccordionItem>
     <AccordionItem title="How long does shipping take?">Standard shipping takes 5-7 business days within the US. Express shipping takes 2-3 business days, and overnight shipping delivers within 1 business day. International shipping typically takes 7-14 business days.</AccordionItem>
     <AccordionItem title="What is your return policy?">We offer a 30-day hassle-free return policy. Items must be unused and in original packaging. We provide free return shipping for defective items.</AccordionItem>
     <AccordionItem title="Do you offer free shipping?">Yes! We offer free standard shipping on all orders over $50 within the United States.</AccordionItem>
     <AccordionItem title="How can I track my order?">Once your order ships, you'll receive a tracking number via email. You can also track your order in your account dashboard under "Orders".</AccordionItem>
     <AccordionItem title="Can I change or cancel my order?">Orders can be modified or cancelled within 1 hour of placement. After that, the order enters processing and cannot be changed.</AccordionItem>
     <AccordionItem title="Do you ship internationally?">Yes, we ship to over 50 countries worldwide. International shipping rates and times vary by destination.</AccordionItem>
     <AccordionItem title="Is my personal information secure?">Absolutely. We use industry-standard SSL encryption to protect your data. We never share your information with third parties without your consent.</AccordionItem>
    </Accordion>
   </div>
  </>
 )
}
