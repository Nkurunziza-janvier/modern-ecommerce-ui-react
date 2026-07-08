import React from 'react'
import { Link } from 'react-router-dom'
import { HiChevronRight, HiHome } from 'react-icons/hi2'

export default function Breadcrumb({ items = [] }) {
 return (
  <nav aria-label="Breadcrumb" className="mb-6">
   <ol className="flex items-center gap-1.5 text-sm">
    <li>
     <Link to="/" className="flex items-center gap-1 text-secondary-400 hover:text-primary-500 transition-colors">
      <HiHome className="w-4 h-4" />
     </Link>
    </li>
    {items.map((item, index) => (
     <li key={index} className="flex items-center gap-1.5">
      <HiChevronRight className="w-3.5 h-3.5 text-secondary-300" />
      {index < items.length - 1 ? (
       <Link to={item.path} className="text-secondary-500 hover:text-primary-500 transition-colors">
        {item.label}
       </Link>
      ) : (
       <span className="text-secondary-900 font-medium" aria-current="page">
        {item.label}
       </span>
      )}
     </li>
    ))}
   </ol>
  </nav>
 )
}
