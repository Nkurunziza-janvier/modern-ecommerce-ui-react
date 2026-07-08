import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiMagnifyingGlass, HiXMark } from 'react-icons/hi2'
import { products } from '@/data/products'
import { cn, truncate } from '@/utils/helpers'

export default function SearchBar({ isOpen, onClose }) {
 const [query, setQuery] = useState('')
 const [results, setResults] = useState([])
 const inputRef = useRef(null)

 useEffect(() => {
  if (isOpen && inputRef.current) {
   setTimeout(() => inputRef.current.focus(), 100)
  }
 }, [isOpen])

 useEffect(() => {
  if (!query.trim()) { setResults([]); return }
  const q = query.toLowerCase()
  const filtered = products.filter(p =>
   p.name.toLowerCase().includes(q) ||
   p.category.toLowerCase().includes(q) ||
   p.brand.toLowerCase().includes(q) ||
   p.tags?.some(t => t.toLowerCase().includes(q))
  ).slice(0, 6)
  setResults(filtered)
 }, [query])

 return (
  <AnimatePresence>
   {isOpen && (
    <motion.div
     initial={{ opacity: 0 }}
     animate={{ opacity: 1 }}
     exit={{ opacity: 0 }}
     className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
     onClick={onClose}
    >
     <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white border-b border-secondary-100"
      onClick={e => e.stopPropagation()}
     >
      <div className="container-premium py-4">
       <div className="relative">
        <HiMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
        <input
         ref={inputRef}
         type="text"
         value={query}
         onChange={e => setQuery(e.target.value)}
         placeholder="Search products, categories, brands..."
         className="w-full pl-12 pr-12 py-3.5 bg-secondary-50 rounded-2xl border-0 text-base focus:ring-2 focus:ring-primary-500 outline-none"
        />
        <button onClick={onClose} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-secondary-100:bg-secondary-700 transition-colors">
         <HiXMark className="w-5 h-5 text-secondary-400" />
        </button>
       </div>

       {results.length > 0 && (
        <div className="mt-4 space-y-2 max-h-80 overflow-y-auto">
         {results.map(product => (
          <Link
           key={product.id}
           to={`/product/${product.slug}`}
           onClick={onClose}
           className="flex items-center gap-4 p-3 rounded-xl hover:bg-secondary-50:bg-secondary-800 transition-colors"
          >
           <img src={product.images[0]} alt={product.name} className="w-14 h-14 rounded-lg object-cover" />
           <div className="flex-1 min-w-0">
            <p className="font-medium text-sm text-gray-900 truncate">{product.name}</p>
            <p className="text-xs text-secondary-500">{product.category}</p>
            <p className="text-sm font-semibold text-primary-600">${product.price}</p>
           </div>
          </Link>
         ))}
        </div>
       )}

       {query && results.length === 0 && (
        <div className="py-8 text-center text-secondary-500">
         <p>No products found for "{query}"</p>
        </div>
       )}
      </div>
     </motion.div>
    </motion.div>
   )}
  </AnimatePresence>
 )
}
