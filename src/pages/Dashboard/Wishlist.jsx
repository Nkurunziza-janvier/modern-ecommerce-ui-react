import React from 'react'
import { Link } from 'react-router-dom'
import { HiHeart, HiTrash } from 'react-icons/hi2'
import { useWishlist } from '@/contexts/WishlistContext'
import EmptyState from '@/components/ui/EmptyState'

export default function DashboardWishlist() {
 const { items, removeFromWishlist } = useWishlist()

 if (items.length === 0) {
  return <EmptyState icon={HiHeart} title="Your wishlist is empty" description="Save items you love!" action={{ label: 'Browse Products', to: '/shop' }} />
 }

 return (
  <div className="space-y-4">
   <h2 className="text-2xl font-bold text-gray-900">My Wishlist ({items.length})</h2>
   <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
    {items.map(item => (
     <div key={item.id} className="p-4 rounded-2xl bg-white border border-secondary-100 card-hover">
      <Link to={`/product/${item.slug}`}>
       <img src={item.images[0]} alt={item.name} className="w-full aspect-square object-cover rounded-xl mb-3" />
       <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
       <p className="text-base font-bold text-gray-900">${item.price}</p>
      </Link>
      <button onClick={() => removeFromWishlist(item)} className="mt-2 text-xs text-danger-500 hover:underline flex items-center gap-1"><HiTrash className="w-3 h-3" /> Remove</button>
     </div>
    ))}
   </div>
  </div>
 )
}
