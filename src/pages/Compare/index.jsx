import React from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { HiArrowsRightLeft, HiXMark } from 'react-icons/hi2'
import { useCompare } from '@/contexts/CompareContext'
import Button from '@/components/ui/Button'
import EmptyState from '@/components/ui/EmptyState'

export default function Compare() {
 const { items, removeFromCompare, clearCompare } = useCompare()

 if (items.length === 0) {
  return (
   <>
    <Helmet><title>Compare Products - ShopPremium</title></Helmet>
    <div className="container-premium py-20">
     <EmptyState icon={HiArrowsRightLeft} title="No products to compare" description="Add products to compare their features side by side." action={{ label: 'Browse Products', to: '/shop' }} />
    </div>
   </>
  )
 }

 const specs = ['price', 'rating', 'category', 'brand', ...Object.keys(items[0]?.specs || {})]

 return (
  <>
   <Helmet><title>Compare Products - ShopPremium</title></Helmet>
   <div className="container-premium py-8">
    <div className="flex items-center justify-between mb-8">
     <h1 className="text-3xl font-bold text-gray-900">Compare Products ({items.length})</h1>
     <button onClick={clearCompare} className="text-sm text-danger-500 hover:underline">Clear All</button>
    </div>

    <div className="overflow-x-auto">
     <table className="w-full min-w-[600px]">
      <thead>
       <tr>
        <th className="w-40 text-left pb-4" />
        {items.map(item => (
         <th key={item.id} className="text-center pb-4 px-4">
          <div className="relative inline-block">
           <button onClick={() => removeFromCompare(item)} className="absolute -top-2 -right-2 p-1 rounded-full bg-danger-500 text-white hover:bg-danger-600 transition-colors">
            <HiXMark className="w-3 h-3" />
           </button>
           <img src={item.images[0]} alt={item.name} className="w-32 h-32 rounded-xl object-cover mx-auto" />
           <p className="text-sm font-semibold mt-2">{item.name}</p>
          </div>
         </th>
        ))}
       </tr>
      </thead>
      <tbody>
       {specs.map(spec => (
        <tr key={spec} className="border-t border-secondary-100">
         <td className="py-3 text-sm font-medium text-gray-900 capitalize">{spec}</td>
         {items.map(item => (
          <td key={item.id} className="py-3 text-sm text-secondary-500 text-center px-4">
           {spec === 'price' ? `$${item.price}` :
            spec === 'rating' ? `${item.rating} / 5` :
            spec === 'category' ? item.category :
            spec === 'brand' ? item.brand :
            item.specs?.[spec] || item[spec] || '-'}
          </td>
         ))}
        </tr>
       ))}
      </tbody>
     </table>
    </div>
   </div>
  </>
 )
}
