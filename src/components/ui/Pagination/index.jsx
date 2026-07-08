import React from 'react'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2'
import { cn } from '@/utils/helpers'

export default function Pagination({ currentPage, totalPages, onPageChange }) {
 if (totalPages <= 1) return null

 const pages = []
 const maxVisible = 5

 let start = Math.max(1, currentPage - Math.floor(maxVisible / 2))
 let end = Math.min(totalPages, start + maxVisible - 1)
 if (end - start + 1 < maxVisible) start = Math.max(1, end - maxVisible + 1)

 for (let i = start; i <= end; i++) pages.push(i)

 return (
  <nav aria-label="Pagination" className="flex items-center justify-center gap-1.5 mt-8">
   <button
    onClick={() => onPageChange(currentPage - 1)}
    disabled={currentPage === 1}
    className="p-2.5 rounded-xl text-secondary-500 hover:bg-secondary-100:bg-secondary-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
    aria-label="Previous page"
   >
    <HiChevronLeft className="w-5 h-5" />
   </button>

   {start > 1 && (
    <>
     <button onClick={() => onPageChange(1)} className="w-10 h-10 rounded-xl text-sm font-medium text-secondary-500 hover:bg-secondary-100:bg-secondary-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2">1</button>
     {start > 2 && <span className="px-1 text-secondary-400">...</span>}
    </>
   )}

   {pages.map(page => (
    <button
     key={page}
     onClick={() => onPageChange(page)}
     className={cn(
      'w-10 h-10 rounded-xl text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
      page === currentPage
       ? 'bg-primary-500 text-white shadow-md shadow-primary-500/20'
       : 'text-secondary-500 hover:bg-secondary-100:bg-secondary-800'
     )}
     aria-current={page === currentPage ? 'page' : undefined}
    >
     {page}
    </button>
   ))}

   {end < totalPages && (
    <>
     {end < totalPages - 1 && <span className="px-1 text-secondary-400">...</span>}
     <button onClick={() => onPageChange(totalPages)} className="w-10 h-10 rounded-xl text-sm font-medium text-secondary-500 hover:bg-secondary-100:bg-secondary-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2">{totalPages}</button>
    </>
   )}

   <button
    onClick={() => onPageChange(currentPage + 1)}
    disabled={currentPage === totalPages}
    className="p-2.5 rounded-xl text-secondary-500 hover:bg-secondary-100:bg-secondary-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
    aria-label="Next page"
   >
    <HiChevronRight className="w-5 h-5" />
   </button>
  </nav>
 )
}
