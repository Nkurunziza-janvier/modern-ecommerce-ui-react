import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import {
  HiHeart, HiArrowsRightLeft, HiShoppingBag, HiCheck,
  HiMinus, HiPlus, HiTruck, HiArrowPath, HiShieldCheck,
  HiStar, HiChevronRight
} from 'react-icons/hi2'
import { useCart } from '@/contexts/CartContext'
import { useWishlist } from '@/contexts/WishlistContext'
import { useCompare } from '@/contexts/CompareContext'
import Breadcrumb from '@/components/ui/Breadcrumb'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import Rating from '@/components/ui/Rating'
import ProductCard from '@/components/product/ProductCard'
import { products } from '@/data/products'
import { cn, formatDiscount, getRelatedProducts } from '@/utils/helpers'
import { formatPrice } from '@/utils/format'
import { getStockStatus } from '@/utils/format'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

const imageTransition = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
}

const tabVariants = {
  enter: { opacity: 0, y: 12 },
  center: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
}

const mockNames = [
  'Alex M.', 'Jordan K.', 'Sam T.', 'Riley P.', 'Casey B.',
  'Morgan L.', 'Taylor W.', 'Jamie R.', 'Quinn D.', 'Avery S.',
]

const mockTexts = [
  'Absolutely love this product! Exceeded my expectations in every way. The quality is outstanding and the delivery was super fast.',
  'Great value for the price. Been using it for a few weeks now and it holds up really well. Would definitely recommend.',
  'Solid build quality and looks even better in person. The customer service team was also very helpful with my questions.',
  'Decent product for the price point. A few minor things could be improved but overall happy with my purchase.',
  'Best purchase I have made this year. The attention to detail is incredible and it works exactly as described.',
  'Looks premium and feels premium. Shipping was quick and the packaging was well done. Very satisfied.',
  'Good quality but took a while to get used to it. Works as advertised. Would buy again.',
  'Exactly what I needed. The quality is consistent and the design is thoughtful. Five stars!',
]

function generateMockReviews(product) {
  const count = Math.min(product.reviewCount, 6)
  const reviews = []
  const baseRating = product.rating

  for (let i = 0; i < count; i++) {
    const offset = (Math.random() - 0.5) * 0.8
    const rating = Math.min(5, Math.max(1, Math.round((baseRating + offset) * 2) / 2))
    const daysAgo = Math.floor(Math.random() * 60) + 1
    const date = new Date()
    date.setDate(date.getDate() - daysAgo)

    reviews.push({
      id: i + 1,
      name: mockNames[i % mockNames.length],
      rating,
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      text: mockTexts[i % mockTexts.length],
      verified: Math.random() > 0.2,
    })
  }

  return reviews
}

function getRatingDistribution(product) {
  const dist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
  const total = product.reviewCount
  const base = product.rating
  const p5 = Math.min(1, Math.max(0, (base - 3.5) / 1.5))
  dist[5] = Math.round(total * p5 * 0.7)
  dist[4] = Math.round(total * 0.2)
  dist[3] = Math.round(total * 0.06)
  dist[2] = Math.round(total * 0.03)
  dist[1] = total - dist[5] - dist[4] - dist[3] - dist[2]
  return dist
}

function DiscountBadge({ discount, className }) {
  if (!discount || discount <= 0) return null
  return (
    <Badge variant="danger" size="md" className={cn('absolute top-4 left-4 z-10 shadow-lg', className)}>
      -{discount}%
    </Badge>
  )
}

export default function ProductDetails() {
  const { slug } = useParams()
  const product = useMemo(() => products.find(p => p.slug === slug), [slug])
  const { addItem } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const { isInCompare, toggleCompare } = useCompare()

  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState(null)
  const [selectedSize, setSelectedSize] = useState(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [activeTab, setActiveTab] = useState('description')
  const [addedToCart, setAddedToCart] = useState(false)
  const [recentlyViewed, setRecentlyViewed] = useState([])

  useEffect(() => {
    if (!product) return
    setSelectedImage(0)
    setQuantity(1)
    setSelectedColor(product.colors?.[0] ?? null)
    setSelectedSize(product.sizes?.[0] ?? null)
    setActiveTab('description')
    setAddedToCart(false)

    const stored = JSON.parse(localStorage.getItem('recentlyViewed') || '[]')
    const updated = [product.slug, ...stored.filter(s => s !== product.slug)].slice(0, 6)
    localStorage.setItem('recentlyViewed', JSON.stringify(updated))

    const rvProducts = updated
      .map(s => products.find(p => p.slug === s))
      .filter(Boolean)
      .filter(p => p.id !== product.id)
    setRecentlyViewed(rvProducts)
  }, [product])

  const discount = useMemo(
    () => (product ? formatDiscount(product.price, product.comparePrice) : 0),
    [product]
  )

  const stockStatus = useMemo(
    () => (product ? getStockStatus(product.quantity) : { label: '', color: '' }),
    [product]
  )

  const related = useMemo(
    () => (product ? getRelatedProducts(products, product, 4) : []),
    [product]
  )

  const reviews = useMemo(() => (product ? generateMockReviews(product) : []), [product])
  const ratingDist = useMemo(() => (product ? getRatingDistribution(product) : {}), [product])

  const stockDotColor = {
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-red-500',
  }[stockStatus.color] || 'bg-secondary-400'

  const stockTextColor = {
    success: 'text-emerald-600 dark:text-emerald-400',
    warning: 'text-amber-600 dark:text-amber-400',
    danger: 'text-red-600 dark:text-red-400',
  }[stockStatus.color] || 'text-secondary-500'

  const handleQuantityChange = useCallback((delta) => {
    setQuantity(prev => Math.max(1, prev + delta))
  }, [])

  const handleAddToCart = useCallback(() => {
    if (!product) return
    const variant = [selectedColor, selectedSize].filter(Boolean).join(' - ') || undefined
    addItem({ ...product, quantity, variant })
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }, [product, quantity, selectedColor, selectedSize, addItem])

  const handleWishlist = useCallback(() => {
    if (product) toggleWishlist(product)
  }, [product, toggleWishlist])

  const handleCompare = useCallback(() => {
    if (product) toggleCompare(product)
  }, [product, toggleCompare])

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'specifications', label: 'Specifications', count: product?.specs ? Object.keys(product.specs).length : 0 },
    { id: 'reviews', label: 'Reviews', count: product?.reviewCount || 0 },
  ]

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary-100 dark:bg-secondary-800 flex items-center justify-center">
            <HiShoppingBag className="w-10 h-10 text-secondary-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Product Not Found
          </h1>
          <p className="text-secondary-500 dark:text-secondary-400 mb-6">
            The product you are looking for does not exist or may have been removed.
          </p>
          <Link to="/shop">
            <Button variant="primary" size="lg">
              Browse Products
            </Button>
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>{product.name} - Premium Shop</title>
        <meta name="description" content={product.shortDescription} />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        <Breadcrumb
          items={[
            { label: product.category, path: `/shop?category=${product.categorySlug}` },
            { label: product.name },
          ]}
        />

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 xl:gap-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="space-y-4"
          >
            <div className="relative overflow-hidden rounded-2xl bg-secondary-100 dark:bg-secondary-800 group">
              <DiscountBadge discount={discount} />
              <div className="aspect-square overflow-hidden cursor-crosshair">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedImage}
                    src={product.images[selectedImage]}
                    alt={`${product.name} - Image ${selectedImage + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-150"
                    {...imageTransition}
                  />
                </AnimatePresence>
              </div>
              {product.images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-white/70 dark:bg-secondary-900/70 backdrop-blur-sm px-3 py-2 rounded-full shadow-lg">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={cn(
                        'w-2 rounded-full transition-all duration-300',
                        selectedImage === i
                          ? 'bg-primary-500 w-6 h-2'
                          : 'bg-secondary-300 dark:bg-secondary-600 hover:bg-secondary-400 w-2 h-2'
                      )}
                      aria-label={`View image ${i + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-thin">
                {product.images.map((img, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedImage(i)}
                    className={cn(
                      'relative shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border-2 transition-all duration-200',
                      selectedImage === i
                        ? 'border-primary-500 ring-2 ring-primary-500/20'
                        : 'border-secondary-200 dark:border-secondary-700 hover:border-primary-300 dark:hover:border-primary-600'
                    )}
                  >
                    <img
                      src={img}
                      alt={`${product.name} thumbnail ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col gap-6"
          >
            <motion.div variants={fadeUp} className="space-y-3">
              <Link
                to={`/shop?category=${product.categorySlug}`}
                className="inline-block text-xs font-semibold text-primary-500 dark:text-primary-400 uppercase tracking-[0.15em] hover:text-primary-600 dark:hover:text-primary-300 transition-colors"
              >
                {product.category}
              </Link>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-3">
                <Rating value={product.rating} count={product.reviewCount} size="sm" />
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="flex items-baseline gap-3 flex-wrap">
              <span className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                {formatPrice(product.price)}
              </span>
              {product.comparePrice && product.comparePrice > product.price && (
                <>
                  <span className="text-xl text-secondary-400 dark:text-secondary-500 line-through">
                    {formatPrice(product.comparePrice)}
                  </span>
                  <Badge variant="danger" size="md" className="font-bold">
                    Save {discount}%
                  </Badge>
                </>
              )}
              {product.isNew && (
                <Badge variant="success" size="md" dot>New Arrival</Badge>
              )}
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="text-secondary-600 dark:text-secondary-400 leading-relaxed"
            >
              {product.shortDescription || product.description}
            </motion.p>

            {product.colors && product.colors.length > 0 && (
              <motion.div variants={fadeUp}>
                <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                  Color:
                  <span className="text-secondary-500 dark:text-secondary-400 font-normal ml-2">
                    {selectedColor}
                  </span>
                </p>
                <div className="flex gap-3">
                  {product.colors.map(color => (
                    <motion.button
                      key={color}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        'relative w-10 h-10 rounded-full transition-all duration-200',
                        selectedColor === color
                          ? 'ring-2 ring-primary-500 ring-offset-2 dark:ring-offset-secondary-900 scale-110'
                          : 'ring-1 ring-secondary-200 dark:ring-secondary-700 hover:ring-primary-300'
                      )}
                      style={{ backgroundColor: color }}
                      aria-label={`Select color ${color}`}
                      title={color}
                    >
                      {selectedColor === color && (
                        <span className="absolute inset-0 flex items-center justify-center">
                          <HiCheck className={cn(
                            'w-4 h-4',
                            color === '#ffffff' || color === '#C0C0C0'
                              ? 'text-gray-900'
                              : 'text-white'
                          )} />
                        </span>
                      )}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {product.sizes && product.sizes.length > 0 && (
              <motion.div variants={fadeUp}>
                <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                  Size:
                  <span className="text-secondary-500 dark:text-secondary-400 font-normal ml-2">
                    {selectedSize}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <motion.button
                      key={size}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        'px-5 py-2.5 rounded-xl text-sm font-medium border transition-all duration-200',
                        selectedSize === size
                          ? 'border-primary-500 bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400 dark:border-primary-500'
                          : 'border-secondary-200 dark:border-secondary-700 text-secondary-700 dark:text-secondary-300 hover:border-primary-300 dark:hover:border-primary-600 bg-white dark:bg-transparent'
                      )}
                    >
                      {size}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            <motion.div variants={fadeUp} className="flex items-center gap-3">
              <span className={cn('w-2.5 h-2.5 rounded-full', stockDotColor)} />
              <span className={cn('text-sm font-medium', stockTextColor)}>
                {stockStatus.label}
              </span>
              {product.quantity <= 10 && product.quantity > 0 && (
                <span className="text-xs text-secondary-400 dark:text-secondary-500">
                  (Only {product.quantity} left)
                </span>
              )}
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center border border-secondary-200 dark:border-secondary-700 rounded-xl bg-white dark:bg-secondary-800">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  className={cn(
                    'p-3 sm:px-4 sm:py-3 rounded-l-xl transition-colors duration-200',
                    'hover:bg-secondary-50 dark:hover:bg-secondary-700',
                    'disabled:opacity-30 disabled:cursor-not-allowed'
                  )}
                  aria-label="Decrease quantity"
                >
                  <HiMinus className="w-4 h-4 text-gray-900 dark:text-white" />
                </button>
                <span className="px-5 py-3 font-medium text-gray-900 dark:text-white min-w-[3rem] text-center select-none text-base">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  className={cn(
                    'p-3 sm:px-4 sm:py-3 rounded-r-xl transition-colors duration-200',
                    'hover:bg-secondary-50 dark:hover:bg-secondary-700'
                  )}
                  aria-label="Increase quantity"
                >
                  <HiPlus className="w-4 h-4 text-gray-900 dark:text-white" />
                </button>
              </div>

              <div className="flex-1">
                <Button
                  size="lg"
                  fullWidth
                  variant="primary"
                  icon={<HiShoppingBag className="w-5 h-5" />}
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={cn(
                    'shadow-lg shadow-primary-500/20 dark:shadow-primary-500/10',
                    addedToCart && '!bg-emerald-500 !shadow-emerald-500/20'
                  )}
                >
                  {addedToCart ? (
                    <span className="flex items-center gap-2">
                      <HiCheck className="w-5 h-5" /> Added to Cart
                    </span>
                  ) : !product.inStock ? (
                    'Out of Stock'
                  ) : (
                    `Add to Cart — ${formatPrice(product.price * quantity)}`
                  )}
                </Button>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleWishlist}
                className={cn(
                  'flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200',
                  isInWishlist(product.id)
                    ? 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400'
                    : 'border-secondary-200 dark:border-secondary-700 text-secondary-600 dark:text-secondary-300 hover:border-primary-300 dark:hover:border-primary-600 bg-white dark:bg-transparent'
                )}
              >
                <HiHeart className={cn(
                  'w-4 h-4',
                  isInWishlist(product.id) && 'fill-current'
                )} />
                {isInWishlist(product.id) ? 'Saved' : 'Wishlist'}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCompare}
                className={cn(
                  'flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200',
                  isInCompare(product.id)
                    ? 'border-primary-200 dark:border-primary-800 bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400'
                    : 'border-secondary-200 dark:border-secondary-700 text-secondary-600 dark:text-secondary-300 hover:border-primary-300 dark:hover:border-primary-600 bg-white dark:bg-transparent'
                )}
              >
                <HiArrowsRightLeft className="w-4 h-4" />
                {isInCompare(product.id) ? 'In Compare' : 'Compare'}
              </motion.button>
            </motion.div>

            {product.features && product.features.length > 0 && (
              <motion.div variants={fadeUp} className="space-y-2.5">
                {product.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center shrink-0">
                      <HiCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <span className="text-sm text-secondary-600 dark:text-secondary-400">
                      {feature}
                    </span>
                  </div>
                ))}
              </motion.div>
            )}

            <motion.div
              variants={fadeUp}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-secondary-100 dark:border-secondary-800"
            >
              {[
                { icon: HiTruck, label: 'Free Shipping', desc: 'Orders over $50' },
                { icon: HiArrowPath, label: '30-Day Returns', desc: 'No questions asked' },
                { icon: HiShieldCheck, label: 'Secure Checkout', desc: 'SSL encrypted' },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center gap-1.5">
                  <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  </div>
                  <span className="text-xs font-semibold text-gray-900 dark:text-white">
                    {item.label}
                  </span>
                  <span className="text-[10px] text-secondary-500 dark:text-secondary-400 leading-tight">
                    {item.desc}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeUp}
          className="mt-14 lg:mt-20"
        >
          <div className="border-b border-secondary-200 dark:border-secondary-700">
            <nav className="flex gap-0 -mb-px" role="tablist">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'relative px-5 sm:px-8 py-3.5 sm:py-4 text-sm font-medium transition-colors duration-200',
                    activeTab === tab.id
                      ? 'text-primary-600 dark:text-primary-400'
                      : 'text-secondary-500 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white'
                  )}
                >
                  {tab.label}
                  {tab.count > 0 && (
                    <span className={cn(
                      'ml-1.5 text-xs px-1.5 py-0.5 rounded-full',
                      activeTab === tab.id
                        ? 'bg-primary-100 dark:bg-primary-500/20 text-primary-600 dark:text-primary-400'
                        : 'bg-secondary-100 dark:bg-secondary-800 text-secondary-500'
                    )}>
                      {tab.count}
                    </span>
                  )}
                  {activeTab === tab.id && (
                    <motion.span
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="py-8 sm:py-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                variants={tabVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                {activeTab === 'description' && (
                  <div className="max-w-3xl">
                    <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none">
                      <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
                        {product.description}
                      </p>
                    </div>
                    {product.features && product.features.length > 0 && (
                      <div className="mt-8">
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wider">
                          Key Features
                        </h4>
                        <div className="grid sm:grid-cols-2 gap-3">
                          {product.features.map((f, i) => (
                            <div
                              key={i}
                              className="flex items-center gap-3 p-3.5 rounded-xl bg-secondary-50 dark:bg-secondary-800/50"
                            >
                              <div className="w-6 h-6 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center shrink-0">
                                <HiCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                              </div>
                              <span className="text-sm text-secondary-700 dark:text-secondary-300">
                                {f}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'specifications' && product.specs && (
                  <div className="max-w-2xl">
                    <div className="divide-y divide-secondary-100 dark:divide-secondary-800 rounded-xl border border-secondary-200 dark:border-secondary-700 overflow-hidden">
                      {Object.entries(product.specs).map(([key, value], i) => (
                        <div
                          key={key}
                          className={cn(
                            'flex justify-between px-5 py-3.5',
                            i % 2 === 0
                              ? 'bg-white dark:bg-secondary-800'
                              : 'bg-secondary-50/50 dark:bg-secondary-800/30'
                          )}
                        >
                          <span className="text-sm text-secondary-500 dark:text-secondary-400">
                            {key}
                          </span>
                          <span className="text-sm font-medium text-gray-900 dark:text-white text-right">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="max-w-3xl">
                    <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 mb-10 p-6 sm:p-8 rounded-2xl bg-secondary-50 dark:bg-secondary-800/50">
                      <div className="text-center sm:text-left">
                        <div className="text-5xl sm:text-6xl font-bold text-gray-900 dark:text-white">
                          {product.rating.toFixed(1)}
                        </div>
                        <Rating value={product.rating} size="sm" showValue={false} />
                        <p className="text-sm text-secondary-500 dark:text-secondary-400 mt-2">
                          {product.reviewCount.toLocaleString()} verified reviews
                        </p>
                      </div>
                      <div className="flex-1 space-y-2">
                        {[5, 4, 3, 2, 1].map(star => {
                          const count = ratingDist[star] || 0
                          const pct = product.reviewCount > 0
                            ? (count / product.reviewCount) * 100
                            : 0
                          return (
                            <div key={star} className="flex items-center gap-3 text-sm">
                              <span className="text-secondary-500 dark:text-secondary-400 w-4 text-right shrink-0">
                                {star}
                              </span>
                              <HiStar className="w-3.5 h-3.5 text-warning-400 shrink-0" />
                              <div className="flex-1 h-2.5 rounded-full bg-secondary-200 dark:bg-secondary-700 overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  whileInView={{ width: `${pct}%` }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 0.6, delay: 0.1 * (5 - star) }}
                                  className="h-full rounded-full bg-warning-400"
                                />
                              </div>
                              <span className="text-secondary-500 dark:text-secondary-400 w-10 text-right shrink-0 text-xs">
                                {count.toLocaleString()}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    <div className="space-y-5">
                      {reviews.map(review => (
                        <motion.div
                          key={review.id}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: review.id * 0.05 }}
                          className="p-5 sm:p-6 rounded-xl border border-secondary-100 dark:border-secondary-700 bg-white dark:bg-secondary-800"
                        >
                          <div className="flex items-start justify-between gap-4 mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-500/20 flex items-center justify-center text-sm font-bold text-primary-600 dark:text-primary-400 shrink-0">
                                {review.name.charAt(0)}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                                    {review.name}
                                  </span>
                                  {review.verified && (
                                    <Badge variant="success" size="sm">
                                      Verified
                                    </Badge>
                                  )}
                                </div>
                                <Rating value={review.rating} size="xs" showValue={false} />
                              </div>
                            </div>
                            <span className="text-xs text-secondary-400 dark:text-secondary-500 shrink-0">
                              {review.date}
                            </span>
                          </div>
                          <p className="text-sm text-secondary-600 dark:text-secondary-400 leading-relaxed">
                            {review.text}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.section>

        {related.length > 0 && (
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={fadeUp}
            className="mt-14 lg:mt-20"
          >
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-xs font-semibold text-primary-500 dark:text-primary-400 uppercase tracking-[0.15em]">
                  You May Also Like
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-1">
                  Related Products
                </h2>
              </div>
              <Link
                to="/shop"
                className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary-500 dark:text-primary-400 hover:text-primary-600 dark:hover:text-primary-300 transition-colors"
              >
                View All <HiChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {related.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </motion.section>
        )}

        {recentlyViewed.length > 0 && (
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={fadeUp}
            className="mt-14 lg:mt-20 mb-8"
          >
            <div className="mb-8">
              <span className="text-xs font-semibold text-primary-500 dark:text-primary-400 uppercase tracking-[0.15em]">
                Continue Browsing
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-1">
                Recently Viewed
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {recentlyViewed.slice(0, 4).map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </>
  )
}
