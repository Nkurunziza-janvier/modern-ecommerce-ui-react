export const SITE_NAME = 'ShopPremium'
export const SITE_DESCRIPTION = 'Your Premium Shopping Destination'
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

export const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
  { label: 'Categories', path: '/categories' },
  { label: 'Brands', path: '/brands' },
  { label: 'Sale', path: '/flash-sale' },
  { label: 'New Arrivals', path: '/new-arrivals' },
  { label: 'Blog', path: '/blog' },
]

export const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
]

export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
]

export const SORT_OPTIONS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Best Rated', value: 'rating' },
  { label: 'Most Popular', value: 'popular' },
  { label: 'Discount', value: 'discount' },
]

export const ITEMS_PER_PAGE = 12

export const SHIPPING_METHODS = [
  { id: 'standard', label: 'Standard Shipping', price: 4.99, days: '5-7 business days' },
  { id: 'express', label: 'Express Shipping', price: 12.99, days: '2-3 business days' },
  { id: 'overnight', label: 'Overnight Shipping', price: 24.99, days: '1 business day' },
  { id: 'free', label: 'Free Shipping', price: 0, days: '7-10 business days', minOrder: 50 },
]

export const ORDER_STATUS = {
  PENDING: { label: 'Pending', color: 'warning' },
  CONFIRMED: { label: 'Confirmed', color: 'info' },
  PROCESSING: { label: 'Processing', color: 'info' },
  SHIPPED: { label: 'Shipped', color: 'primary' },
  DELIVERED: { label: 'Delivered', color: 'success' },
  CANCELLED: { label: 'Cancelled', color: 'danger' },
  RETURNED: { label: 'Returned', color: 'danger' },
}
