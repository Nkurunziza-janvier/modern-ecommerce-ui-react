import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiHeart, HiArrowsRightLeft, HiEye, HiShoppingBag, HiCheck } from 'react-icons/hi2'
import { useWishlist } from '@/contexts/WishlistContext'
import { useCompare } from '@/contexts/CompareContext'
import { useCart } from '@/contexts/CartContext'
import { useDispatch } from 'react-redux'
import { openQuickView } from '@/redux/slices/uiSlice'
import Badge from '@/components/ui/Badge'
import Rating from '@/components/ui/Rating'
import { cn, formatDiscount } from '@/utils/helpers'

export default function ProductCard({ product, viewMode = 'grid' }) {
  const { isInWishlist, toggleWishlist } = useWishlist()
  const { isInCompare, toggleCompare } = useCompare()
  const { addItem } = useCart()
  const dispatch = useDispatch()
  const [isHovered, setIsHovered] = useState(false)
  const [added, setAdded] = useState(false)

  const discount = formatDiscount(product.price, product.comparePrice)
  const inWishlist = isInWishlist(product.id)
  const inCompare = isInCompare(product.id)
  const hasSecondImage = product.images?.length > 1

  const stockLevel = product.quantity ?? (product.inStock !== false ? 99 : 0)
  const stockStatus = stockLevel === 0 ? 'Out of Stock' : stockLevel <= 5 ? 'Low Stock' : 'In Stock'
  const stockDotColor = stockLevel === 0 ? 'bg-red-500' : stockLevel <= 5 ? 'bg-amber-500' : 'bg-emerald-500'
  const stockTextColor = stockLevel === 0 ? 'text-red-500' : stockLevel <= 5 ? 'text-amber-500' : 'text-emerald-500'

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product)
  }

  const handleCompare = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleCompare(product)
  }

  const handleQuickView = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dispatch(openQuickView(product))
  }

  const quickActions = (
    <>
      <button
        onClick={handleWishlist}
        className={cn(
          'p-2 rounded-lg bg-white/90 backdrop-blur-sm shadow-lg hover:bg-white transition-all duration-200',
          'dark:bg-secondary-800/90 dark:hover:bg-secondary-700'
        )}
        aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <HiHeart
          className={cn(
            'w-4 h-4 transition-colors duration-200',
            inWishlist ? 'text-red-500 fill-red-500' : 'text-secondary-600 dark:text-secondary-300'
          )}
        />
      </button>
      <button
        onClick={handleCompare}
        className={cn(
          'p-2 rounded-lg bg-white/90 backdrop-blur-sm shadow-lg hover:bg-white transition-all duration-200',
          'dark:bg-secondary-800/90 dark:hover:bg-secondary-700'
        )}
        aria-label={inCompare ? 'Remove from compare' : 'Add to compare'}
      >
        <HiArrowsRightLeft
          className={cn(
            'w-4 h-4 transition-colors duration-200',
            inCompare ? 'text-primary-500' : 'text-secondary-600 dark:text-secondary-300'
          )}
        />
      </button>
      <button
        onClick={handleQuickView}
        className={cn(
          'p-2 rounded-lg bg-white/90 backdrop-blur-sm shadow-lg hover:bg-white transition-all duration-200',
          'dark:bg-secondary-800/90 dark:hover:bg-secondary-700'
        )}
        aria-label="Quick view"
      >
        <HiEye className="w-4 h-4 text-secondary-600 dark:text-secondary-300" />
      </button>
    </>
  )

  const imageContent = (
    <div
      className="relative aspect-square overflow-hidden bg-secondary-100 dark:bg-secondary-700"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.slug}`} className="block w-full h-full">
        <div className="relative w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            className={cn(
              'w-full h-full object-cover transition-all duration-700',
              isHovered && hasSecondImage ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
            )}
            loading="lazy"
          />
          {hasSecondImage && (
            <img
              src={product.images[1]}
              alt={product.name}
              className={cn(
                'absolute inset-0 w-full h-full object-cover transition-all duration-700',
                isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              )}
              loading="lazy"
            />
          )}
        </div>
      </Link>

      <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
        {discount > 0 && (
          <Badge variant="danger" size="sm">-{discount}%</Badge>
        )}
      </div>

      {product.isNew && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10">
          <Badge variant="success" size="sm">New</Badge>
        </div>
      )}

      <div className={cn(
        'absolute top-3 right-3 flex flex-col gap-1.5 z-10',
        viewMode === 'grid' ? 'opacity-0 group-hover:opacity-100 transition-opacity duration-300' : ''
      )}>
        {quickActions}
      </div>

      {product.colors && product.colors.length > 0 && (
        <div className="absolute bottom-3 left-3 flex items-center gap-1 z-10">
          {product.colors.slice(0, 4).map((color, i) => (
            <span
              key={i}
              className="block w-3.5 h-3.5 rounded-full border-2 border-white dark:border-secondary-600 shadow-sm ring-1 ring-black/5"
              style={{ backgroundColor: color }}
              aria-label={`Color option ${i + 1}`}
            />
          ))}
          {product.colors.length > 4 && (
            <span className="text-[10px] font-medium text-secondary-500 dark:text-secondary-400 ml-0.5">
              +{product.colors.length - 4}
            </span>
          )}
        </div>
      )}

      <div className={cn(
        'absolute bottom-0 left-0 right-0 z-10 transition-all duration-300',
        isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      )}>
        <button
          onClick={handleAddToCart}
          className="w-full py-2.5 bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-200"
          aria-label="Add to cart"
        >
          {added ? (
            <><HiCheck className="w-4 h-4" /> Added</>
          ) : (
            <><HiShoppingBag className="w-4 h-4" /> Add to Cart</>
          )}
        </button>
      </div>
    </div>
  )

  const infoContent = (
    <div className="p-4 flex flex-col gap-2">
      <Link
        to={`/shop?category=${product.categorySlug}`}
        className="text-[11px] font-semibold text-primary-500 dark:text-primary-400 uppercase tracking-[0.15em] hover:text-primary-600 dark:hover:text-primary-300 transition-colors duration-200"
      >
        {product.category}
      </Link>

      <Link to={`/product/${product.slug}`}>
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white leading-snug line-clamp-2 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200">
          {product.name}
        </h3>
      </Link>

      <Rating value={product.rating} count={product.reviewCount} size="xs" />

      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-lg font-bold text-gray-900 dark:text-white">
          ${product.price}
        </span>
        {product.comparePrice && product.comparePrice > product.price && (
          <>
            <span className="text-sm text-secondary-400 dark:text-secondary-500 line-through">
              ${product.comparePrice}
            </span>
            <span className="text-[11px] font-bold text-red-500 bg-red-50 dark:bg-red-500/10 px-1.5 py-0.5 rounded">
              -{discount}%
            </span>
          </>
        )}
      </div>

      <div className="flex items-center gap-1.5 mt-0.5">
        <span className={cn('w-2 h-2 rounded-full', stockDotColor)} />
        <span className={cn('text-xs font-medium', stockTextColor)}>
          {stockStatus}
        </span>
      </div>
    </div>
  )

  const addToCartButton = (
    <div className="px-4 pb-4">
      <button
        onClick={handleAddToCart}
        className={cn(
          'w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2',
          'bg-secondary-50 text-gray-900 hover:bg-primary-500 hover:text-white',
          'dark:bg-secondary-700 dark:text-white dark:hover:bg-primary-500',
          'transition-all duration-300',
          added && 'bg-emerald-500 text-white hover:bg-emerald-500'
        )}
        aria-label="Add to cart"
      >
        {added ? (
          <><HiCheck className="w-4 h-4" /> Added to Cart</>
        ) : (
          <><HiShoppingBag className="w-4 h-4" /> Add to Cart</>
        )}
      </button>
    </div>
  )

  if (viewMode === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="group bg-white dark:bg-secondary-800 rounded-2xl border border-secondary-100 dark:border-secondary-700 overflow-hidden card-hover flex flex-col sm:flex-row"
      >
        <div className="relative sm:w-56 lg:w-72 shrink-0 aspect-[4/3] sm:aspect-auto bg-secondary-100 dark:bg-secondary-700">
          <Link to={`/product/${product.slug}`} className="block w-full h-full">
            <div className="relative w-full h-full">
              <img
                src={product.images[0]}
                alt={product.name}
                className={cn(
                  'w-full h-full object-cover transition-all duration-700',
                  isHovered && hasSecondImage ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
                )}
                loading="lazy"
              />
              {hasSecondImage && (
                <img
                  src={product.images[1]}
                  alt={product.name}
                  className={cn(
                    'absolute inset-0 w-full h-full object-cover transition-all duration-700',
                    isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
                  )}
                  loading="lazy"
                />
              )}
            </div>
          </Link>
          <div
            className="absolute inset-0"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          />
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {discount > 0 && <Badge variant="danger" size="sm">-{discount}%</Badge>}
          </div>
          {product.isNew && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10">
              <Badge variant="success" size="sm">New</Badge>
            </div>
          )}
        </div>

        <div className="flex-1 p-5 flex flex-col justify-between gap-3">
          <div className="space-y-2">
            <Link
              to={`/shop?category=${product.categorySlug}`}
              className="text-[11px] font-semibold text-primary-500 dark:text-primary-400 uppercase tracking-[0.15em] hover:text-primary-600 dark:hover:text-primary-300 transition-colors duration-200"
            >
              {product.category}
            </Link>
            <Link to={`/product/${product.slug}`}>
              <h3 className="text-base font-semibold text-gray-900 dark:text-white leading-snug hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200">
                {product.name}
              </h3>
            </Link>
            {product.shortDescription && (
              <p className="text-sm text-secondary-500 dark:text-secondary-400 line-clamp-2">
                {product.shortDescription}
              </p>
            )}
            <Rating value={product.rating} count={product.reviewCount} size="sm" />
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                ${product.price}
              </span>
              {product.comparePrice && product.comparePrice > product.price && (
                <>
                  <span className="text-sm text-secondary-400 dark:text-secondary-500 line-through">
                    ${product.comparePrice}
                  </span>
                  <span className="text-[11px] font-bold text-red-500 bg-red-50 dark:bg-red-500/10 px-1.5 py-0.5 rounded">
                    -{discount}%
                  </span>
                </>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <span className={cn('w-2 h-2 rounded-full', stockDotColor)} />
              <span className={cn('text-xs font-medium', stockTextColor)}>
                {stockStatus}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              {quickActions}
            </div>
            <div className="flex-1" />
            <button
              onClick={handleAddToCart}
              className={cn(
                'px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2',
                'bg-secondary-50 text-gray-900 hover:bg-primary-500 hover:text-white',
                'dark:bg-secondary-700 dark:text-white dark:hover:bg-primary-500',
                'transition-all duration-300',
                added && 'bg-emerald-500 text-white hover:bg-emerald-500'
              )}
              aria-label="Add to cart"
            >
              {added ? (
                <><HiCheck className="w-4 h-4" /> Added</>
              ) : (
                <><HiShoppingBag className="w-4 h-4" /> Add to Cart</>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      className="group bg-white dark:bg-secondary-800 rounded-2xl border border-secondary-100 dark:border-secondary-700 overflow-hidden card-hover transition-shadow duration-300 hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-black/20"
    >
      {imageContent}
      {infoContent}
      {addToCartButton}
    </motion.div>
  )
}
