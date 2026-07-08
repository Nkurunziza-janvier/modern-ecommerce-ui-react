import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Button from '@/components/ui/Button'

export default function CookieConsent() {
 const [visible, setVisible] = useState(false)

 useEffect(() => {
  const consent = localStorage.getItem('cookie-consent')
  if (!consent) setVisible(true)
 }, [])

 const accept = () => {
  localStorage.setItem('cookie-consent', 'accepted')
  setVisible(false)
 }

 return (
  <AnimatePresence>
   {visible && (
    <motion.div
     initial={{ opacity: 0, y: 100 }}
     animate={{ opacity: 1, y: 0 }}
     exit={{ opacity: 0, y: 100 }}
     className="fixed bottom-0 left-0 right-0 z-50 p-4"
    >
     <div className="mx-auto max-w-7xl">
      <div className="glass rounded-2xl border border-secondary-200 p-4 sm:p-6 shadow-premium-lg flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
       <div className="flex-1">
        <p className="text-sm text-secondary-600">
         We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
        </p>
       </div>
       <div className="flex items-center gap-3 shrink-0">
        <Button variant="ghost" size="sm" onClick={() => setVisible(false)}>Decline</Button>
        <Button variant="primary" size="sm" onClick={accept}>Accept All</Button>
       </div>
      </div>
     </div>
    </motion.div>
   )}
  </AnimatePresence>
 )
}
