import React from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import ProductCard from '@/components/product/ProductCard'
import Breadcrumb from '@/components/ui/Breadcrumb'
import Button from '@/components/ui/Button'
import { categories, products } from '@/data/products'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function Categories() {
  return (
    <>
      <Helmet><title>Categories - ShopPremium</title></Helmet>

      <section className="bg-gradient-to-br from-primary-500 via-primary-600 to-accent-500 text-white">
        <div className="container-premium py-12 sm:py-16">
          <Breadcrumb items={[{ label: 'Categories', path: '/categories' }]} />
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2">Shop by Category</h1>
            <p className="text-white/80 mt-3 text-lg">Browse our curated collections across all categories</p>
          </div>
        </div>
      </section>

      <section className="container-premium py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {categories.map((category) => (
            <motion.div key={category.id} variants={itemVariants}>
              <Link
                to={`/shop?category=${category.slug}`}
                className="group block relative rounded-2xl overflow-hidden bg-white border border-secondary-100 hover:shadow-lg hover:border-primary-200 transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                  <h3 className="text-lg sm:text-xl font-bold text-white">{category.name}</h3>
                  <p className="text-white/70 text-sm mt-1">{category.count.toLocaleString()} Products</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {categories.map((category) => {
        const categoryProducts = products.filter(p => p.categorySlug === category.slug).slice(0, 4)
        if (categoryProducts.length === 0) return null
        return (
          <section key={category.id} className="container-premium py-8 sm:py-12 border-t border-secondary-100">
            <div className="flex items-center justify-between mb-6 sm:mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{category.name}</h2>
                <p className="text-secondary-500 mt-1">{category.count.toLocaleString()} Products</p>
              </div>
              <Link to={`/shop?category=${category.slug}`}>
                <Button variant="outline" size="sm">View All</Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {categoryProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )
      })}
    </>
  )
}
