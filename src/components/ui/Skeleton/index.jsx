import React from 'react'
import { cn } from '@/utils/helpers'

export function Skeleton({ className, ...props }) {
 return (
  <div
   className={cn(
    'animate-pulse rounded-xl bg-secondary-200',
    className
   )}
   {...props}
  />
 )
}

export function ProductCardSkeleton() {
 return (
  <div className="bg-white rounded-2xl border border-secondary-100 p-4 space-y-4">
   <Skeleton className="aspect-square rounded-xl" />
   <div className="space-y-3">
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-3 w-1/2" />
    <div className="flex gap-2">
     <Skeleton className="h-4 w-16" />
     <Skeleton className="h-4 w-12" />
    </div>
    <div className="flex gap-2">
     <Skeleton className="h-10 flex-1 rounded-xl" />
     <Skeleton className="h-10 w-10 rounded-xl" />
    </div>
   </div>
  </div>
 )
}

export function ProductGridSkeleton({ count = 8 }) {
 return (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
   {Array.from({ length: count }).map((_, i) => (
    <ProductCardSkeleton key={i} />
   ))}
  </div>
 )
}

export function TableSkeleton({ rows = 5, cols = 5 }) {
 return (
  <div className="space-y-3">
   <div className="flex gap-4">
    {Array.from({ length: cols }).map((_, i) => (
     <Skeleton key={i} className="h-4 flex-1" />
    ))}
   </div>
   {Array.from({ length: rows }).map((_, i) => (
    <div key={i} className="flex gap-4">
     {Array.from({ length: cols }).map((_, j) => (
      <Skeleton key={j} className="h-3 flex-1" />
     ))}
    </div>
   ))}
  </div>
 )
}
