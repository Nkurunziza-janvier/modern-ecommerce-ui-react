import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { HiHome, HiShoppingBag, HiHeart, HiUser, HiMagnifyingGlass } from 'react-icons/hi2'
import { useCart } from '@/contexts/CartContext'
import { useWishlist } from '@/contexts/WishlistContext'
import { cn } from '@/utils/helpers'

const items = [
  { label: 'Home', path: '/', icon: HiHome },
  { label: 'Shop', path: '/shop', icon: HiMagnifyingGlass },
  { label: 'Cart', path: '/cart', icon: HiShoppingBag, count: 'cart' },
  { label: 'Wishlist', path: '/wishlist', icon: HiHeart, count: 'wishlist' },
  { label: 'Account', path: '/account', icon: HiUser },
]

export default function MobileNav() {
  const location = useLocation()
  const { cartCount } = useCart()
  const { items: wishlistItems } = useWishlist()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white dark:bg-secondary-900 border-t border-secondary-100 dark:border-secondary-700">
      <div className="flex items-center justify-around py-2 px-2">
        {items.map(item => {
          const isActive = location.pathname === item.path
          const Icon = item.icon
          const count = item.count === 'cart' ? cartCount : item.count === 'wishlist' ? wishlistItems.length : 0

          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors relative',
                isActive
                  ? 'text-primary-500'
                  : 'text-secondary-400 hover:text-secondary-600 dark:hover:text-secondary-300'
              )}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {count > 0 && (
                  <span className="absolute -top-1.5 -right-2 w-3.5 h-3.5 bg-primary-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {count > 9 ? '9+' : count}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
