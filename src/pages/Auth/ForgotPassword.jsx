import React from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Button from '@/components/ui/Button'

export default function ForgotPassword() {
 const handleSubmit = (e) => { e.preventDefault() }

 return (
  <>
   <Helmet><title>Forgot Password - ShopPremium</title></Helmet>
   <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
    <div className="w-full max-w-md">
     <div className="bg-white rounded-2xl border border-secondary-100 p-8 shadow-premium">
      <div className="text-center mb-8">
       <h1 className="text-2xl font-bold text-gray-900">Forgot Password?</h1>
       <p className="text-secondary-500 mt-1">Enter your email and we'll send you a reset link</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
       <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
        <input type="email" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" placeholder="you@example.com" />
       </div>
       <Button type="submit" fullWidth size="lg">Send Reset Link</Button>
      </form>
      <div className="mt-6 text-center">
       <Link to="/login" className="text-sm text-primary-500 hover:underline">← Back to Login</Link>
      </div>
     </div>
    </div>
   </div>
  </>
 )
}
