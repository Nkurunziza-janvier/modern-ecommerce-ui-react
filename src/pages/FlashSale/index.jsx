import React from 'react'
import { Helmet } from 'react-helmet-async'
import Countdown from '@/components/ui/Countdown'
import ProductCard from '@/components/product/ProductCard'
import { products } from '@/data/products'

export default function FlashSale() {
  const saleProducts = products.filter(p => p.discount >= 20)

  return (
    <>
      <Helmet><title>Flash Sale - ShopPremium</title></Helmet>
      <section className="bg-gradient-to-r from-danger-500 to-rose-600 py-12">
        <div className="container-premium text-center text-white">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" /> Limited Time
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold mb-2">Flash Sale</h1>
          <p className="text-white/80 text-lg mb-6">Up to 60% off on selected items</p>
          <div className="flex justify-center">
            <Countdown targetDate="2026-12-31" />
          </div>
        </div>
      </section>

      <div className="container-premium py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {saleProducts.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </>
  )
}
