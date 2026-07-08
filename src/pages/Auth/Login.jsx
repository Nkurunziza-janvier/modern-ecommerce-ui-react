import React from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Helmet } from 'react-helmet-async'
import { loginSchema } from '@/utils/validation'
import Button from '@/components/ui/Button'

export default function Login() {
 const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(loginSchema) })

 const onSubmit = (data) => {
  console.log('Login:', data)
 }

 return (
  <>
   <Helmet><title>Login - ShopPremium</title></Helmet>
   <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
    <div className="w-full max-w-md">
     <div className="bg-white rounded-2xl border border-secondary-100 p-8 shadow-premium">
      <div className="text-center mb-8">
       <Link to="/" className="inline-flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500" />
        <span className="text-xl font-bold text-gray-900">ShopPremium</span>
       </Link>
       <h1 className="text-2xl font-bold text-gray-900">Welcome Back</h1>
       <p className="text-secondary-500 mt-1">Sign in to your account</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
       <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
        <input {...register('email')} type="email" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" placeholder="you@example.com" />
        {errors.email && <p className="text-xs text-danger-500 mt-1">{errors.email.message}</p>}
       </div>
       <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
        <input {...register('password')} type="password" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" placeholder="Enter your password" />
        {errors.password && <p className="text-xs text-danger-500 mt-1">{errors.password.message}</p>}
       </div>
       <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 cursor-pointer">
         <input type="checkbox" className="accent-primary-500 rounded" /> <span className="text-sm text-secondary-500">Remember me</span>
        </label>
        <Link to="/forgot-password" className="text-sm text-primary-500 hover:underline">Forgot Password?</Link>
       </div>
       <Button type="submit" fullWidth size="lg">Sign In</Button>
      </form>

      <div className="mt-6 text-center">
       <p className="text-sm text-secondary-500">Don't have an account? <Link to="/register" className="text-primary-500 font-medium hover:underline">Sign Up</Link></p>
      </div>
     </div>
    </div>
   </div>
  </>
 )
}
