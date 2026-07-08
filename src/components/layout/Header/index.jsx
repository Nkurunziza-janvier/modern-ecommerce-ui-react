import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiBars3, HiMagnifyingGlass, HiUser, HiHeart, HiShoppingBag } from 'react-icons/hi2'
import { useCart } from '@/contexts/CartContext'
import { useWishlist } from '@/contexts/WishlistContext'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { NAV_ITEMS } from '@/constants'
import { cn } from '@/utils/helpers'
import SearchBar from '@/components/ui/SearchBar'
import Logo from '@/components/ui/Logo'

export default function Header() {
  const { cartCount, openCart } = useCart()
  const { items: wishlistItems } = useWishlist()
  const { isScrolled } = useScrollPosition()
  const location = useLocation()
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isSearchOpen, setSearchOpen] = useState(false)

  return (
    <>
      <header className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-white',
        isScrolled && 'shadow-sm'
      )}>
        <div className="container-premium">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-secondary-50 transition-colors"
              aria-label="Open menu"
            >
              <HiBars3 className="w-6 h-6" />
            </button>

            <Link to="/">
              <Logo />
            </Link>

            <nav className="hidden lg:flex items-center gap-0.5">
              {NAV_ITEMS.slice(0, 6).map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'px-4 py-2 rounded-xl text-sm font-medium transition-colors',
                    location.pathname === item.path
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-secondary-600 hover:text-gray-900 hover:bg-secondary-50'
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/flash-sale"
                className="px-4 py-2 rounded-xl text-sm font-medium text-danger-600 hover:bg-danger-50 transition-colors ml-1"
              >
                Sale
              </Link>
            </nav>

            <div className="flex items-center gap-1">
              <button onClick={() => setSearchOpen(true)} className="p-2.5 rounded-xl hover:bg-secondary-50 transition-colors" aria-label="Search">
                <HiMagnifyingGlass className="w-5 h-5 text-secondary-600" />
              </button>
              <Link to="/wishlist" className="hidden sm:flex p-2.5 rounded-xl hover:bg-secondary-50 transition-colors relative" aria-label="Wishlist">
                <HiHeart className="w-5 h-5 text-secondary-600" />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-danger-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">{wishlistItems.length}</span>
                )}
              </Link>
              <Link to="/account" className="hidden sm:flex p-2.5 rounded-xl hover:bg-secondary-50 transition-colors" aria-label="Account">
                <HiUser className="w-5 h-5 text-secondary-600" />
              </Link>
              <button onClick={openCart} className="p-2.5 rounded-xl hover:bg-secondary-50 transition-colors relative" aria-label="Cart">
                <HiShoppingBag className="w-5 h-5 text-secondary-600" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">{cartCount}</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="h-16 lg:h-20" />

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/40" onClick={() => setMobileMenuOpen(false)} />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white shadow-2xl p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-8">
                <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                  <Logo size="sm" />
                </Link>
              </div>

              <nav className="space-y-1">
                {NAV_ITEMS.map(item => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'block px-4 py-3 rounded-xl text-sm font-medium transition-colors',
                      location.pathname === item.path
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-secondary-600 hover:bg-secondary-50'
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-6 pt-6 border-t border-secondary-100 space-y-3">
                <Link to="/wishlist" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-secondary-600 hover:bg-secondary-50">
                  <HiHeart className="w-5 h-5" /> Wishlist
                </Link>
                <Link to="/account" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-secondary-600 hover:bg-secondary-50">
                  <HiUser className="w-5 h-5" /> Account
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchBar isOpen={isSearchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
