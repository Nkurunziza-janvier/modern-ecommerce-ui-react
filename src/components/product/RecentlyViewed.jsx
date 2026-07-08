import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import ProductCard from '@/components/product/ProductCard'

export function useRecentlyViewed() {
  const [recentIds, setRecentIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('sp_recentlyViewed') || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('sp_recentlyViewed', JSON.stringify(recentIds))
  }, [recentIds])

  const addToRecentlyViewed = (productId) => {
    setRecentIds(prev => {
      const filtered = prev.filter(id => id !== productId)
      return [productId, ...filtered].slice(0, 8)
    })
  }

  return { recentIds, addToRecentlyViewed }
}

export default function RecentlyViewed({ products }) {
  if (!products || products.length === 0) return null

  return (
    <section className="section-padding bg-secondary-50 dark:bg-secondary-800/50">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <span className="text-xs font-semibold text-primary-500 uppercase tracking-widest">Recent</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-2">Recently Viewed</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
