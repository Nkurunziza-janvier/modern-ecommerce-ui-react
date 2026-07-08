import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiHeart, HiArrowsRightLeft, HiEye, HiShoppingBag } from 'react-icons/hi2'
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
 const discount = formatDiscount(product.price, product.comparePrice)
 const inWishlist = isInWishlist(product.id)
 const inCompare = isInCompare(product.id)

 const imageVariants = {
  hover: { scale: 1.08 },
 }

 if (viewMode === 'list') {
  return (
   <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group bg-white rounded-2xl border border-secondary-100 overflow-hidden card-hover flex flex-col sm:flex-row"
   >
    <div className="relative sm:w-64 shrink-0 aspect-[4/3] sm:aspect-auto overflow-hidden bg-secondary-50">
     <Link to={`/product/${product.slug}`}>
      <motion.img
       whileHover="hover"
       variants={imageVariants}
       src={product.images[0]}
       alt={product.name}
       className="w-full h-full object-cover transition-transform duration-500"
      />
     </Link>
     {discount > 0 && <Badge variant="danger" size="sm" className="absolute top-3 left-3">-{discount}%</Badge>}
     {product.isNew && <Badge variant="success" size="sm" className="absolute top-3 right-3">New</Badge>}
    </div>
    <div className="flex-1 p-5 flex flex-col justify-between gap-3">
     <div>
      <Link to={`/shop?category=${product.categorySlug}`} className="text-xs text-primary-500 font-medium uppercase tracking-wider hover:underline">{product.category}</Link>
      <Link to={`/product/${product.slug}`}>
       <h3 className="text-base font-semibold text-gray-900 mt-1 group-hover:text-primary-500 transition-colors">{product.name}</h3>
      </Link>
      <p className="text-sm text-secondary-500 mt-1.5 line-clamp-2">{product.shortDescription}</p>
      <Rating value={product.rating} count={product.reviewCount} size="xs" className="mt-2" />
     </div>
     <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2">
       <span className="text-xl font-bold text-gray-900">${product.price}</span>
       {product.comparePrice && <span className="text-sm text-secondary-400 line-through">${product.comparePrice}</span>}
      </div>
      <div className="flex items-center gap-1">
       <button onClick={() => addItem(product)} className="p-2.5 rounded-xl bg-primary-500 text-white hover:bg-primary-600 transition-colors" aria-label="Add to cart">
        <HiShoppingBag className="w-4 h-4" />
       </button>
       <button onClick={() => toggleWishlist(product)} className="p-2.5 rounded-xl hover:bg-secondary-100:bg-secondary-800 transition-colors" aria-label="Add to wishlist">
        <HiHeart className={cn('w-4 h-4', inWishlist ? 'text-danger-500 fill-danger-500' : '')} />
       </button>
      </div>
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
   className="group bg-white rounded-2xl border border-secondary-100 overflow-hidden card-hover"
  >
   {/* Image */}
   <div className="relative aspect-square overflow-hidden bg-secondary-50">
    <Link to={`/product/${product.slug}`}>
     <motion.img
      whileHover="hover"
      variants={imageVariants}
      src={product.images[0]}
      alt={product.name}
      className="w-full h-full object-cover transition-transform duration-700"
     />
    </Link>

    {/* Badges */}
    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
     {discount > 0 && <Badge variant="danger" size="sm">-{discount}%</Badge>}
    </div>
    {product.isNew && <Badge variant="success" size="sm" className="absolute top-3 right-3">New</Badge>}

    {/* Quick actions */}
    <div className="absolute top-3 right-3 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
     <button onClick={() => toggleWishlist(product)} className="p-2 rounded-lg bg-white shadow-md hover:bg-secondary-50:bg-gray-700 transition-colors" aria-label="Add to wishlist">
      <HiHeart className={cn('w-4 h-4', inWishlist ? 'text-danger-500 fill-danger-500' : 'text-secondary-600')} />
     </button>
     <button onClick={() => toggleCompare(product)} className="p-2 rounded-lg bg-white shadow-md hover:bg-secondary-50:bg-gray-700 transition-colors" aria-label="Compare">
      <HiArrowsRightLeft className={cn('w-4 h-4', inCompare ? 'text-primary-500' : 'text-secondary-600')} />
     </button>
     <button onClick={() => dispatch(openQuickView(product))} className="p-2 rounded-lg bg-white shadow-md hover:bg-secondary-50:bg-gray-700 transition-colors" aria-label="Quick view">
      <HiEye className="w-4 h-4 text-secondary-600" />
     </button>
    </div>

    {/* Color dots */}
    {product.colors && (
     <div className="absolute bottom-3 left-3 flex items-center gap-1">
      {product.colors.slice(0, 4).map((color, i) => (
       <span key={i} className="w-3.5 h-3.5 rounded-full border border-white/50 shadow-sm" style={{ backgroundColor: color }} />
      ))}
      {product.colors.length > 4 && <span className="text-[10px] text-secondary-500 ml-1">+{product.colors.length - 4}</span>}
     </div>
    )}
   </div>

   {/* Info */}
   <div className="p-4 space-y-2.5">
    <div>
     <Link to={`/shop?category=${product.categorySlug}`} className="text-[11px] text-primary-500 font-medium uppercase tracking-widest hover:underline">{product.category}</Link>
     <Link to={`/product/${product.slug}`}>
      <h3 className="text-sm font-semibold text-gray-900 mt-0.5 leading-snug group-hover:text-primary-500 transition-colors line-clamp-2">{product.name}</h3>
     </Link>
    </div>

    <Rating value={product.rating} count={product.reviewCount} size="xs" />

    <div className="flex items-center gap-2">
     <span className="text-lg font-bold text-gray-900">${product.price}</span>
     {product.comparePrice && (
      <span className="text-sm text-secondary-400 line-through">${product.comparePrice}</span>
     )}
    </div>

    <button
     onClick={() => addItem(product)}
     className="w-full py-2.5 rounded-xl bg-secondary-50 text-sm font-medium text-gray-900 hover:bg-primary-500 hover:text-white transition-all duration-200 flex items-center justify-center gap-2"
    >
     <HiShoppingBag className="w-4 h-4" /> Add to Cart
    </button>
   </div>
  </motion.div>
 )
}
