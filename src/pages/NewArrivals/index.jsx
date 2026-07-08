import React from 'react'
import { Helmet } from 'react-helmet-async'
import ProductCard from '@/components/product/ProductCard'
import Breadcrumb from '@/components/ui/Breadcrumb'
import { products } from '@/data/products'

export default function NewArrivals() {
 const newItems = products.filter(p => p.isNew)

 return (
  <>
   <Helmet><title>New Arrivals - ShopPremium</title></Helmet>
   <section className="bg-secondary-50 border-b border-secondary-100">
    <div className="container-premium py-8">
     <Breadcrumb items={[{ label: 'New Arrivals', path: '/new-arrivals' }]} />
     <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">New Arrivals</h1>
     <p className="text-secondary-500 mt-2">The latest products added to our store</p>
    </div>
   </section>
   <div className="container-premium py-12">
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
     {newItems.map(product => <ProductCard key={product.id} product={product} />)}
    </div>
   </div>
  </>
 )
}
