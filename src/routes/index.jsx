import React, { lazy } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import MainLayout from '@/components/layout/MainLayout'

const Home = lazy(() => import('@/pages/Home'))
const Shop = lazy(() => import('@/pages/Shop'))
const ProductDetails = lazy(() => import('@/pages/ProductDetails'))
const Cart = lazy(() => import('@/pages/Cart'))
const Checkout = lazy(() => import('@/pages/Checkout'))
const Wishlist = lazy(() => import('@/pages/Wishlist'))
const Compare = lazy(() => import('@/pages/Compare'))
const Blog = lazy(() => import('@/pages/Blog'))
const SingleBlog = lazy(() => import('@/pages/Blog/SingleBlog'))
const About = lazy(() => import('@/pages/Static/About'))
const Contact = lazy(() => import('@/pages/Static/Contact'))
const FAQ = lazy(() => import('@/pages/Static/FAQ'))
const PrivacyPolicy = lazy(() => import('@/pages/Static/PrivacyPolicy'))
const Terms = lazy(() => import('@/pages/Static/Terms'))
const NotFound = lazy(() => import('@/pages/Static/NotFound'))
const Login = lazy(() => import('@/pages/Auth/Login'))
const Register = lazy(() => import('@/pages/Auth/Register'))
const ForgotPassword = lazy(() => import('@/pages/Auth/ForgotPassword'))
const Dashboard = lazy(() => import('@/pages/Dashboard'))
const DashboardOverview = lazy(() => import('@/pages/Dashboard/Overview'))
const DashboardOrders = lazy(() => import('@/pages/Dashboard/Orders'))
const DashboardOrderDetails = lazy(() => import('@/pages/Dashboard/OrderDetails'))
const DashboardAddresses = lazy(() => import('@/pages/Dashboard/Addresses'))
const DashboardProfile = lazy(() => import('@/pages/Dashboard/Profile'))
const DashboardWishlist = lazy(() => import('@/pages/Dashboard/Wishlist'))
const DashboardReviews = lazy(() => import('@/pages/Dashboard/Reviews'))
const Categories = lazy(() => import('@/pages/Categories'))
const FlashSale = lazy(() => import('@/pages/FlashSale'))
const NewArrivals = lazy(() => import('@/pages/NewArrivals'))
const OrderSuccess = lazy(() => import('@/pages/Checkout/OrderSuccess'))
const TrackOrder = lazy(() => import('@/pages/TrackOrder'))

export default function AppRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:slug" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/checkout/success" element={<OrderSuccess />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<SingleBlog />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/flash-sale" element={<FlashSale />} />
          <Route path="/new-arrivals" element={<NewArrivals />} />
          <Route path="/track-order" element={<TrackOrder />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/account" element={<Dashboard />}>
            <Route index element={<DashboardOverview />} />
            <Route path="orders" element={<DashboardOrders />} />
            <Route path="orders/:id" element={<DashboardOrderDetails />} />
            <Route path="addresses" element={<DashboardAddresses />} />
            <Route path="profile" element={<DashboardProfile />} />
            <Route path="wishlist" element={<DashboardWishlist />} />
            <Route path="reviews" element={<DashboardReviews />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AnimatePresence>
  )
}
