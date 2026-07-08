import React from 'react'
import { Link } from 'react-router-dom'
import { HiShoppingBag, HiXMark, HiMinus, HiPlus, HiTrash } from 'react-icons/hi2'
import { useCart } from '@/contexts/CartContext'
import Drawer from '@/components/ui/Drawer'
import Button from '@/components/ui/Button'
import EmptyState from '@/components/ui/EmptyState'

export default function FloatingCart() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal, cartCount } = useCart()

  return (
    <Drawer isOpen={isOpen} onClose={closeCart} title={`Shopping Cart (${cartCount})`} size="md">
      {items.length === 0 ? (
        <EmptyState
          icon={HiShoppingBag}
          title="Your cart is empty"
          description="Looks like you haven't added anything to your cart yet."
          action={{ label: 'Continue Shopping', onClick: closeCart }}
        />
      ) : (
        <div className="flex flex-col h-full">
          <div className="flex-1 space-y-4 overflow-y-auto">
            {items.map(item => (
              <div key={`${item.id}-${item.variant}`} className="flex gap-4 p-3 rounded-xl bg-secondary-50 dark:bg-secondary-800">
                <img src={item.images?.[0] || ''} alt={item.name} className="w-20 h-20 rounded-lg object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.name}</h4>
                  <p className="text-sm font-semibold text-primary-600 dark:text-primary-400 mt-1">${item.price}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center border border-secondary-200 dark:border-secondary-600 rounded-lg">
                      <button onClick={() => updateQuantity(item.id, item.variant, item.quantity - 1)} className="p-1 hover:bg-secondary-100 dark:hover:bg-secondary-700 transition-colors rounded-l-lg text-secondary-600 dark:text-secondary-300"><HiMinus className="w-3 h-3" /></button>
                      <span className="px-2.5 text-xs font-medium min-w-[24px] text-center text-gray-900 dark:text-white">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.variant, item.quantity + 1)} className="p-1 hover:bg-secondary-100 dark:hover:bg-secondary-700 transition-colors rounded-r-lg text-secondary-600 dark:text-secondary-300"><HiPlus className="w-3 h-3" /></button>
                    </div>
                    <button onClick={() => removeItem(item.id, item.variant)} className="p-1.5 rounded-lg hover:bg-danger-50 dark:hover:bg-danger-900/20 text-secondary-400 hover:text-danger-500 transition-colors">
                      <HiTrash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-secondary-100 dark:border-secondary-700 space-y-4 mt-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-secondary-500">Subtotal</span>
              <span className="text-lg font-bold text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
            </div>
            <p className="text-xs text-secondary-400">Shipping & taxes calculated at checkout</p>
            <Link to="/checkout" onClick={closeCart}>
              <Button fullWidth size="lg">Checkout - ${subtotal.toFixed(2)}</Button>
            </Link>
            <Link to="/cart" onClick={closeCart} className="block text-center text-sm text-primary-500 hover:text-primary-600 font-medium">
              View Cart
            </Link>
          </div>
        </div>
      )}
    </Drawer>
  )
}
