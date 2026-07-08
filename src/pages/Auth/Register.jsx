import React from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Helmet } from 'react-helmet-async'
import { registerSchema } from '@/utils/validation'
import Button from '@/components/ui/Button'

export default function Register() {
 const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(registerSchema) })

 const onSubmit = (data) => {
  console.log('Register:', data)
 }

 return (
  <>
   <Helmet><title>Create Account - ShopPremium</title></Helmet>
   <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
    <div className="w-full max-w-md">
     <div className="bg-white rounded-2xl border border-secondary-100 p-8 shadow-premium">
      <div className="text-center mb-8">
       <Link to="/" className="inline-flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500" />
        <span className="text-xl font-bold text-gray-900">ShopPremium</span>
       </Link>
       <h1 className="text-2xl font-bold text-gray-900">Create Account</h1>
       <p className="text-secondary-500 mt-1">Join our premium community</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
       <div className="grid grid-cols-2 gap-4">
        <div>
         <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
         <input {...register('firstName')} className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" placeholder="John" />
         {errors.firstName && <p className="text-xs text-danger-500 mt-1">{errors.firstName.message}</p>}
        </div>
        <div>
         <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
         <input {...register('lastName')} className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" placeholder="Doe" />
         {errors.lastName && <p className="text-xs text-danger-500 mt-1">{errors.lastName.message}</p>}
        </div>
       </div>
       <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
        <input {...register('email')} type="email" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" placeholder="you@example.com" />
        {errors.email && <p className="text-xs text-danger-500 mt-1">{errors.email.message}</p>}
       </div>
       <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
        <input {...register('password')} type="password" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" placeholder="Create a strong password" />
        {errors.password && <p className="text-xs text-danger-500 mt-1">{errors.password.message}</p>}
       </div>
       <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm Password</label>
        <input {...register('confirmPassword')} type="password" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" placeholder="Confirm your password" />
        {errors.confirmPassword && <p className="text-xs text-danger-500 mt-1">{errors.confirmPassword.message}</p>}
       </div>
       <Button type="submit" fullWidth size="lg">Create Account</Button>
      </form>

      <div className="mt-6 text-center">
       <p className="text-sm text-secondary-500">Already have an account? <Link to="/login" className="text-primary-500 font-medium hover:underline">Sign In</Link></p>
      </div>
     </div>
    </div>
   </div>
  </>
 )
}
