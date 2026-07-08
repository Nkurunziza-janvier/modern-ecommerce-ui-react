import React from 'react'
import { Link } from 'react-router-dom'
import { HiMinus, HiPlus, HiTrash } from 'react-icons/hi2'

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
 return (
  <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary-50">
   <Link to={`/product/${item.slug}`} className="shrink-0">
    <img src={item.images[0]} alt={item.name} className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg object-cover" />
   </Link>
   <div className="flex-1 min-w-0">
    <Link to={`/product/${item.slug}`}>
     <h3 className="font-medium text-gray-900 truncate hover:text-primary-500 transition-colors">{item.name}</h3>
    </Link>
    {item.variant && <p className="text-xs text-secondary-500 mt-0.5">{item.variant}</p>}
    <p className="text-lg font-bold text-primary-600 mt-1">${item.price}</p>
   </div>
   <div className="flex items-center gap-3">
    <div className="flex items-center border border-secondary-200 rounded-xl">
     <button onClick={() => onUpdateQuantity(item.id, item.variant, item.quantity - 1)} className="px-3 py-2 hover:bg-secondary-100:bg-secondary-700 transition-colors rounded-l-xl"><HiMinus className="w-3.5 h-3.5" /></button>
     <span className="px-3 py-2 text-sm font-medium min-w-[36px] text-center">{item.quantity}</span>
     <button onClick={() => onUpdateQuantity(item.id, item.variant, item.quantity + 1)} className="px-3 py-2 hover:bg-secondary-100:bg-secondary-700 transition-colors rounded-r-xl"><HiPlus className="w-3.5 h-3.5" /></button>
    </div>
    <button onClick={() => onRemove(item.id, item.variant)} className="p-2.5 rounded-xl hover:bg-danger-50:bg-danger-900/20 text-secondary-400 hover:text-danger-500 transition-colors">
     <HiTrash className="w-4 h-4" />
    </button>
   </div>
  </div>
 )
}
