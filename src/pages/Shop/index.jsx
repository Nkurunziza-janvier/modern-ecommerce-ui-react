import React, { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { HiAdjustmentsHorizontal, HiSquares2X2, HiBars3, HiXMark, HiChevronDown } from 'react-icons/hi2'
import ProductCard from '@/components/product/ProductCard'
import { ProductGridSkeleton } from '@/components/ui/Skeleton'
import Pagination from '@/components/ui/Pagination'
import Breadcrumb from '@/components/ui/Breadcrumb'
import { products } from '@/data/products'
import { getFilteredProducts, paginate, cn } from '@/utils/helpers'
import { SORT_OPTIONS, ITEMS_PER_PAGE } from '@/constants'

const priceRanges = [
 { label: 'Under $25', min: 0, max: 25 },
 { label: '$25 - $50', min: 25, max: 50 },
 { label: '$50 - $100', min: 50, max: 100 },
 { label: '$100 - $200', min: 100, max: 200 },
 { label: '$200 - $500', min: 200, max: 500 },
 { label: 'Over $500', min: 500, max: 99999 },
]

export default function Shop() {
 const [searchParams, setSearchParams] = useSearchParams()
 const [viewMode, setViewMode] = useState('grid')
 const [showFilters, setShowFilters] = useState(false)
 const [filters, setFilters] = useState({
  category: searchParams.get('category') || null,
  brand: null,
  priceRange: [0, 1000],
  colors: [],
  sizes: [],
  rating: null,
  availability: null,
  discount: null,
  sortBy: 'newest',
  searchQuery: searchParams.get('q') || '',
  currentPage: 1,
 })

 const filteredProducts = useMemo(() => getFilteredProducts(products, filters), [filters])
 const paginated = paginate(filteredProducts, filters.currentPage, ITEMS_PER_PAGE)

 const updateFilter = (key, value) => {
  setFilters(prev => ({ ...prev, [key]: value, currentPage: key === 'currentPage' ? value : 1 }))
 }

 const activeFilterCount = [filters.category, filters.brand, filters.rating, filters.availability, filters.discount].filter(Boolean).length +
  filters.colors.length + filters.sizes.length + (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000 ? 1 : 0)

 const filterBtnClass = (isActive) => 
  isActive 
   ? 'bg-primary-50 text-primary-600 font-medium' 
   : 'text-secondary-500 hover:bg-secondary-50:bg-secondary-800'

 const SidebarFilters = () => (
  <div className="space-y-6">
   <div>
    <input type="text" placeholder="Search products..." value={filters.searchQuery}
     onChange={e => updateFilter('searchQuery', e.target.value)}
     className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
   </div>

   <div>
    <h4 className="text-sm font-semibold text-gray-900 mb-3">Category</h4>
    <div className="space-y-2">
     {['electronics', 'fashion', 'home-living', 'beauty', 'sports'].map(cat => (
      <button key={cat} onClick={() => updateFilter('category', filters.category === cat ? null : cat)}
       className={cn('block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors', filterBtnClass(filters.category === cat))}>
       {cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ')}
      </button>
     ))}
    </div>
   </div>

   <div>
    <h4 className="text-sm font-semibold text-gray-900 mb-3">Price Range</h4>
    <div className="space-y-2">
     {priceRanges.map(range => (
      <button key={range.label} onClick={() => updateFilter('priceRange', [range.min, range.max])}
       className={cn('block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors', filterBtnClass(filters.priceRange[0] === range.min && filters.priceRange[1] === range.max))}>
       {range.label}
      </button>
     ))}
    </div>
   </div>

   <div>
    <h4 className="text-sm font-semibold text-gray-900 mb-3">Minimum Rating</h4>
    <div className="space-y-2">
     {[4, 3, 2, 1].map(rating => (
      <button key={rating} onClick={() => updateFilter('rating', filters.rating === rating ? null : rating)}
       className={cn('block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors', filterBtnClass(filters.rating === rating))}>
       {'★'.repeat(rating)}{'☆'.repeat(5 - rating)} & Up
      </button>
     ))}
    </div>
   </div>

   <div>
    <h4 className="text-sm font-semibold text-gray-900 mb-3">Availability</h4>
    <div className="space-y-2">
     <button onClick={() => updateFilter('availability', filters.availability === 'in_stock' ? null : 'in_stock')}
      className={cn('block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors', filterBtnClass(filters.availability === 'in_stock'))}>In Stock Only</button>
     <button onClick={() => updateFilter('availability', filters.availability === 'out_of_stock' ? null : 'out_of_stock')}
      className={cn('block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors', filterBtnClass(filters.availability === 'out_of_stock'))}>Out of Stock</button>
    </div>
   </div>

   <div>
    <h4 className="text-sm font-semibold text-gray-900 mb-3">Discount</h4>
    <div className="space-y-2">
     {[10, 20, 30, 40, 50].map(d => (
      <button key={d} onClick={() => updateFilter('discount', filters.discount === d ? null : d)}
       className={cn('block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors', filterBtnClass(filters.discount === d))}>
       {d + '% or more'}
      </button>
     ))}
    </div>
   </div>
  </div>
 )

 return (
  <>
   <Helmet>
    <title>Shop - ShopPremium</title>
    <meta name="description" content="Browse our premium collection of products." />
   </Helmet>

   <section className="bg-secondary-50 border-b border-secondary-100">
    <div className="container-premium py-8">
     <Breadcrumb items={[{ label: 'Shop', path: '/shop' }]} />
     <div className="flex items-end justify-between">
      <div>
       <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Shop</h1>
       <p className="text-secondary-500 mt-1">{filteredProducts.length} Products Found</p>
      </div>
     </div>
    </div>
   </section>

   <div className="container-premium py-8">
    <div className="flex gap-8">
     <aside className="hidden lg:block w-64 shrink-0">
      <SidebarFilters />
     </aside>

     {showFilters && (
      <div className="fixed inset-0 z-50 lg:hidden">
       <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
       <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white p-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
         <h3 className="font-semibold text-lg">Filters</h3>
         <button onClick={() => setShowFilters(false)} className="p-2 rounded-lg hover:bg-secondary-100:bg-secondary-800"><HiXMark className="w-5 h-5" /></button>
        </div>
        <SidebarFilters />
       </div>
      </div>
     )}

     <div className="flex-1 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 p-4 bg-secondary-50 rounded-2xl">
       <div className="flex items-center gap-3">
        <button onClick={() => setShowFilters(true)} className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-secondary-200 text-sm font-medium">
         <HiAdjustmentsHorizontal className="w-4 h-4" />
         Filters
         {activeFilterCount > 0 && <span className="w-5 h-5 rounded-full bg-primary-500 text-white text-[10px] font-bold flex items-center justify-center">{activeFilterCount}</span>}
        </button>
        <div className="hidden sm:flex items-center gap-1 bg-white rounded-xl border border-secondary-200 p-1">
         <button onClick={() => setViewMode('grid')} className={cn('p-2 rounded-lg transition-colors', viewMode === 'grid' ? 'bg-primary-50 text-primary-500' : 'text-secondary-400 hover:text-secondary-600')}>
          <HiSquares2X2 className="w-4 h-4" />
         </button>
         <button onClick={() => setViewMode('list')} className={cn('p-2 rounded-lg transition-colors', viewMode === 'list' ? 'bg-primary-50 text-primary-500' : 'text-secondary-400 hover:text-secondary-600')}>
          <HiBars3 className="w-4 h-4" />
         </button>
        </div>
       </div>

       <div className="flex items-center gap-3">
        <span className="text-sm text-secondary-500 hidden sm:block">{paginated.total} products</span>
        <select value={filters.sortBy} onChange={e => updateFilter('sortBy', e.target.value)}
         className="px-3 py-2 rounded-xl bg-white border border-secondary-200 text-sm focus:ring-2 focus:ring-primary-500 outline-none">
         {SORT_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
       </div>
      </div>

      <div className={cn(viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6' : 'space-y-4')}>
       {paginated.items.map(product => (
        <ProductCard key={product.id} product={product} viewMode={viewMode} />
       ))}
      </div>

      {paginated.items.length === 0 && (
       <div className="py-20 text-center">
        <p className="text-secondary-500 text-lg">No products found matching your criteria.</p>
        <button onClick={() => setFilters({ category: null, brand: null, priceRange: [0, 1000], colors: [], sizes: [], rating: null, availability: null, discount: null, sortBy: 'newest', searchQuery: '', currentPage: 1 })}
         className="mt-4 text-primary-500 font-medium hover:underline">Clear Filters</button>
       </div>
      )}

      <Pagination currentPage={paginated.currentPage} totalPages={paginated.totalPages} onPageChange={page => updateFilter('currentPage', page)} />
     </div>
    </div>
   </div>
  </>
 )
}
