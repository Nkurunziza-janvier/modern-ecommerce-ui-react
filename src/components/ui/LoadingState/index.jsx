import React from 'react'
import Spinner from '@/components/ui/Spinner'
import Logo from '@/components/ui/Logo'

export default function LoadingState({ message = 'Loading...' }) {
 return (
  <div className="flex flex-col items-center justify-center py-16 gap-4">
   <Spinner size="lg" />
   <p className="text-secondary-500 text-sm">{message}</p>
  </div>
 )
}

export function LoadingScreen() {
 return (
  <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
   <div className="mb-8">
    <Logo size="lg" />
   </div>
   <Spinner size="xl" />
  </div>
 )
}
