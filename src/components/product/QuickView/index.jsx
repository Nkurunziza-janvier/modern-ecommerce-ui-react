import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { closeQuickView } from '@/redux/slices/uiSlice'
import { useCart } from '@/contexts/CartContext'
import { useWishlist } from '@/contexts/WishlistContext'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import Rating from '@/components/ui/Rating'
import Badge from '@/components/ui/Badge'
import { HiHeart, HiShoppingBag, HiXMark } from 'react-icons/hi2'
import { formatDiscount, cn } from '@/utils/helpers'

export default function QuickView() {
 const dispatch = useDispatch()
 const { isQuickViewOpen, quickViewProduct } = useSelector(state => state.ui)
 const { addItem } = useCart()
 const { isInWishlist, toggleWishlist } = useWishlist()
 const [selectedImage, setSelectedImage] = useState(0)
 const [quantity, setQuantity] = useState(1)

 if (!quickViewProduct) return null

 const product = quickViewProduct
 const discount = formatDiscount(product.price, product.comparePrice)
 const inWishlist = isInWishlist(product.id)

 const handleAddToCart = () => {
  addItem({ ...product, quantity })
  dispatch(closeQuickView())
 }

 return (
  <Modal isOpen={isQuickViewOpen} onClose={() => dispatch(closeQuickView())} size="xl" showClose={false}>
   <div className="grid md:grid-cols-2 gap-8">
    {/* Images */}
    <div className="space-y-3">
     <div className="aspect-square rounded-xl overflow-hidden bg-secondary-50">
      <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
     </div>
     {product.images.length > 1 && (
      <div className="flex gap-2">
       {product.images.map((img, i) => (
        <button key={i} onClick={() => setSelectedImage(i)} className={cn('w-14 h-14 rounded-lg overflow-hidden border-2', i === selectedImage ? 'border-primary-500' : 'border-transparent')}>
         <img src={img} alt="" className="w-full h-full object-cover" />
        </button>
       ))}
      </div>
     )}
    </div>

    {/* Info */}
    <div className="space-y-5">
     <div>
      <p className="text-xs text-primary-500 font-medium uppercase tracking-wider">{product.category}</p>
      <h2 className="text-2xl font-bold text-gray-900 mt-1">{product.name}</h2>
      <div className="flex items-center gap-3 mt-2">
       <Rating value={product.rating} count={product.reviewCount} />
      </div>
     </div>

     <div className="flex items-baseline gap-3">
      <span className="text-3xl font-bold text-gray-900">${product.price}</span>
      {product.comparePrice && (
       <span className="text-lg text-secondary-400 line-through">${product.comparePrice}</span>
      )}
      {discount > 0 && <Badge variant="danger">-{discount}% OFF</Badge>}
     </div>

     <p className="text-secondary-500 leading-relaxed">{product.shortDescription}</p>

     {product.colors && (
      <div>
       <p className="text-sm font-medium text-gray-900 mb-2">Colors</p>
       <div className="flex gap-2">
        {product.colors.map((color, i) => (
         <button key={i} className="w-8 h-8 rounded-full border-2 border-secondary-200 hover:border-primary-500 transition-colors" style={{ backgroundColor: color }} aria-label={`Color ${i + 1}`} />
        ))}
       </div>
      </div>
     )}

     {product.sizes && (
      <div>
       <p className="text-sm font-medium text-gray-900 mb-2">Size</p>
       <div className="flex flex-wrap gap-2">
        {product.sizes.map(size => (
         <button key={size} className="px-4 py-2 rounded-lg border border-secondary-200 text-sm font-medium hover:border-primary-500 hover:text-primary-500 transition-colors">
          {size}
         </button>
        ))}
       </div>
      </div>
     )}

     <div>
      <p className="text-sm font-medium text-gray-900 mb-2">Quantity</p>
      <div className="flex items-center gap-3">
       <div className="flex items-center border border-secondary-200 rounded-xl">
        <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 hover:bg-secondary-50:bg-secondary-800 transition-colors">-</button>
        <span className="px-4 py-2 font-medium min-w-[40px] text-center">{quantity}</span>
        <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2 hover:bg-secondary-50:bg-secondary-800 transition-colors">+</button>
       </div>
       <span className="text-xs text-secondary-500">{product.inStock ? `${product.quantity} in stock` : 'Out of stock'}</span>
      </div>
     </div>

     <div className="flex items-center gap-3 pt-2">
      <Button size="lg" className="flex-1" onClick={handleAddToCart} icon={<HiShoppingBag className="w-5 h-5" />}>
       Add to Cart
      </Button>
      <button onClick={() => toggleWishlist(product)} className={cn('p-3.5 rounded-xl border transition-colors', inWishlist ? 'border-danger-500 text-danger-500' : 'border-secondary-200 hover:border-primary-500')}>
       <HiHeart className="w-5 h-5" />
      </button>
     </div>
    </div>
   </div>
  </Modal>
 )
}
