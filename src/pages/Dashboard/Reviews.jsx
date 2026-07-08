import React from 'react'
import { HiStar } from 'react-icons/hi2'
import EmptyState from '@/components/ui/EmptyState'
import Rating from '@/components/ui/Rating'

export default function DashboardReviews() {
 const reviews = []

 if (reviews.length === 0) {
  return <EmptyState icon={HiStar} title="No reviews yet" description="You haven't reviewed any products yet." action={{ label: 'Shop Products', to: '/shop' }} />
 }

 return (
  <div className="space-y-4">
   <h2 className="text-2xl font-bold text-gray-900">My Reviews</h2>
   {reviews.map((review, i) => (
    <div key={i} className="p-5 rounded-2xl bg-white border border-secondary-100 space-y-2">
     <div className="flex items-center gap-3">
      <img src={review.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
      <div>
       <p className="font-medium text-gray-900">{review.productName}</p>
       <Rating value={review.rating} size="xs" showValue={false} />
      </div>
     </div>
     <p className="text-sm text-secondary-500">{review.comment}</p>
    </div>
   ))}
  </div>
 )
}
