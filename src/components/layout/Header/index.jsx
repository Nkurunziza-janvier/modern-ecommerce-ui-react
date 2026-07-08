import React, { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  HiBars3, HiMagnifyingGlass, HiUser, HiHeart,
  HiShoppingBag, HiChevronDown, HiXMark, HiSun, HiMoon, HiSparkles
} from 'react-icons/hi2'
import { useCart } from '@/contexts/CartContext'
import { useWishlist } from '@/contexts/WishlistContext'
import { useTheme } from '@/contexts/ThemeContext'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { NAV_ITEMS } from '@/constants'
import { cn } from '@/utils/helpers'
import SearchBar from '@/components/ui/SearchBar'
import Logo from '@/components/ui/Logo'
import { categories } from '@/data/products'

export default function Header() {
  const { cartCount, openCart } = useCart()
  const { items: wishlistItems } = useWishlist()
  const { theme, toggleTheme } = useTheme()
  const { isScrolled } = useScrollPosition()
  const location = useLocation()
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isSearchOpen, setSearchOpen] = useState(false)
  const [isPromoVisible, setPromoVisible] = useState(true)
  const [activeMegaMenu, setActiveMegaMenu] = useState(false)
  const megaTimeoutRef = useRef(null)
  const megaRef = useRef(null)

  const closeMegaMenu = () => {
    clearTimeout(megaTimeoutRef.current)
    megaTimeoutRef.current = setTimeout(() => setActiveMegaMenu(false), 150)
  }

  const openMegaMenu = () => {
    clearTimeout(megaTimeoutRef.current)
    setActiveMegaMenu(true)
  }

  useEffect(() => {
    return () => clearTimeout(megaTimeoutRef.current)
  }, [])

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <>
      <AnimatePresence>
        {isPromoVisible && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="hidden lg:block bg-secondary-800 dark:bg-secondary-950 overflow-hidden"
          >
            <div className="container-premium flex items-center justify-between py-2">
              <p className="text-xs text-white/90 tracking-wide flex items-center gap-1.5">
                <HiSparkles className="w-3.5 h-3.5 text-amber-400" />
                Free shipping on orders over $50
                <span className="mx-2 text-white/30">|</span>
                Use code <span className="font-semibold text-amber-400">WELCOME10</span> for 10% off
              </p>
              <button
                onClick={() => setPromoVisible(false)}
                className="p-1 rounded-md hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                aria-label="Dismiss promo bar"
              >
                <HiXMark className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header
        className={cn(
          'fixed left-0 right-0 z-40 transition-all duration-300',
          'bg-white/95 dark:bg-secondary-900/95 backdrop-blur-md',
          isScrolled && 'shadow-sm dark:shadow-secondary-900/50',
          isPromoVisible && 'lg:top-9'
        )}
        style={{ top: isPromoVisible ? '36px' : '0' }}
      >
        <div className="container-premium">
          <div className="flex items-center justify-between lg:grid lg:grid-cols-3 h-16 lg:h-20">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 -ml-2 rounded-xl hover:bg-secondary-50 dark:hover:bg-secondary-800 transition-colors text-secondary-700 dark:text-secondary-300"
                aria-label="Open menu"
              >
                <HiBars3 className="w-6 h-6" />
              </button>

              <Link to="/" className="flex-shrink-0">
                <Logo />
              </Link>
            </div>

            <nav className="hidden lg:flex items-center justify-center gap-0.5" ref={megaRef}>
              {NAV_ITEMS.slice(0, 6).map((item) => {
                const isCategories = item.label === 'Categories'
                return (
                  <div
                    key={item.path}
                    className="relative"
                    onMouseEnter={isCategories ? openMegaMenu : undefined}
                    onMouseLeave={isCategories ? closeMegaMenu : undefined}
                  >
                    <Link
                      to={isCategories ? undefined : item.path}
                      onClick={isCategories ? (e) => e.preventDefault() : undefined}
                      className={cn(
                        'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-1.5',
                        isActive(item.path)
                          ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-500/10'
                          : 'text-secondary-600 dark:text-secondary-400 hover:text-gray-900 dark:hover:text-white hover:bg-secondary-50 dark:hover:bg-secondary-800'
                      )}
                    >
                      {item.label}
                      {isCategories && (
                        <HiChevronDown className={cn(
                          'w-3.5 h-3.5 transition-transform duration-200',
                          activeMegaMenu && 'rotate-180'
                        )} />
                      )}
                    </Link>

                    {isCategories && (
                      <AnimatePresence>
                        {activeMegaMenu && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scaleY: 0.95 }}
                            animate={{ opacity: 1, y: 0, scaleY: 1 }}
                            exit={{ opacity: 0, y: 8, scaleY: 0.95 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            onMouseEnter={openMegaMenu}
                            onMouseLeave={closeMegaMenu}
                            className="absolute left-1/2 -translate-x-1/2 mt-2 w-[680px] origin-top"
                            style={{ transformOrigin: 'top center' }}
                          >
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-2">
                              <div className="w-2.5 h-2.5 bg-white dark:bg-secondary-800 rotate-45 rounded-tl-md border-l border-t border-secondary-100 dark:border-secondary-700" />
                            </div>
                            <div className="mt-2 bg-white dark:bg-secondary-800 rounded-2xl shadow-xl border border-secondary-100 dark:border-secondary-700 p-6">
                              <div className="grid grid-cols-4 gap-4">
                                {categories.map((cat) => (
                                  <Link
                                    key={cat.id}
                                    to={`/shop?category=${cat.slug}`}
                                    className="group flex flex-col items-center text-center p-3 rounded-xl hover:bg-secondary-50 dark:hover:bg-secondary-700/50 transition-all duration-200"
                                  >
                                    <div className="w-full aspect-square rounded-lg overflow-hidden mb-2.5 bg-secondary-100 dark:bg-secondary-700">
                                      <img
                                        src={cat.image}
                                        alt={cat.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                      />
                                    </div>
                                    <span className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                      {cat.name}
                                    </span>
                                    <span className="text-xs text-secondary-400 dark:text-secondary-500 mt-0.5">
                                      {cat.count} items
                                    </span>
                                  </Link>
                                ))}
                              </div>
                              <div className="mt-4 pt-3 border-t border-secondary-100 dark:border-secondary-700 text-center">
                                <Link
                                  to="/shop"
                                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
                                >
                                  Browse All Categories
                                  <HiChevronDown className="w-3.5 h-3.5 -rotate-90" />
                                </Link>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                )
              })}
            </nav>

            <div className="flex items-center justify-end gap-0.5">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 rounded-xl hover:bg-secondary-50 dark:hover:bg-secondary-800 transition-colors text-secondary-600 dark:text-secondary-400"
                aria-label="Search"
              >
                <HiMagnifyingGlass className="w-5 h-5" />
              </button>

              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-xl hover:bg-secondary-50 dark:hover:bg-secondary-800 transition-colors text-secondary-600 dark:text-secondary-400"
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              >
                {theme === 'light' ? (
                  <HiMoon className="w-5 h-5" />
                ) : (
                  <HiSun className="w-5 h-5" />
                )}
              </button>

              <Link
                to="/wishlist"
                className="hidden sm:flex p-2.5 rounded-xl hover:bg-secondary-50 dark:hover:bg-secondary-800 transition-colors text-secondary-600 dark:text-secondary-400 relative"
                aria-label="Wishlist"
              >
                <HiHeart className="w-5 h-5" />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-danger-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                    {wishlistItems.length > 9 ? '9+' : wishlistItems.length}
                  </span>
                )}
              </Link>

              <Link
                to="/account"
                className="hidden sm:flex p-2.5 rounded-xl hover:bg-secondary-50 dark:hover:bg-secondary-800 transition-colors text-secondary-600 dark:text-secondary-400"
                aria-label="Account"
              >
                <HiUser className="w-5 h-5" />
              </Link>

              <button
                onClick={openCart}
                className="p-2.5 rounded-xl hover:bg-secondary-50 dark:hover:bg-secondary-800 transition-colors text-secondary-600 dark:text-secondary-400 relative"
                aria-label="Open cart"
              >
                <HiShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className={cn('transition-all duration-300', isPromoVisible ? 'h-16 lg:h-[116px]' : 'h-16 lg:h-20')} />

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />

            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white dark:bg-secondary-900 shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-secondary-100 dark:border-secondary-800">
                <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                  <Logo size="sm" />
                </Link>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-xl hover:bg-secondary-50 dark:hover:bg-secondary-800 transition-colors text-secondary-500"
                  aria-label="Close menu"
                >
                  <HiXMark className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200',
                      isActive(item.path)
                        ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400'
                        : 'text-secondary-600 dark:text-secondary-400 hover:bg-secondary-50 dark:hover:bg-secondary-800 hover:text-gray-900 dark:hover:text-white'
                    )}
                  >
                    {item.label}
                    {item.label === 'Sale' && (
                      <span className="ml-2 px-1.5 py-0.5 text-[10px] font-bold uppercase bg-danger-500 text-white rounded-md">Hot</span>
                    )}
                  </Link>
                ))}

                <div className="pt-2">
                  <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-secondary-400 dark:text-secondary-500">
                    Categories
                  </p>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {categories.slice(0, 6).map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/shop?category=${cat.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-secondary-50 dark:hover:bg-secondary-800 transition-colors"
                      >
                        <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0 bg-secondary-100 dark:bg-secondary-800">
                          <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-gray-900 dark:text-white truncate">{cat.name}</p>
                          <p className="text-[10px] text-secondary-400">{cat.count} items</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </nav>

              <div className="p-4 border-t border-secondary-100 dark:border-secondary-800 space-y-2">
                <Link
                  to="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-secondary-600 dark:text-secondary-400 hover:bg-secondary-50 dark:hover:bg-secondary-800 transition-colors"
                >
                  <HiHeart className="w-5 h-5" />
                  <span>Wishlist</span>
                  {wishlistItems.length > 0 && (
                    <span className="ml-auto px-2 py-0.5 text-xs bg-danger-500 text-white rounded-full">
                      {wishlistItems.length}
                    </span>
                  )}
                </Link>
                <Link
                  to="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-secondary-600 dark:text-secondary-400 hover:bg-secondary-50 dark:hover:bg-secondary-800 transition-colors"
                >
                  <HiUser className="w-5 h-5" />
                  <span>Account</span>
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
