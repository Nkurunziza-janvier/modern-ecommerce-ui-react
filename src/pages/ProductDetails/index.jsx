import React, { useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { HiShoppingBag, HiHeart, HiArrowsRightLeft, HiCheck, HiTruck, HiArrowPath, HiShieldCheck } from 'react-icons/hi2'
import { useCart } from '@/contexts/CartContext'
import { useWishlist } from '@/contexts/WishlistContext'
import { useCompare } from '@/contexts/CompareContext'
import ImageGallery from '@/components/product/ImageGallery'
import ProductCard from '@/components/product/ProductCard'
import Rating from '@/components/ui/Rating'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Breadcrumb from '@/components/ui/Breadcrumb'
import Tabs from '@/components/ui/Tabs'
import Accordion from '@/components/ui/Accordion'
import { AccordionItem } from '@/components/ui/Accordion'
import { products, categories } from '@/data/products'
import { formatDiscount, getRelatedProducts, cn } from '@/utils/helpers'
import { getStockStatus } from '@/utils/format'

export default function ProductDetails() {
 const { slug } = useParams()
 const product = products.find(p => p.slug === slug)
 const { addItem } = useCart()
 const { isInWishlist, toggleWishlist } = useWishlist()
 const { isInCompare, toggleCompare } = useCompare()
 const [quantity, setQuantity] = useState(1)
 const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || null)
 const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || null)

 const related = useMemo(() => product ? getRelatedProducts(products, product) : [], [product])

 if (!product) {
  return (
   <div className="container-premium py-20 text-center">
    <h2 className="text-2xl font-bold text-gray-900">Product Not Found</h2>
    <Link to="/shop" className="mt-4 text-primary-500 font-medium hover:underline">Back to Shop</Link>
   </div>
  )
 }

 const discount = formatDiscount(product.price, product.comparePrice)
 const stockStatus = getStockStatus(product.quantity)

 const handleAddToCart = () => {
  addItem({ ...product, quantity, variant: selectedSize || selectedColor || null })
 }

 const tabContent = {
  description: (
   <div className="prose max-w-none">
    <p className="text-secondary-500 leading-relaxed">{product.description}</p>
    {product.features && (
     <ul className="mt-4 space-y-2">
      {product.features.map((f, i) => (
       <li key={i} className="flex items-center gap-2 text-sm text-secondary-600">
        <HiCheck className="w-4 h-4 text-success-500 shrink-0" /> {f}
       </li>
      ))}
     </ul>
    )}
   </div>
  ),
  specifications: (
   <div className="divide-y divide-secondary-100">
    {Object.entries(product.specs || {}).map(([key, value]) => (
     <div key={key} className="flex justify-between py-3">
      <span className="text-sm text-secondary-500">{key}</span>
      <span className="text-sm font-medium text-gray-900">{value}</span>
     </div>
    ))}
   </div>
  ),
  reviews: (
   <div className="space-y-6">
    <div className="flex items-center gap-6 p-6 bg-secondary-50 rounded-2xl">
     <div className="text-center">
      <p className="text-4xl font-bold text-gray-900">{product.rating}</p>
      <Rating value={product.rating} size="sm" />
      <p className="text-xs text-secondary-500 mt-1">{product.reviewCount} reviews</p>
     </div>
    </div>
    {[1, 2, 3].map(i => (
     <div key={i} className="p-4 rounded-xl bg-secondary-50">
      <div className="flex items-center gap-3 mb-2">
       <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-sm font-semibold text-primary-600">J</div>
       <div>
        <p className="text-sm font-medium text-gray-900">John D.</p>
        <Rating value={4.5} size="xs" showValue={false} />
       </div>
      </div>
      <p className="text-sm text-secondary-500">Great product! Really happy with the quality and fast shipping.</p>
     </div>
    ))}
   </div>
  ),
 }

 return (
  <>
   <Helmet>
    <title>{product.name} - ShopPremium</title>
    <meta name="description" content={product.shortDescription} />
   </Helmet>

   <div className="container-premium py-8">
    <Breadcrumb items={[
     { label: product.category, path: `/shop?category=${product.categorySlug}` },
     { label: product.name, path: `/product/${product.slug}` },
    ]} />

    {/* Product Main */}
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
     {/* Gallery */}
     <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
      <ImageGallery images={product.images} productName={product.name} />
     </motion.div>

     {/* Info */}
     <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
      <div>
       <Link to={`/shop?category=${product.categorySlug}`} className="text-xs font-semibold text-primary-500 uppercase tracking-widest hover:underline">{product.category}</Link>
       <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mt-2">{product.name}</h1>
       <div className="flex items-center gap-3 mt-3">
        <Rating value={product.rating} count={product.reviewCount} />
       </div>
      </div>

      <div className="flex items-baseline gap-4">
       <span className="text-3xl lg:text-4xl font-bold text-gray-900">${product.price}</span>
       {product.comparePrice && (
        <span className="text-xl text-secondary-400 line-through">${product.comparePrice}</span>
       )}
       {discount > 0 && <Badge variant="danger" size="lg">Save {discount}%</Badge>}
      </div>

      <p className="text-secondary-500 leading-relaxed">{product.description}</p>

      {/* Stock Status */}
      <div className="flex items-center gap-2">
       <span className={cn('w-2 h-2 rounded-full', stockStatus.color === 'success' ? 'bg-success-500' : stockStatus.color === 'warning' ? 'bg-warning-500' : 'bg-danger-500')} />
       <span className={cn('text-sm font-medium', stockStatus.color === 'success' ? 'text-success-600' : stockStatus.color === 'warning' ? 'text-warning-600' : 'text-danger-600')}>
        {stockStatus.label}
       </span>
      </div>

      {/* Colors */}
      {product.colors && (
       <div>
        <p className="text-sm font-medium text-gray-900 mb-3">Color: <span className="text-secondary-500 font-normal">{selectedColor}</span></p>
        <div className="flex gap-2">
         {product.colors.map(color => (
          <button key={color}
           onClick={() => setSelectedColor(color)}
           className={cn('w-10 h-10 rounded-full border-2 transition-all', selectedColor === color ? 'border-primary-500 ring-2 ring-primary-200 scale-110' : 'border-secondary-200')}
           style={{ backgroundColor: color }} aria-label={color} />
         ))}
        </div>
       </div>
      )}

      {/* Sizes */}
      {product.sizes && (
       <div>
        <p className="text-sm font-medium text-gray-900 mb-3">Size: <span className="text-secondary-500 font-normal">{selectedSize}</span></p>
        <div className="flex flex-wrap gap-2">
         {product.sizes.map(size => (
          <button key={size}
           onClick={() => setSelectedSize(size)}
           className={cn('px-5 py-2.5 rounded-xl text-sm font-medium border transition-all', selectedSize === size ? 'border-primary-500 bg-primary-50 text-primary-600' : 'border-secondary-200 hover:border-primary-300')}>
           {size}
          </button>
         ))}
        </div>
       </div>
      )}

      {/* Quantity + Add to Cart */}
      <div className="flex flex-col sm:flex-row gap-4">
       <div className="flex items-center border border-secondary-200 rounded-xl">
        <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 hover:bg-secondary-50:bg-secondary-800 transition-colors rounded-l-xl">-</button>
        <span className="px-5 py-3 font-medium min-w-[48px] text-center">{quantity}</span>
        <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3 hover:bg-secondary-50:bg-secondary-800 transition-colors rounded-r-xl">+</button>
       </div>
       <Button size="lg" className="flex-1" onClick={handleAddToCart} icon={<HiShoppingBag className="w-5 h-5" />}>
        Add to Cart - ${(product.price * quantity).toFixed(2)}
       </Button>
      </div>

      {/* Wishlist & Compare */}
      <div className="flex items-center gap-3">
       <button onClick={() => toggleWishlist(product)} className={cn('flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all', isInWishlist(product.id) ? 'border-danger-500 text-danger-500 bg-danger-50' : 'border-secondary-200 hover:border-primary-300')}>
        <HiHeart className={cn('w-4 h-4', isInWishlist(product.id) && 'fill-current')} /> {isInWishlist(product.id) ? 'In Wishlist' : 'Add to Wishlist'}
       </button>
       <button onClick={() => toggleCompare(product)} className={cn('flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all', isInCompare(product.id) ? 'border-primary-500 text-primary-500' : 'border-secondary-200 hover:border-primary-300')}>
        <HiArrowsRightLeft className="w-4 h-4" /> Compare
       </button>
      </div>

      {/* Shipping Info */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-secondary-100">
       {[
        { icon: HiTruck, label: 'Free Shipping', desc: 'On orders $50+' },
        { icon: HiArrowPath, label: 'Easy Returns', desc: '30-day returns' },
        { icon: HiShieldCheck, label: 'Secure Checkout', desc: 'SSL encrypted' },
       ].map((item, i) => (
        <div key={i} className="flex items-start gap-2.5">
         <item.icon className="w-4 h-4 text-primary-500 mt-0.5 shrink-0" />
         <div>
          <p className="text-xs font-medium text-gray-900">{item.label}</p>
          <p className="text-[10px] text-secondary-500">{item.desc}</p>
         </div>
        </div>
       ))}
      </div>
     </motion.div>
    </div>

    {/* Tabs - Details */}
    <div className="mt-12 lg:mt-16">
     <Tabs tabs={[
      { label: 'Description', content: tabContent.description },
      { label: 'Specifications', content: tabContent.specifications, count: Object.keys(product.specs || {}).length },
      { label: 'Reviews', content: tabContent.reviews, count: product.reviewCount },
     ]} />
    </div>

    {/* Mobile accordion */}
    <div className="lg:hidden mt-8">
     <Accordion>
      <AccordionItem title="Description" defaultOpen>{product.description}</AccordionItem>
      <AccordionItem title={`Specifications (${Object.keys(product.specs || {}).length})`}>
       {Object.entries(product.specs || {}).map(([key, value]) => (
        <div key={key} className="flex justify-between py-2"><span className="text-secondary-500">{key}</span><span className="font-medium">{value}</span></div>
       ))}
      </AccordionItem>
      <AccordionItem title={`Reviews (${product.reviewCount})`}>
       <p className="text-secondary-500">Customer reviews will appear here.</p>
      </AccordionItem>
     </Accordion>
    </div>

    {/* Related Products */}
    {related.length > 0 && (
     <section className="mt-12 lg:mt-16">
      <div className="flex items-end justify-between mb-8">
       <div>
        <span className="text-xs font-semibold text-primary-500 uppercase tracking-widest">Related</span>
        <h2 className="text-2xl font-bold text-gray-900 mt-1">You May Also Like</h2>
       </div>
       <Link to="/shop" className="text-sm text-primary-500 font-medium hover:underline">View All</Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
       {related.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
     </section>
    )}
   </div>
  </>
 )
}
