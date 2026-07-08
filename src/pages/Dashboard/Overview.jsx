import React from 'react'
import { Link } from 'react-router-dom'
import { HiShoppingBag, HiHeart, HiStar, HiMapPin } from 'react-icons/hi2'

export default function Overview() {
 const stats = [
  { label: 'Total Orders', value: '12', icon: HiShoppingBag, color: 'primary' },
  { label: 'Wishlist', value: '8', icon: HiHeart, color: 'danger' },
  { label: 'Reviews', value: '5', icon: HiStar, color: 'warning' },
  { label: 'Addresses', value: '2', icon: HiMapPin, color: 'accent' },
 ]

 return (
  <div className="space-y-6">
   <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
   <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
    {stats.map((stat, i) => (
     <div key={i} className="p-5 rounded-2xl bg-white border border-secondary-100 card-hover">
      <div className={`w-10 h-10 rounded-xl bg-${stat.color}-50${stat.color}-900/30 flex items-center justify-center mb-3`}>
       <stat.icon className={`w-5 h-5 text-${stat.color}-500`} />
      </div>
      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
      <p className="text-xs text-secondary-500">{stat.label}</p>
     </div>
    ))}
   </div>

   <div className="p-6 rounded-2xl bg-white border border-secondary-100">
    <h3 className="font-semibold text-gray-900 mb-4">Recent Orders</h3>
    <div className="space-y-3">
     {[1, 2, 3].map(i => (
      <div key={i} className="flex items-center justify-between py-3 border-b border-secondary-100 last:border-0">
       <div>
        <p className="text-sm font-medium text-gray-900">#ORD-{2026000 + i}</p>
        <p className="text-xs text-secondary-500">Mar {i}, 2026</p>
       </div>
       <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-primary-50 text-primary-600">Processing</span>
       <span className="text-sm font-semibold">$249.99</span>
      </div>
     ))}
    </div>
    <Link to="/account/orders" className="block mt-4 text-sm text-primary-500 font-medium hover:underline">View All Orders →</Link>
   </div>
  </div>
 )
}
