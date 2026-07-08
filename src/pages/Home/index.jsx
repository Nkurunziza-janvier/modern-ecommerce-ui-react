import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { HiArrowRight, HiShieldCheck, HiTruck, HiArrowPath, HiPhone } from 'react-icons/hi2'
import ProductCard from '@/components/product/ProductCard'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Countdown from '@/components/ui/Countdown'
import { products, categories, brands } from '@/data/products'

const fadeUp = {
 initial: { opacity: 0, y: 30 },
 whileInView: { opacity: 1, y: 0 },
 viewport: { once: true, margin: '-50px' },
 transition: { duration: 0.5 },
}

const stagger = {
 initial: { opacity: 0 },
 whileInView: { opacity: 1 },
 viewport: { once: true },
 transition: { staggerChildren: 0.1 },
}

export default function Home() {
 const featured = products.filter(p => p.isFeatured).slice(0, 8)
 const trending = products.filter(p => p.isTrending).slice(0, 8)
 const newArrivals = products.filter(p => p.isNew).slice(0, 8)

 return (
  <>
   <Helmet>
    <title>ShopPremium - Your Premium Shopping Destination</title>
    <meta name="description" content="Discover premium products curated for quality. Shop the latest in electronics, fashion, home & living, and more." />
   </Helmet>

   {/* Hero Section */}
   <section className="relative overflow-hidden bg-gradient-to-br from-secondary-50 via-white to-primary-50">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-200/20 via-transparent to-transparent" />
    <div className="container-premium relative">
     <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[70vh] py-12 lg:py-0">
      <div className="space-y-8">
       <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-700 text-sm font-medium">
         <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
         New Season Collection 2026
        </span>
       </motion.div>
       <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-[1.1] tracking-tight"
       >
        Elevate Your{' '}
        <span className="text-gradient">Style</span>
        <br />With Premium Picks
       </motion.h1>
       <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-lg sm:text-xl text-secondary-500 max-w-lg leading-relaxed"
       >
        Curated collections from the world's finest brands. Discover products that define quality and craftsmanship.
       </motion.p>
       <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-col sm:flex-row gap-4"
       >
        <Link to="/shop">
         <Button size="xl" className="text-base px-10">
          Shop Now <HiArrowRight className="w-5 h-5" />
         </Button>
        </Link>
        <Link to="/collection">
         <Button variant="outline" size="xl" className="text-base px-10">
          View Collections
         </Button>
        </Link>
       </motion.div>
       <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="flex items-center gap-8 pt-4"
       >
        {['Free Shipping', '30-Day Returns', '24/7 Support'].map(item => (
         <div key={item} className="flex items-center gap-2 text-sm text-secondary-500">
          <span className="w-1.5 h-1.5 rounded-full bg-success-500" />
          {item}
         </div>
        ))}
       </motion.div>
      </div>
      <motion.div
       initial={{ opacity: 0, scale: 0.9 }}
       animate={{ opacity: 1, scale: 1 }}
       transition={{ duration: 0.7, delay: 0.2 }}
       className="relative hidden lg:block"
      >
       <div className="relative aspect-square">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-[3rem] transform rotate-6" />
        <img
         src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80"
         alt="Hero"
         className="w-full h-full object-cover rounded-[2rem] shadow-2xl"
        />
        <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5">
         <p className="text-sm text-secondary-500">Trending Now</p>
         <p className="text-2xl font-bold text-gray-900">2,847+</p>
         <p className="text-xs text-secondary-400">Products sold today</p>
        </div>
        <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-5">
         <div className="flex items-center gap-2 mb-1">
          {[1,2,3,4,5].map(i => <span key={i} className="text-warning-400 text-sm">★</span>)}
         </div>
         <p className="text-sm font-medium text-gray-900">4.9 Average Rating</p>
         <p className="text-xs text-secondary-400">From 50k+ reviews</p>
        </div>
       </div>
      </motion.div>
     </div>
    </div>
   </section>

   {/* Trust Bar */}
   <section className="border-y border-secondary-100">
    <div className="container-premium py-6">
     <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {[
       { icon: HiTruck, title: 'Free Shipping', desc: 'On orders over $50' },
       { icon: HiShieldCheck, title: 'Secure Payment', desc: '100% secure checkout' },
       { icon: HiArrowPath, title: 'Easy Returns', desc: '30-day return policy' },
       { icon: HiPhone, title: '24/7 Support', desc: 'Dedicated support team' },
      ].map((item, i) => (
       <motion.div key={i} {...fadeUp} className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
         <item.icon className="w-6 h-6 text-primary-500" />
        </div>
        <div>
         <p className="text-sm font-semibold text-gray-900">{item.title}</p>
         <p className="text-xs text-secondary-500">{item.desc}</p>
        </div>
       </motion.div>
      ))}
     </div>
    </div>
   </section>

   {/* Categories */}
   <section className="section-padding">
    <div className="container-premium">
     <motion.div {...fadeUp} className="flex items-end justify-between mb-10">
      <div>
       <span className="text-xs font-semibold text-primary-500 uppercase tracking-widest">Categories</span>
       <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">Shop by Category</h2>
      </div>
      <Link to="/categories" className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary-500 hover:text-primary-600 transition-colors">
       View All <HiArrowRight className="w-4 h-4" />
      </Link>
     </motion.div>
     <motion.div {...stagger} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
      {categories.slice(0, 8).map(cat => (
       <motion.div key={cat.id} variants={fadeUp}>
        <Link to={`/shop?category=${cat.slug}`} className="group block relative rounded-2xl overflow-hidden aspect-[4/3]">
         <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
         <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-semibold text-lg">{cat.name}</h3>
          <p className="text-white/70 text-sm">{cat.count} Products</p>
         </div>
        </Link>
       </motion.div>
      ))}
     </motion.div>
    </div>
   </section>

   {/* Flash Sale */}
   <section className="section-padding bg-gradient-to-r from-danger-500 via-danger-600 to-rose-600">
    <div className="container-premium">
     <div className="grid lg:grid-cols-2 gap-12 items-center">
      <motion.div {...fadeUp} className="space-y-6">
       <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-medium">
        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
        Limited Time Offer
       </span>
       <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
        Flash Sale
        <br />
        <span className="text-yellow-300">Up to 60% Off</span>
       </h2>
       <p className="text-white/80 text-lg">Grab the best deals before they're gone. Limited stock available.</p>
       <Countdown targetDate="2026-12-31" />
       <Link to="/flash-sale">
        <Button variant="secondary" size="xl" className="!bg-white !text-danger-600 hover:!bg-gray-100">
         Shop Flash Sale <HiArrowRight className="w-5 h-5" />
        </Button>
       </Link>
      </motion.div>
      <motion.div
       initial={{ opacity: 0, x: 30 }}
       whileInView={{ opacity: 1, x: 0 }}
       viewport={{ once: true }}
       className="grid grid-cols-2 gap-4"
      >
       {products.filter(p => p.discount >= 20).slice(0, 4).map(product => (
        <Link key={product.id} to={`/product/${product.slug}`} className="group bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-colors">
         <img src={product.images[0]} alt={product.name} className="w-full aspect-square object-cover rounded-xl mb-3 group-hover:scale-105 transition-transform duration-300" />
         <p className="text-white text-sm font-medium truncate">{product.name}</p>
         <div className="flex items-center gap-2 mt-1">
          <span className="text-white font-bold">${product.price}</span>
          <span className="text-white/60 text-xs line-through">${product.comparePrice}</span>
          <span className="text-yellow-300 text-xs font-bold">-{product.discount}%</span>
         </div>
        </Link>
       ))}
      </motion.div>
     </div>
    </div>
   </section>

   {/* Featured Products */}
   <section className="section-padding">
    <div className="container-premium">
     <motion.div {...fadeUp} className="flex items-end justify-between mb-10">
      <div>
       <span className="text-xs font-semibold text-primary-500 uppercase tracking-widest">Featured</span>
       <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">Featured Products</h2>
       <p className="text-secondary-500 mt-2">Hand-picked selections just for you</p>
      </div>
      <Link to="/shop" className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary-500 hover:text-primary-600">
       View All <HiArrowRight className="w-4 h-4" />
      </Link>
     </motion.div>
     <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {featured.map(product => (
       <ProductCard key={product.id} product={product} />
      ))}
     </div>
    </div>
   </section>

   {/* Banner */}
   <section className="container-premium section-padding pt-0">
    <motion.div {...fadeUp} className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-accent-600 via-accent-700 to-primary-700">
     <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
     <div className="relative grid md:grid-cols-2 gap-8 items-center p-8 sm:p-12 lg:p-16">
      <div className="space-y-4">
       <span className="text-white/80 text-sm font-medium uppercase tracking-wider">Premium Membership</span>
       <h3 className="text-3xl sm:text-4xl font-bold text-white">Join Premium Club</h3>
       <p className="text-white/80 text-lg">Get exclusive access to members-only deals, early bird discounts, and free shipping on all orders.</p>
       <Button variant="secondary" size="xl" className="!bg-white !text-accent-700 hover:!bg-gray-100 mt-4">
        Learn More <HiArrowRight className="w-5 h-5" />
       </Button>
      </div>
      <div className="hidden md:block">
       <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80" alt="Premium" className="w-full rounded-2xl shadow-2xl" />
      </div>
     </div>
    </motion.div>
   </section>

   {/* New Arrivals */}
   <section className="section-padding bg-secondary-50">
    <div className="container-premium">
     <motion.div {...fadeUp} className="flex items-end justify-between mb-10">
      <div>
       <span className="text-xs font-semibold text-primary-500 uppercase tracking-widest">New</span>
       <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">New Arrivals</h2>
       <p className="text-secondary-500 mt-2">The latest products added to our store</p>
      </div>
      <Link to="/new-arrivals" className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary-500 hover:text-primary-600">
       View All <HiArrowRight className="w-4 h-4" />
      </Link>
     </motion.div>
     <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {newArrivals.map(product => (
       <ProductCard key={product.id} product={product} />
      ))}
     </div>
    </div>
   </section>

   {/* Brands */}
   <section className="section-padding">
    <div className="container-premium">
     <motion.div {...fadeUp} className="text-center mb-12">
      <span className="text-xs font-semibold text-primary-500 uppercase tracking-widest">Brands</span>
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">Featured Brands</h2>
     </motion.div>
     <motion.div {...stagger} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6">
      {brands.slice(0, 10).map(brand => (
       <motion.div key={brand.id} variants={fadeUp}>
        <Link to={`/shop?brand=${brand.slug}`} className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-secondary-50 border border-secondary-100 hover:border-primary-200:border-primary-800 transition-all card-hover">
         <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
          <span className="text-xl font-bold text-primary-500">{brand.name[0]}</span>
         </div>
         <div className="text-center">
          <p className="font-semibold text-gray-900 text-sm">{brand.name}</p>
          <p className="text-xs text-secondary-500">{brand.productCount} Products</p>
         </div>
        </Link>
       </motion.div>
      ))}
     </motion.div>
    </div>
   </section>

   {/* Trending Products */}
   <section className="section-padding bg-secondary-50">
    <div className="container-premium">
     <motion.div {...fadeUp} className="flex items-end justify-between mb-10">
      <div>
       <span className="text-xs font-semibold text-primary-500 uppercase tracking-widest">Trending</span>
       <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">Trending Now</h2>
       <p className="text-secondary-500 mt-2">Most popular products this week</p>
      </div>
      <Link to="/shop" className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary-500 hover:text-primary-600">
       View All <HiArrowRight className="w-4 h-4" />
      </Link>
     </motion.div>
     <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {trending.map(product => (
       <ProductCard key={product.id} product={product} />
      ))}
     </div>
    </div>
   </section>

   {/* Features */}
   <section className="section-padding">
    <div className="container-premium">
     <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
       { title: 'Premium Quality', desc: 'Every product is carefully curated for premium quality and durability.', icon: '✦' },
       { title: 'Fast Delivery', desc: 'Free shipping on orders over $50 with express delivery options available.', icon: '↗' },
       { title: 'Satisfaction Guaranteed', desc: 'Not satisfied? Return any item within 30 days for a full refund.', icon: '✓' },
      ].map((item, i) => (
       <motion.div key={i} {...fadeUp} className="p-6 rounded-2xl bg-secondary-50 border border-secondary-100 card-hover">
        <span className="text-2xl mb-4 block">{item.icon}</span>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
        <p className="text-secondary-500 text-sm leading-relaxed">{item.desc}</p>
       </motion.div>
      ))}
     </div>
    </div>
   </section>
  </>
 )
}
