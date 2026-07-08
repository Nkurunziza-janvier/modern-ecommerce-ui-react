import React from 'react'
import { HiPlus, HiPencil, HiTrash } from 'react-icons/hi2'
import Button from '@/components/ui/Button'

export default function Addresses() {
 const addresses = [
  { id: 1, name: 'Home', street: '123 Main St', city: 'New York', state: 'NY', zip: '10001', country: 'United States', default: true },
  { id: 2, name: 'Office', street: '456 Business Ave', city: 'Brooklyn', state: 'NY', zip: '11201', country: 'United States', default: false },
 ]

 return (
  <div className="space-y-6">
   <div className="flex items-center justify-between">
    <h2 className="text-2xl font-bold text-gray-900">My Addresses</h2>
    <Button size="sm" icon={<HiPlus className="w-4 h-4" />}>Add New</Button>
   </div>
   <div className="grid sm:grid-cols-2 gap-4">
    {addresses.map(addr => (
     <div key={addr.id} className="p-5 rounded-2xl bg-white border border-secondary-100 card-hover relative">
      {addr.default && <span className="absolute top-3 right-3 text-[10px] font-semibold uppercase text-primary-500 bg-primary-50 px-2 py-0.5 rounded-full">Default</span>}
      <h3 className="font-semibold text-gray-900 mb-2">{addr.name}</h3>
      <p className="text-sm text-secondary-500">{addr.street}</p>
      <p className="text-sm text-secondary-500">{addr.city}, {addr.state} {addr.zip}</p>
      <p className="text-sm text-secondary-500">{addr.country}</p>
      <div className="flex items-center gap-3 mt-4 pt-3 border-t border-secondary-100">
       <button className="text-xs text-primary-500 hover:underline flex items-center gap-1"><HiPencil className="w-3 h-3" /> Edit</button>
       <button className="text-xs text-danger-500 hover:underline flex items-center gap-1"><HiTrash className="w-3 h-3" /> Delete</button>
      </div>
     </div>
    ))}
   </div>
  </div>
 )
}
