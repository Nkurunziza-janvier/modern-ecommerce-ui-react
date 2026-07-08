import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import {
  HiArrowRight,
  HiLockClosed,
  HiChevronDown,
  HiCreditCard,
  HiMapPin,
  HiPhone,
  HiEnvelope,
  HiTruck,
  HiCheckCircle,
  HiShieldCheck,
} from 'react-icons/hi2'
import { useCart } from '@/contexts/CartContext'
import Breadcrumb from '@/components/ui/Breadcrumb'
import Button from '@/components/ui/Button'
import { SHIPPING_METHODS } from '@/constants'

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

export default function Checkout() {
  const { items, subtotal } = useCart()
  const [shippingMethod, setShippingMethod] = useState(SHIPPING_METHODS[0].id)
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [couponCode, setCouponCode] = useState('')

  const selectedShipping = SHIPPING_METHODS.find(m => m.id === shippingMethod)
  const shippingCost = selectedShipping?.price ?? 0
  const tax = subtotal * 0.08
  const total = subtotal + shippingCost + tax

  if (items.length === 0) {
    return (
      <div className="container-premium py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Your cart is empty</h2>
        <p className="mt-2 text-secondary-500 dark:text-gray-400">Add some items to your cart before checking out.</p>
        <Link to="/shop" className="mt-6 inline-flex items-center gap-2 text-primary-500 dark:text-primary-400 font-medium hover:underline">
          Continue Shopping <HiArrowRight className="w-4 h-4" />
        </Link>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>Checkout - ShopPremium</title>
      </Helmet>

      <div className="container-premium py-8">
        <Breadcrumb
          items={[
            { label: 'Cart', path: '/cart' },
            { label: 'Checkout', path: '/checkout' },
          ]}
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="mt-6"
        >
          <motion.h1
            variants={itemVariants}
            className="text-3xl font-bold text-gray-900 dark:text-white"
          >
            Checkout
          </motion.h1>

          <form
            onSubmit={e => e.preventDefault()}
            className="grid lg:grid-cols-3 gap-8 mt-8"
          >
            {/* Left Column - Form Sections */}
            <div className="lg:col-span-2 space-y-6">
              {/* Section A: Contact Information */}
              <motion.div
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-2xl border border-secondary-100 dark:border-gray-700 p-6 space-y-5"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center">
                    <HiEnvelope className="w-4 h-4 text-primary-500" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Contact Information
                  </h2>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <HiEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-400 dark:text-gray-500" />
                      <input
                        type="email"
                        placeholder="you@example.com"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary-50 dark:bg-gray-700 border-0 text-sm text-gray-900 dark:text-white placeholder-secondary-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-primary-500 outline-none transition-shadow"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      Phone Number
                    </label>
                    <div className="relative">
                      <HiPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-400 dark:text-gray-500" />
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary-50 dark:bg-gray-700 border-0 text-sm text-gray-900 dark:text-white placeholder-secondary-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-primary-500 outline-none transition-shadow"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Section B: Shipping Address */}
              <motion.div
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-2xl border border-secondary-100 dark:border-gray-700 p-6 space-y-5"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center">
                    <HiMapPin className="w-4 h-4 text-primary-500" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Shipping Address
                  </h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 dark:bg-gray-700 border-0 text-sm text-gray-900 dark:text-white placeholder-secondary-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-primary-500 outline-none transition-shadow"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      Address
                    </label>
                    <input
                      type="text"
                      placeholder="123 Main Street, Apt 4B"
                      className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 dark:bg-gray-700 border-0 text-sm text-gray-900 dark:text-white placeholder-secondary-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-primary-500 outline-none transition-shadow"
                    />
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        City
                      </label>
                      <input
                        type="text"
                        placeholder="New York"
                        className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 dark:bg-gray-700 border-0 text-sm text-gray-900 dark:text-white placeholder-secondary-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-primary-500 outline-none transition-shadow"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        State
                      </label>
                      <input
                        type="text"
                        placeholder="NY"
                        className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 dark:bg-gray-700 border-0 text-sm text-gray-900 dark:text-white placeholder-secondary-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-primary-500 outline-none transition-shadow"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        ZIP Code
                      </label>
                      <input
                        type="text"
                        placeholder="10001"
                        className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 dark:bg-gray-700 border-0 text-sm text-gray-900 dark:text-white placeholder-secondary-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-primary-500 outline-none transition-shadow"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Country
                      </label>
                      <select
                        defaultValue=""
                        className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 dark:bg-gray-700 border-0 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none transition-shadow"
                      >
                        <option value="" disabled>Select country</option>
                        <option value="US">United States</option>
                        <option value="UK">United Kingdom</option>
                        <option value="CA">Canada</option>
                        <option value="AU">Australia</option>
                        <option value="DE">Germany</option>
                        <option value="FR">France</option>
                        <option value="IN">India</option>
                      </select>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Section C: Shipping Method */}
              <motion.div
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-2xl border border-secondary-100 dark:border-gray-700 p-6 space-y-5"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center">
                    <HiTruck className="w-4 h-4 text-primary-500" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Shipping Method
                  </h2>
                </div>

                <div className="space-y-3">
                  {SHIPPING_METHODS.map(method => (
                    <label
                      key={method.id}
                      className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                        shippingMethod === method.id
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 dark:border-primary-400'
                          : 'border-secondary-200 dark:border-gray-600 hover:border-primary-300 dark:hover:border-primary-500'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shippingMethod"
                          value={method.id}
                          checked={shippingMethod === method.id}
                          onChange={e => setShippingMethod(e.target.value)}
                          className="accent-primary-500 w-4 h-4"
                        />
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {method.label}
                          </p>
                          <p className="text-xs text-secondary-500 dark:text-gray-400">
                            {method.days}
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        {method.price === 0 ? 'Free' : `$${method.price.toFixed(2)}`}
                      </span>
                    </label>
                  ))}
                </div>
              </motion.div>

              {/* Section D: Payment Method */}
              <motion.div
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-2xl border border-secondary-100 dark:border-gray-700 p-6 space-y-5"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center">
                    <HiCreditCard className="w-4 h-4 text-primary-500" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Payment Method
                  </h2>
                </div>

                <div className="space-y-3">
                  <label
                    className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'card'
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 dark:border-primary-400'
                        : 'border-secondary-200 dark:border-gray-600 hover:border-primary-300 dark:hover:border-primary-500'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={e => setPaymentMethod(e.target.value)}
                      className="accent-primary-500 w-4 h-4"
                    />
                    <HiCreditCard className="w-5 h-5 text-secondary-500 dark:text-gray-400" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      Credit / Debit Card
                    </span>
                  </label>
                  <label
                    className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'paypal'
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 dark:border-primary-400'
                        : 'border-secondary-200 dark:border-gray-600 hover:border-primary-300 dark:hover:border-primary-500'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="paypal"
                      checked={paymentMethod === 'paypal'}
                      onChange={e => setPaymentMethod(e.target.value)}
                      className="accent-primary-500 w-4 h-4"
                    />
                    <HiLockClosed className="w-5 h-5 text-secondary-500 dark:text-gray-400" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      PayPal
                    </span>
                  </label>
                </div>

                {paymentMethod === 'card' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="space-y-4 overflow-hidden"
                  >
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Card Number
                      </label>
                      <div className="relative">
                        <HiCreditCard className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-400 dark:text-gray-500" />
                        <input
                          type="text"
                          placeholder="4242 4242 4242 4242"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary-50 dark:bg-gray-700 border-0 text-sm text-gray-900 dark:text-white placeholder-secondary-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-primary-500 outline-none transition-shadow"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 dark:bg-gray-700 border-0 text-sm text-gray-900 dark:text-white placeholder-secondary-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-primary-500 outline-none transition-shadow"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                          CVC
                        </label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 dark:bg-gray-700 border-0 text-sm text-gray-900 dark:text-white placeholder-secondary-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-primary-500 outline-none transition-shadow"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-2xl border border-secondary-100 dark:border-gray-700 p-6 space-y-5 sticky top-28"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Order Summary
                </h3>

                <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {items.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <img
                        src={item.images?.[0] || '/placeholder.png'}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-secondary-500 dark:text-gray-400">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white whitespace-nowrap">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-secondary-100 dark:border-gray-700 pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary-500 dark:text-gray-400">Subtotal</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary-500 dark:text-gray-400">Shipping</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {shippingCost === 0 ? (
                        <span className="text-green-600 dark:text-green-400">Free</span>
                      ) : (
                        `$${shippingCost.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary-500 dark:text-gray-400">Tax</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      ${tax.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-semibold border-t border-secondary-100 dark:border-gray-700 pt-3">
                    <span className="text-gray-900 dark:text-white">Total</span>
                    <span className="text-gray-900 dark:text-white">${total.toFixed(2)}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Have a coupon?
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter code"
                      value={couponCode}
                      onChange={e => setCouponCode(e.target.value)}
                      className="flex-1 px-4 py-2.5 rounded-xl bg-secondary-50 dark:bg-gray-700 border-0 text-sm text-gray-900 dark:text-white placeholder-secondary-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-primary-500 outline-none transition-shadow"
                    />
                    <button
                      type="button"
                      className="px-4 py-2.5 rounded-xl bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full flex items-center justify-center gap-2"
                >
                  <HiLockClosed className="w-4 h-4" />
                  Place Order — ${total.toFixed(2)}
                </Button>

                <div className="flex items-center justify-center gap-2 text-xs text-secondary-400 dark:text-gray-500">
                  <HiShieldCheck className="w-4 h-4" />
                  <span>Your order is protected by SSL encryption</span>
                </div>
              </motion.div>
            </div>
          </form>
        </motion.div>
      </div>
    </>
  )
}
