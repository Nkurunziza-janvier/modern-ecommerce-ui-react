import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/utils/helpers'

export default function ImageGallery({ images = [], productName = '' }) {
 const [selectedIndex, setSelectedIndex] = useState(0)
 const [zoomed, setZoomed] = useState(false)
 const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 })

 const handleMouseMove = (e) => {
  if (!zoomed) return
  const rect = e.currentTarget.getBoundingClientRect()
  const x = ((e.clientX - rect.left) / rect.width) * 100
  const y = ((e.clientY - rect.top) / rect.height) * 100
  setZoomPosition({ x, y })
 }

 return (
  <div className="space-y-4">
   {/* Main image */}
   <div
    className="relative aspect-square rounded-2xl overflow-hidden bg-secondary-50 cursor-crosshair"
    onMouseEnter={() => setZoomed(true)}
    onMouseLeave={() => setZoomed(false)}
    onMouseMove={handleMouseMove}
   >
    <AnimatePresence mode="wait">
     <motion.img
      key={selectedIndex}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      src={images[selectedIndex]}
      alt={`${productName} - Image ${selectedIndex + 1}`}
      className={cn(
       'w-full h-full object-cover transition-transform duration-200',
       zoomed && 'scale-150'
      )}
      style={zoomed ? { transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%` } : {}}
     />
    </AnimatePresence>
   </div>

   {/* Thumbnails */}
   {images.length > 1 && (
    <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
     {images.map((img, index) => (
      <button
       key={index}
       onClick={() => setSelectedIndex(index)}
       className={cn(
        'w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all',
        index === selectedIndex
         ? 'border-primary-500 ring-1 ring-primary-500'
         : 'border-transparent hover:border-secondary-300:border-secondary-600'
       )}
      >
       <img src={img} alt={`${productName} thumbnail ${index + 1}`} className="w-full h-full object-cover" />
      </button>
     ))}
    </div>
   )}
  </div>
 )
}
