import React, { Suspense } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import AppRoutes from '@/routes'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { CartProvider } from '@/contexts/CartContext'
import { WishlistProvider } from '@/contexts/WishlistContext'
import { CompareProvider } from '@/contexts/CompareContext'
import LoadingState, { LoadingScreen } from '@/components/ui/LoadingState'
import BackToTop from '@/components/ui/BackToTop'
import CookieConsent from '@/components/ui/CookieConsent'
import ToastContainer from '@/components/ui/Toast'

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <CartProvider>
          <WishlistProvider>
            <CompareProvider>
              <Suspense fallback={<LoadingScreen />}>
                <AnimatePresence mode="wait">
                  <AppRoutes />
                </AnimatePresence>
              </Suspense>
              <BackToTop />
              <CookieConsent />
              <ToastContainer />
            </CompareProvider>
          </WishlistProvider>
        </CartProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
