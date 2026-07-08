import React from 'react'
import { Link } from 'react-router-dom'
import { HiHeart } from 'react-icons/hi2'
import Logo from '@/components/ui/Logo'

const footerLinks = {
  shop: {
    title: 'Shop',
    links: [
      { label: 'All Products', path: '/shop' },
      { label: 'New Arrivals', path: '/new-arrivals' },
      { label: 'Best Sellers', path: '/best-sellers' },
      { label: 'Flash Sale', path: '/flash-sale' },
      { label: 'Featured Products', path: '/featured' },
      { label: 'Brands', path: '/brands' },
      { label: 'Gift Cards', path: '/gift-cards' },
    ],
  },
  customer: {
    title: 'Customer Service',
    links: [
      { label: 'Help Center', path: '/help' },
      { label: 'Track Order', path: '/track-order' },
      { label: 'Returns & Exchanges', path: '/returns' },
      { label: 'Shipping Info', path: '/shipping-policy' },
      { label: 'Contact Us', path: '/contact' },
      { label: 'FAQ', path: '/faq' },
    ],
  },
  company: {
    title: 'Company',
    links: [
      { label: 'About Us', path: '/about' },
      { label: 'Careers', path: '/careers' },
      { label: 'Blog', path: '/blog' },
      { label: 'Press', path: '/press' },
      { label: 'Privacy Policy', path: '/privacy-policy' },
      { label: 'Terms of Service', path: '/terms' },
    ],
  },
}

export default function Footer() {
  return (
    <footer className="bg-secondary-900 text-white">
      <div className="border-b border-secondary-800">
        <div className="container-premium py-12 sm:py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl sm:text-3xl font-bold mb-3">Stay in the Loop</h3>
            <p className="text-secondary-300 mb-8">Subscribe to get exclusive offers, new arrivals, and insider-only deals.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3.5 rounded-xl bg-secondary-800 border border-secondary-700 text-white placeholder-secondary-400 focus:ring-2 focus:ring-primary-500 outline-none"
              />
              <button className="px-6 py-3.5 rounded-xl bg-primary-500 text-white font-medium hover:bg-primary-600 transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="container-premium py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="mb-6 inline-block">
              <Logo />
            </Link>
            <p className="text-secondary-300 text-sm leading-relaxed mb-6">
              Premium products curated for those who appreciate quality. We bring you the best from around the world.
            </p>
            <div className="flex items-center gap-3">
              {['facebook', 'twitter', 'instagram', 'youtube'].map(social => (
                <a key={social} href="#" className="w-9 h-9 rounded-lg bg-secondary-800 flex items-center justify-center hover:bg-primary-500 transition-colors text-secondary-400 hover:text-white text-xs capitalize">
                  {social[0].toUpperCase()}
                </a>
              ))}
            </div>
          </div>

          {Object.values(footerLinks).map(section => (
            <div key={section.title}>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-secondary-200">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map(link => (
                  <li key={link.label}>
                    <Link to={link.path} className="text-sm text-secondary-400 hover:text-primary-400 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-secondary-800">
        <div className="container-premium py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-secondary-500">
            &copy; {new Date().getFullYear()} ShopPremium. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-secondary-500">
            <p className="flex items-center gap-1">
              Made with <HiHeart className="w-4 h-4 text-danger-500" /> by ShopPremium
            </p>
            <span className="hidden sm:inline text-secondary-700">|</span>
            <p className="hidden sm:flex items-center gap-2">
              <span>Visa</span>
              <span className="text-secondary-700">|</span>
              <span>Mastercard</span>
              <span className="text-secondary-700">|</span>
              <span>PayPal</span>
              <span className="text-secondary-700">|</span>
              <span>Amex</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
