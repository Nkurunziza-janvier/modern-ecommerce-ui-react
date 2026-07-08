import React from 'react'
import { Link } from 'react-router-dom'
import { HiChevronRight } from 'react-icons/hi2'
import Badge from '@/components/ui/Badge'

const orders = [
 { id: 'ORD-2026001', date: '2026-03-15', status: 'Delivered', total: 299.99, items: 2 },
 { id: 'ORD-2026002', date: '2026-03-10', status: 'Processing', total: 449.99, items: 1 },
 { id: 'ORD-2026003', date: '2026-03-05', status: 'Shipped', total: 189.99, items: 3 },
]

const statusColors = { Delivered: 'success', Processing: 'warning', Shipped: 'info', Cancelled: 'danger' }

export default function Orders() {
 return (
  <div className="space-y-6">
   <h2 className="text-2xl font-bold text-gray-900">My Orders</h2>
   <div className="space-y-4">
    {orders.map(order => (
     <Link key={order.id} to={`/account/orders/${order.id}`} className="flex items-center justify-between p-5 rounded-2xl bg-white border border-secondary-100 card-hover">
      <div className="space-y-1">
       <p className="font-semibold text-gray-900">{order.id}</p>
       <p className="text-xs text-secondary-500">{order.date} · {order.items} item{order.items > 1 ? 's' : ''}</p>
      </div>
      <div className="flex items-center gap-4">
       <Badge variant={statusColors[order.status]}>{order.status}</Badge>
       <span className="font-semibold text-gray-900">${order.total}</span>
       <HiChevronRight className="w-4 h-4 text-secondary-400" />
      </div>
     </Link>
    ))}
   </div>
  </div>
 )
}
