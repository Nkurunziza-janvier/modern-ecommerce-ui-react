import React, { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import {
  HiShoppingBag, HiArrowRight, HiTrash, HiTag,
  HiTruck, HiArrowPath, HiLockClosed, HiSparkles
} from 'react-icons/hi2'
import { useCart } from '@/contexts/CartContext'
import CartItemComponent from '@/components/cart/CartItem'
import Breadcrumb from '@/components/ui/Breadcrumb'
import Button from '@/components/ui/Button'
import EmptyState from '@/components/ui/EmptyState'
import { products } from '@/data/products'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [couponCode, setCouponCode] = useState('')

  const featuredProducts = useMemo(() => {
    const shuffled = [...products].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, 4)
  }, [])

  if (items.length === 0) {
    return (
      <>
        <Helmet><title>Shopping Cart - ShopPremium</title></Helmet>
        <div className="container-premium py-8">
          <Breadcrumb items={[{ label: 'Cart', path: '/cart' }]} />
          <EmptyState
            icon={HiShoppingBag}
            title="Your cart is empty"
            description="Looks like you haven't added anything yet."
            action={{ label: 'Continue Shopping', onClick: () => navigate('/shop'), variant: 'primary', size: 'lg' }}
          />
          <div className="mt-16">
            <div className="flex items-center gap-3 mb-8">
              <HiSparkles className="w-6 h-6 text-accent-500" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Featured Products</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {featuredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Link to={`/product/${product.slug}`} className="group block">
                    <div className="aspect-square rounded-xl overflow-hidden bg-secondary-50 dark:bg-secondary-800 mb-3">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate group-hover:text-primary-500 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-base font-bold text-primary-600 mt-1">
                      ${product.price.toFixed(2)}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </>
    )
  }

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <>
      <Helmet><title>Shopping Cart ({cartCount}) - ShopPremium</title></Helmet>

      <section className="bg-secondary-50 dark:bg-secondary-800 border-b border-secondary-100 dark:border-secondary-700">
        <div className="container-premium py-8">
          <Breadcrumb items={[{ label: 'Cart', path: '/cart' }]} />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Shopping Cart</h1>
              <p className="text-secondary-500 dark:text-secondary-400 mt-1">
                {cartCount} {cartCount === 1 ? 'item' : 'items'} in your cart
              </p>
            </div>
            <button
              onClick={clearCart}
              className="inline-flex items-center gap-2 text-sm text-danger-500 hover:text-danger-600 font-medium transition-colors"
            >
              <HiTrash className="w-4 h-4" />
              Clear Cart
            </button>
          </div>
        </div>
      </section>

      <div className="container-premium py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            className="lg:col-span-2 space-y-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {items.map((item) => (
              <motion.div key={`${item.id}-${item.variant}`} variants={itemVariants}>
                <CartItemComponent item={item} onUpdateQuantity={updateQuantity} onRemove={removeItem} />
              </motion.div>
            ))}
          </motion.div>

          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-secondary-800 rounded-2xl border border-secondary-100 dark:border-secondary-700 p-6 space-y-5 sticky top-28">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Order Summary</h3>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-500 dark:text-secondary-400">Subtotal</span>
                  <span className="font-medium text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-500 dark:text-secondary-400">Shipping</span>
                  <span className="font-medium text-success-600">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-500 dark:text-secondary-400">Tax</span>
                  <span className="text-secondary-400 dark:text-secondary-500">Calculated at checkout</span>
                </div>
                <div className="border-t border-secondary-100 dark:border-secondary-700 pt-3">
                  <div className="flex justify-between">
                    <span className="text-base font-semibold text-gray-900 dark:text-white">Total</span>
                    <span className="text-xl font-bold text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <Link to="/checkout" className="block">
                <Button fullWidth size="lg">
                  Proceed to Checkout
                  <HiArrowRight className="w-5 h-5" />
                </Button>
              </Link>

              <Link
                to="/shop"
                className="block text-center text-sm text-primary-500 hover:text-primary-600 font-medium transition-colors"
              >
                Continue Shopping
              </Link>

              <div className="pt-4 border-t border-secondary-100 dark:border-secondary-700">
                <div className="flex items-center gap-2 mb-3">
                  <HiTag className="w-4 h-4 text-secondary-400" />
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Have a coupon?</p>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-secondary-50 dark:bg-secondary-700 border-0 text-sm text-gray-900 dark:text-white placeholder-secondary-400 focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                  <Button variant="outline" size="md">Apply</Button>
                </div>
              </div>

              <div className="pt-4 border-t border-secondary-100 dark:border-secondary-700 space-y-3">
                <div className="flex items-center gap-3 text-sm text-secondary-500 dark:text-secondary-400">
                  <HiLockClosed className="w-4 h-4 text-primary-500 shrink-0" />
                  <span>Secure Checkout</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-secondary-500 dark:text-secondary-400">
                  <HiTruck className="w-4 h-4 text-primary-500 shrink-0" />
                  <span>Free Shipping on orders over $50</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-secondary-500 dark:text-secondary-400">
                  <HiArrowPath className="w-4 h-4 text-primary-500 shrink-0" />
                  <span>Easy Returns within 30 days</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
