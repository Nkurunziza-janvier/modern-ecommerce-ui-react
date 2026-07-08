import React from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { HiHeart, HiShoppingBag, HiTrash } from 'react-icons/hi2'
import { useWishlist } from '@/contexts/WishlistContext'
import { useCart } from '@/contexts/CartContext'
import Breadcrumb from '@/components/ui/Breadcrumb'
import Button from '@/components/ui/Button'
import EmptyState from '@/components/ui/EmptyState'

export default function Wishlist() {
 const { items, removeFromWishlist, clearWishlist } = useWishlist()
 const { addItem } = useCart()

 if (items.length === 0) {
  return (
   <>
    <Helmet><title>Wishlist - ShopPremium</title></Helmet>
    <div className="container-premium py-8">
     <Breadcrumb items={[{ label: 'Wishlist', path: '/wishlist' }]} />
     <EmptyState icon={HiHeart} title="Your wishlist is empty" description="Save items you love to your wishlist!" action={{ label: 'Browse Products', to: '/shop' }} />
    </div>
   </>
  )
 }

 return (
  <>
   <Helmet><title>Wishlist ({items.length}) - ShopPremium</title></Helmet>
   <section className="bg-secondary-50 border-b border-secondary-100">
    <div className="container-premium py-8">
     <Breadcrumb items={[{ label: 'Wishlist', path: '/wishlist' }]} />
     <div className="flex items-center justify-between">
      <h1 className="text-3xl font-bold text-gray-900">My Wishlist ({items.length})</h1>
      <button onClick={clearWishlist} className="text-sm text-danger-500 hover:underline">Clear All</button>
     </div>
    </div>
   </section>

   <div className="container-premium py-8">
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
     {items.map(product => (
      <div key={product.id} className="group bg-white rounded-2xl border border-secondary-100 overflow-hidden card-hover">
       <Link to={`/product/${product.slug}`} className="block aspect-square overflow-hidden bg-secondary-50">
        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
       </Link>
       <div className="p-4 space-y-2">
        <Link to={`/product/${product.slug}`}>
         <h3 className="text-sm font-semibold text-gray-900 truncate group-hover:text-primary-500 transition-colors">{product.name}</h3>
        </Link>
        <p className="text-lg font-bold text-gray-900">${product.price}</p>
        <div className="flex gap-2">
         <button onClick={() => addItem(product)} className="flex-1 py-2.5 rounded-xl bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-colors flex items-center justify-center gap-2">
          <HiShoppingBag className="w-4 h-4" /> Add to Cart
         </button>
         <button onClick={() => removeFromWishlist(product)} className="p-2.5 rounded-xl border border-secondary-200 hover:border-danger-500 hover:text-danger-500 transition-colors">
          <HiTrash className="w-4 h-4" />
         </button>
        </div>
       </div>
      </div>
     ))}
    </div>
   </div>
  </>
 )
}
