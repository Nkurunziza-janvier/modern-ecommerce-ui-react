import React from 'react'
import { Outlet, NavLink, Link } from 'react-router-dom'
import { HiHome, HiShoppingBag, HiMapPin, HiUser, HiHeart, HiStar, HiArrowLeftOnRectangle } from 'react-icons/hi2'
import { cn } from '@/utils/helpers'

const sidebarLinks = [
 { label: 'Overview', path: '/account', icon: HiHome, end: true },
 { label: 'Orders', path: '/account/orders', icon: HiShoppingBag },
 { label: 'Addresses', path: '/account/addresses', icon: HiMapPin },
 { label: 'Profile', path: '/account/profile', icon: HiUser },
 { label: 'Wishlist', path: '/account/wishlist', icon: HiHeart },
 { label: 'Reviews', path: '/account/reviews', icon: HiStar },
]

export default function Dashboard() {
 return (
  <div className="container-premium py-8">
   <div className="flex items-center gap-3 mb-8">
    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-lg">J</div>
    <div>
     <h1 className="text-xl font-bold text-gray-900">John Doe</h1>
     <p className="text-sm text-secondary-500">john@example.com</p>
    </div>
   </div>

   <div className="grid lg:grid-cols-4 gap-8">
    <aside className="lg:col-span-1">
     <nav className="space-y-1">
      {sidebarLinks.map(link => (
       <NavLink key={link.path} to={link.path} end={link.end}
        className={({ isActive }) => cn('flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors',
         isActive ? 'bg-primary-50 text-primary-600' : 'text-secondary-500 hover:bg-secondary-50:bg-secondary-800'
        )}>
        <link.icon className="w-5 h-5" /> {link.label}
       </NavLink>
      ))}
      <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-danger-500 hover:bg-danger-50:bg-danger-900/20 transition-colors mt-4">
       <HiArrowLeftOnRectangle className="w-5 h-5" /> Sign Out
      </button>
     </nav>
    </aside>

    <main className="lg:col-span-3">
     <Outlet />
    </main>
   </div>
  </div>
 )
}
