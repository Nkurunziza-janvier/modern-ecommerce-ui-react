import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import {
  HiArrowRight, HiShieldCheck, HiTruck, HiArrowPath, HiPhone,
  HiStar, HiSparkles, HiFire, HiChevronRight, HiCube, HiUserGroup,
} from 'react-icons/hi2'
import { products, categories, brands } from '@/data/products'
import ProductCard from '@/components/product/ProductCard'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Countdown from '@/components/ui/Countdown'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.5 },
}

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 },
}

const fadeUpChild = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.5 },
}

const testimonials = [
  {
    id: 1, name: 'Sarah Mitchell', role: 'Fashion Blogger',
    content: 'The quality of products exceeded my expectations. Fast shipping and beautiful packaging. My new go-to for premium shopping.', rating: 5,
  },
  {
    id: 2, name: 'James Chen', role: 'Interior Designer',
    content: 'Exceptional curation and attention to detail. Every piece feels thoughtfully selected. The customer service is world-class.', rating: 5,
  },
  {
    id: 3, name: 'Emily Rodriguez', role: 'Lifestyle Influencer',
    content: 'I love how easy it is to find exactly what I need. The filters are intuitive and the product quality is consistently outstanding.', rating: 4,
  },
]

const featuredProducts = products.filter(p => p.isFeatured).slice(0, 8)
const trendingProducts = products.filter(p => p.isTrending).slice(0, 8)

export default function Home() {
  return (
    <>
      <Helmet>
        <title>ShopPremium – Discover Curated Products</title>
        <meta name="description" content="Shop premium curated products with fast shipping, secure payments, and exceptional quality." />
      </Helmet>

      <section className="bg-white">
        <div className="container-premium">
          <div className="section-padding flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
            <motion.div className="flex-1 text-center lg:text-left" {...fadeUp}>
              <Badge variant="primary" className="mb-6 inline-flex items-center gap-2 px-4 py-2 text-sm">
                <HiSparkles className="h-4 w-4" /> Premium Collection 2026
              </Badge>
              <h1 className="text-gradient mb-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Discover Premium Products
              </h1>
              <p className="mb-8 max-w-2xl text-lg leading-relaxed text-secondary-500 lg:text-xl">
                Curated for those who refuse to compromise. Explore hand-picked collections
                from the world&apos;s most respected brands, delivered to your doorstep.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link to="/shop">
                  <Button size="lg" className="group gap-2">
                    Shop Now
                    <HiArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link to="/categories">
                  <Button variant="outline" size="lg" className="group gap-2">
                    Explore Collections
                    <HiChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
              <motion.div className="mt-12 grid grid-cols-3 gap-6 border-t border-secondary-100 pt-8" {...staggerContainer}>
                {[
                  { value: '10K+', label: 'Products', icon: HiCube },
                  { value: '50K+', label: 'Happy Customers', icon: HiUserGroup },
                  { value: '4.9', label: 'Avg Rating', icon: HiStar },
                ].map(stat => (
                  <motion.div key={stat.label} className="text-center lg:text-left" {...fadeUpChild}>
                    <stat.icon className="mx-auto mb-2 h-5 w-5 text-primary-500 lg:mx-0" />
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm text-secondary-500">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              className="relative flex-1"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-2xl border border-secondary-100 shadow-premium-lg">
                <img
                  src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=600&q=80"
                  alt="Featured collection"
                  className="h-full w-full rounded-xl object-cover"
                />
                <div className="absolute -left-3 top-6 rounded-xl bg-white p-3 shadow-premium border border-secondary-100">
                  <div className="flex items-center gap-2">
                    <HiSparkles className="h-4 w-4 text-primary-500" />
                    <span className="text-xs font-medium text-gray-900">Premium Quality</span>
                  </div>
                </div>
                <div className="absolute -bottom-3 -right-3 rounded-xl bg-white p-3 shadow-premium border border-secondary-100">
                  <div className="flex items-center gap-2">
                    <HiStar className="h-4 w-4 text-yellow-500" />
                    <span className="text-xs font-medium text-gray-900">Top Rated</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-white border-t border-secondary-100">
        <div className="container-premium">
          <div className="py-8 grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { icon: HiTruck, title: 'Free Shipping', desc: 'On orders over $50' },
              { icon: HiShieldCheck, title: 'Secure Payment', desc: '256-bit encrypted' },
              { icon: HiArrowPath, title: 'Easy Returns', desc: '30-day return policy' },
              { icon: HiPhone, title: '24/7 Support', desc: 'Dedicated help center' },
            ].map(item => (
              <motion.div key={item.title} className="flex items-center gap-4" {...fadeUp}>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-500">
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">{item.title}</h3>
                  <p className="text-xs text-secondary-500">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white border-t border-secondary-100">
        <div className="container-premium">
          <div className="section-padding">
            <motion.div className="mb-10 flex items-end justify-between" {...fadeUp}>
              <div>
                <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-widest text-primary-500">Categories</span>
                <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Shop by Category</h2>
              </div>
              <Link to="/categories" className="group hidden items-center gap-1 text-sm font-medium text-primary-500 hover:text-primary-600 sm:flex">
                View All <HiChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
            <motion.div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4" {...staggerContainer}>
              {categories.slice(0, 8).map(cat => (
                <motion.div key={cat.id} {...fadeUpChild}>
                  <Link to={`/shop?category=${cat.slug}`} className="group relative block overflow-hidden rounded-2xl border border-secondary-100 card-hover">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={cat.image} alt={cat.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="text-lg font-semibold text-white">{cat.name}</h3>
                      <p className="text-sm text-white/80">{cat.count} Products</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-white border-t border-secondary-100">
        <div className="container-premium">
          <div className="section-padding">
            <motion.div className="mb-10 flex items-end justify-between" {...fadeUp}>
              <div>
                <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-widest text-primary-500">Featured</span>
                <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Featured Products</h2>
              </div>
              <Link to="/shop" className="group hidden items-center gap-1 text-sm font-medium text-primary-500 hover:text-primary-600 sm:flex">
                View All <HiChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
            <motion.div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4" {...staggerContainer}>
              {featuredProducts.map(product => (
                <motion.div key={product.id} {...fadeUpChild}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white border-t border-secondary-100">
        <div className="container-premium">
          <div className="section-padding flex flex-col items-center gap-6 md:flex-row md:justify-between">
            <div className="max-w-xl">
              <Badge variant="primary" className="mb-4 inline-flex items-center gap-2 px-4 py-2 text-sm">
                <HiFire className="h-4 w-4" /> Limited Time Offer
              </Badge>
              <h2 className="mb-2 text-3xl font-bold text-gray-900 sm:text-4xl">Summer Collection 2026</h2>
              <p className="text-2xl font-extrabold text-primary-500">Up to 40% Off</p>
              <p className="mt-2 text-secondary-500">Premium styles for the season. Don&apos;t miss out on exclusive deals.</p>
            </div>
            <div className="flex flex-col items-center gap-6 md:items-end">
              <Countdown targetDate="2026-08-31T23:59:59" />
              <Link to="/shop">
                <Button size="lg" className="group gap-2">
                  Shop the Sale
                  <HiArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-t border-secondary-100">
        <div className="container-premium">
          <div className="section-padding">
            <motion.div className="mb-10 flex items-end justify-between" {...fadeUp}>
              <div>
                <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-widest text-primary-500">Trending</span>
                <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Trending Now</h2>
              </div>
              <Link to="/shop" className="group hidden items-center gap-1 text-sm font-medium text-primary-500 hover:text-primary-600 sm:flex">
                View All <HiChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
            <motion.div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4" {...staggerContainer}>
              {trendingProducts.map(product => (
                <motion.div key={product.id} {...fadeUpChild}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-white border-t border-secondary-100">
        <div className="container-premium">
          <div className="section-padding">
            <motion.div className="mb-12 text-center" {...fadeUp}>
              <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-widest text-primary-500">Testimonials</span>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">What Our Customers Say</h2>
            </motion.div>
            <motion.div className="grid gap-6 md:grid-cols-3" {...staggerContainer}>
              {testimonials.map(t => (
                <motion.div key={t.id} {...fadeUpChild}>
                  <Card className="card-hover flex h-full flex-col p-6">
                    <div className="mb-4 flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <HiStar key={i} className={`h-5 w-5 ${i < t.rating ? 'text-yellow-400' : 'text-secondary-200'}`} />
                      ))}
                    </div>
                    <p className="mb-6 flex-1 leading-relaxed text-secondary-500">&ldquo;{t.content}&rdquo;</p>
                    <div className="flex items-center gap-3 border-t border-secondary-100 pt-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">
                        {t.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{t.name}</p>
                        <p className="text-sm text-secondary-500">{t.role}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-white border-t border-secondary-100">
        <div className="container-premium">
          <div className="section-padding">
            <motion.div className="mb-12 text-center" {...fadeUp}>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Why Shop With Us</h2>
              <p className="mt-3 text-secondary-500">We go above and beyond to ensure the best experience.</p>
            </motion.div>
            <motion.div className="grid gap-8 md:grid-cols-3" {...staggerContainer}>
              {[
                { icon: HiShieldCheck, title: 'Premium Quality', desc: 'Every product is hand-picked and vetted by our team of experts to ensure you receive only the finest items.' },
                { icon: HiTruck, title: 'Fast Delivery', desc: 'Free express shipping on all orders over $50. Most deliveries arrive within 2-3 business days.' },
                { icon: HiArrowPath, title: 'Satisfaction Guaranteed', desc: 'Not happy with your purchase? Return it within 30 days for a full refund. No questions asked.' },
              ].map(item => (
                <motion.div key={item.title} className="card-hover rounded-2xl border border-secondary-100 bg-white p-8 text-center" {...fadeUpChild}>
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-50 text-primary-500">
                    <item.icon className="h-8 w-8" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-gray-900">{item.title}</h3>
                  <p className="leading-relaxed text-secondary-500">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-white border-t border-secondary-100">
        <div className="container-premium">
          <div className="section-padding text-center">
            <motion.div className="mx-auto max-w-2xl" {...fadeUp}>
              <HiSparkles className="mx-auto mb-4 h-10 w-10 text-primary-500" />
              <h2 className="mb-3 text-3xl font-bold text-gray-900 sm:text-4xl">Stay in the Loop</h2>
              <p className="mb-8 text-lg text-secondary-500">Be the first to know about new arrivals, exclusive drops, and special offers.</p>
              <form className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row" onSubmit={e => e.preventDefault()}>
                <input type="email" placeholder="Enter your email" className="flex-1 rounded-xl border border-secondary-200 bg-secondary-50 px-5 py-3.5 text-gray-900 placeholder-secondary-400 outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20" />
                <Button type="submit" size="lg" className="shrink-0 gap-2">
                  Subscribe <HiArrowRight className="h-5 w-5" />
                </Button>
              </form>
              <p className="mt-4 text-sm text-secondary-400">No spam, unsubscribe anytime.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-white border-t border-secondary-100">
        <div className="container-premium">
          <div className="section-padding">
            <motion.div className="mb-10 text-center" {...fadeUp}>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Featured Brands</h2>
              <p className="mt-3 text-secondary-500">Discover products from the world&apos;s most trusted names.</p>
            </motion.div>
            <motion.div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6" {...staggerContainer}>
              {brands.slice(0, 12).map(brand => (
                <motion.div key={brand.id} {...fadeUpChild}>
                  <Link to={`/shop?brand=${brand.slug}`} className="card-hover flex flex-col items-center gap-3 rounded-2xl border border-secondary-100 bg-white p-6 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-50 text-xl font-bold text-primary-500">
                      {brand.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">{brand.name}</h3>
                      <p className="text-xs text-secondary-500">{brand.productCount} Products</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
