import React from 'react'
import Button from '@/components/ui/Button'

export default function Profile() {
 return (
  <div className="space-y-6">
   <h2 className="text-2xl font-bold text-gray-900">Profile Settings</h2>
   <div className="p-6 rounded-2xl bg-white border border-secondary-100">
    <form className="space-y-4">
     <div className="grid sm:grid-cols-2 gap-4">
      <div>
       <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
       <input type="text" defaultValue="John" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
      </div>
      <div>
       <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
       <input type="text" defaultValue="Doe" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
      </div>
      <div>
       <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
       <input type="email" defaultValue="john@example.com" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
      </div>
      <div>
       <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
       <input type="tel" defaultValue="+1 (555) 123-4567" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
      </div>
     </div>
     <Button type="submit">Save Changes</Button>
    </form>
   </div>

   <div className="p-6 rounded-2xl bg-white border border-secondary-100">
    <h3 className="font-semibold text-gray-900 mb-4">Change Password</h3>
    <form className="space-y-4 max-w-md">
     <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">Current Password</label>
      <input type="password" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
     </div>
     <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">New Password</label>
      <input type="password" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
     </div>
     <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm New Password</label>
      <input type="password" className="w-full px-4 py-2.5 rounded-xl bg-secondary-50 border-0 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
     </div>
     <Button type="submit">Update Password</Button>
    </form>
   </div>
  </div>
 )
}
