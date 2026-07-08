import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import {
  HiArrowRight,
  HiShieldCheck,
  HiTruck,
  HiArrowPath,
  HiPhone,
  HiStar,
  HiHeart,
  HiShoppingBag,
  HiCheck,
  HiChevronRight,
  HiSparkles,
  HiFire,
  HiClock,
  HiTag,
  HiCube,
  HiBanknotes,
  HiArrowTrendingUp,
  HiUserGroup,
} from 'react-icons/hi2'
import { products, categories, brands } from '@/data/products'
import ProductCard from '@/components/product/ProductCard'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Rating from '@/components/ui/Rating'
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
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Fashion Blogger',
    content:
      'The quality of products exceeded my expectations. Fast shipping and beautiful packaging. My new go-to for premium shopping.',
    rating: 5,
  },
  {
    id: 2,
    name: 'James Chen',
    role: 'Interior Designer',
    content:
      'Exceptional curation and attention to detail. Every piece feels thoughtfully selected. The customer service is world-class.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Lifestyle Influencer',
    content:
      'I love how easy it is to find exactly what I need. The filters are intuitive and the product quality is consistently outstanding.',
    rating: 4,
  },
]

const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 8)
const trendingProducts = products.filter((p) => p.isTrending).slice(0, 8)

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Premium E-Commerce – Discover Curated Products</title>
        <meta
          name="description"
          content="Shop premium curated products with fast shipping, secure payments, and exceptional quality."
        />
      </Helmet>

      {/* ─────────────── 1. HERO ─────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-200/30 via-transparent to-transparent dark:from-primary-800/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent-200/20 via-transparent to-transparent dark:from-accent-800/10" />
        <div className="container-premium relative z-10">
          <div className="section-padding flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
            {/* left */}
            <motion.div className="flex-1 text-center lg:text-left" {...fadeUp}>
              <Badge variant="primary" className="mb-6 inline-flex items-center gap-2 px-4 py-2 text-sm">
                <HiSparkles className="h-4 w-4" />
                Premium Collection 2026
              </Badge>
              <h1 className="text-gradient mb-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Discover Premium Products
              </h1>
              <p className="mb-8 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-400 lg:text-xl">
                Curated for those who refuse to compromise. Explore hand-picked collections
                from the world&apos;s most respected brands, delivered to your doorstep.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Button size="lg" className="group gap-2">
                  Shop Now
                  <HiArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button variant="outline" size="lg" className="group gap-2">
                  Explore Collections
                  <HiChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
              {/* stats */}
              <motion.div
                className="mt-12 grid grid-cols-3 gap-6 border-t border-gray-200 pt-8 dark:border-gray-800"
                {...staggerContainer}
              >
                {[
                  { value: '10K+', label: 'Products', icon: HiCube },
                  { value: '50K+', label: 'Happy Customers', icon: HiUserGroup },
                  { value: '4.9', label: 'Avg Rating', icon: HiStar },
                ].map((stat) => (
                  <motion.div key={stat.label} className="text-center lg:text-left" {...fadeUpChild}>
                    <stat.icon className="mx-auto mb-2 h-5 w-5 text-primary-600 dark:text-primary-400 lg:mx-0" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* right – featured visual */}
            <motion.div
              className="relative flex-1"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-2xl bg-gradient-to-br from-primary-100 to-accent-100 p-2 shadow-premium-lg dark:from-primary-900/30 dark:to-accent-900/30">
                <div className="flex h-full w-full items-center justify-center rounded-xl bg-white dark:bg-gray-900">
                  <img
                    src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=600&q=80"
                    alt="Featured product"
                    className="h-full w-full rounded-xl object-cover"
                  />
                </div>
                {/* floating badges */}
                <div className="absolute -left-4 top-8 rounded-xl bg-white p-3 shadow-premium dark:bg-gray-800">
                  <div className="flex items-center gap-2">
                    <HiCheck className="h-5 w-5 text-green-500" />
                    <span className="text-sm font-medium">Premium Quality</span>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 rounded-xl bg-white p-3 shadow-premium dark:bg-gray-800">
                  <div className="flex items-center gap-2">
                    <HiStar className="h-5 w-5 text-yellow-400" />
                    <span className="text-sm font-medium">Top Rated</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────── 2. TRUST BAR ─────────────── */}
      <section className="bg-white dark:bg-gray-900">
        <div className="container-premium">
          <div className="section-padding grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { icon: HiTruck, title: 'Free Shipping', desc: 'On orders over $50' },
              { icon: HiShieldCheck, title: 'Secure Payment', desc: '256-bit encrypted' },
              { icon: HiArrowPath, title: 'Easy Returns', desc: '30-day return policy' },
              { icon: HiPhone, title: '24/7 Support', desc: 'Dedicated help center' },
            ].map((item) => (
              <motion.div
                key={item.title}
                className="card-hover flex items-center gap-4 rounded-xl p-4"
                {...fadeUp}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400">
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── 3. FEATURED CATEGORIES ─────────────── */}
      <section className="bg-gray-50 dark:bg-gray-950">
        <div className="container-premium">
          <div className="section-padding">
            <motion.div className="mb-10 flex items-end justify-between" {...fadeUp}>
              <div>
                <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
                  Categories
                </span>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
                  Shop by Category
                </h2>
              </div>
              <Link
                to="/categories"
                className="group hidden items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 sm:flex"
              >
                View All
                <HiChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
            <motion.div
              className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4"
              {...staggerContainer}
            >
              {categories.slice(0, 8).map((cat) => (
                <motion.div key={cat.id} {...fadeUpChild}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="card-hover group relative block overflow-hidden rounded-2xl"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="text-lg font-semibold text-white">{cat.name}</h3>
                      <p className="text-sm text-white/80">{cat.productCount} Products</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
            <motion.div className="mt-8 text-center sm:hidden" {...fadeUp}>
              <Button variant="outline" size="sm" className="gap-2">
                View All Categories
                <HiChevronRight className="h-4 w-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────── 4. FEATURED PRODUCTS ─────────────── */}
      <section className="bg-white dark:bg-gray-900">
        <div className="container-premium">
          <div className="section-padding">
            <motion.div className="mb-10 flex items-end justify-between" {...fadeUp}>
              <div>
                <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
                  Featured
                </span>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
                  Featured Products
                </h2>
              </div>
              <Link
                to="/products"
                className="group hidden items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 sm:flex"
              >
                View All
                <HiChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
            <motion.div
              className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
              {...staggerContainer}
            >
              {featuredProducts.map((product) => (
                <motion.div key={product.id} {...fadeUpChild}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
            <motion.div className="mt-8 text-center sm:hidden" {...fadeUp}>
              <Button variant="outline" size="sm" className="gap-2">
                View All Products
                <HiChevronRight className="h-4 w-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────── 5. PROMOTIONAL BANNER ─────────────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=80"
            alt="Summer collection"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/80 via-primary-900/60 to-primary-900/30" />
        </div>
        <div className="container-premium relative z-10">
          <div className="section-padding flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
            <div className="max-w-xl">
              <Badge variant="accent" className="mb-4 inline-flex items-center gap-2 px-4 py-2 text-sm">
                <HiFire className="h-4 w-4" />
                Limited Time Offer
              </Badge>
              <h2 className="mb-2 text-4xl font-bold text-white sm:text-5xl">
                Summer Collection 2026
              </h2>
              <p className="mb-2 text-3xl font-extrabold text-accent-300">
                Up to 40% Off
              </p>
              <p className="text-white/80">
                Premium styles for the season. Don&apos;t miss out on exclusive deals.
              </p>
            </div>
            <div className="flex flex-col items-center gap-6 md:items-end">
              <Countdown targetDate="2026-08-31T23:59:59" />
              <Button size="lg" variant="accent" className="group gap-2 shadow-premium">
                Shop the Sale
                <HiArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────── 6. TRENDING PRODUCTS ─────────────── */}
      <section className="bg-gray-50 dark:bg-gray-950">
        <div className="container-premium">
          <div className="section-padding">
            <motion.div className="mb-10 flex items-end justify-between" {...fadeUp}>
              <div>
                <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
                  Trending
                </span>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
                  Trending Now
                </h2>
              </div>
              <Link
                to="/products?sort=trending"
                className="group hidden items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 sm:flex"
              >
                View All
                <HiChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
            <motion.div
              className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
              {...staggerContainer}
            >
              {trendingProducts.map((product) => (
                <motion.div key={product.id} {...fadeUpChild}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
            <motion.div className="mt-8 text-center sm:hidden" {...fadeUp}>
              <Button variant="outline" size="sm" className="gap-2">
                View Trending
                <HiChevronRight className="h-4 w-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────── 7. TESTIMONIALS ─────────────── */}
      <section className="bg-white dark:bg-gray-900">
        <div className="container-premium">
          <div className="section-padding">
            <motion.div className="mb-12 text-center" {...fadeUp}>
              <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
                Testimonials
              </span>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
                What Our Customers Say
              </h2>
            </motion.div>
            <motion.div
              className="grid gap-6 md:grid-cols-3"
              {...staggerContainer}
            >
              {testimonials.map((t) => (
                <motion.div key={t.id} {...fadeUpChild}>
                  <Card className="card-hover flex h-full flex-col p-6">
                    <div className="mb-4 flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <HiStar
                          key={i}
                          className={`h-5 w-5 ${
                            i < t.rating
                              ? 'text-yellow-400'
                              : 'text-gray-200 dark:text-gray-700'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mb-6 flex-1 leading-relaxed text-gray-600 dark:text-gray-400">
                      &ldquo;{t.content}&rdquo;
                    </p>
                    <div className="flex items-center gap-3 border-t border-gray-100 pt-4 dark:border-gray-800">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                        {t.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{t.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{t.role}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────── 8. TRUST / SECURITY ─────────────── */}
      <section className="bg-gray-50 dark:bg-gray-950">
        <div className="container-premium">
          <div className="section-padding">
            <motion.div className="mb-12 text-center" {...fadeUp}>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
                Why Shop With Us
              </h2>
              <p className="mt-3 text-gray-500 dark:text-gray-400">
                We go above and beyond to ensure the best experience.
              </p>
            </motion.div>
            <motion.div
              className="grid gap-8 md:grid-cols-3"
              {...staggerContainer}
            >
              {[
                {
                  icon: HiShieldCheck,
                  title: 'Premium Quality',
                  desc: 'Every product is hand-picked and vetted by our team of experts to ensure you receive only the finest items.',
                },
                {
                  icon: HiTruck,
                  title: 'Fast Delivery',
                  desc: 'Free express shipping on all orders over $50. Most deliveries arrive within 2-3 business days.',
                },
                {
                  icon: HiArrowPath,
                  title: 'Satisfaction Guaranteed',
                  desc: 'Not happy with your purchase? Return it within 30 days for a full refund. No questions asked.',
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  className="card-hover rounded-2xl bg-white p-8 text-center dark:bg-gray-900"
                  {...fadeUpChild}
                >
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400">
                    <item.icon className="h-8 w-8" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="leading-relaxed text-gray-500 dark:text-gray-400">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────── 9. NEWSLETTER ─────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 dark:from-primary-800 dark:via-primary-900 dark:to-gray-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
        <div className="container-premium relative z-10">
          <div className="section-padding text-center">
            <motion.div className="mx-auto max-w-2xl" {...fadeUp}>
              <HiSparkles className="mx-auto mb-4 h-10 w-10 text-primary-200" />
              <h2 className="mb-3 text-3xl font-bold text-white sm:text-4xl">
                Stay in the Loop
              </h2>
              <p className="mb-8 text-lg text-primary-100">
                Be the first to know about new arrivals, exclusive drops, and special offers.
              </p>
              <form
                className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-white placeholder-primary-200 outline-none backdrop-blur-sm transition-colors focus:border-white/50 focus:bg-white/20"
                />
                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  className="shrink-0 gap-2"
                >
                  Subscribe
                  <HiArrowRight className="h-5 w-5" />
                </Button>
              </form>
              <p className="mt-4 text-sm text-primary-200/80">
                No spam, unsubscribe anytime.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────── 10. BRANDS ─────────────── */}
      <section className="bg-white dark:bg-gray-900">
        <div className="container-premium">
          <div className="section-padding">
            <motion.div className="mb-10 text-center" {...fadeUp}>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
                Featured Brands
              </h2>
              <p className="mt-3 text-gray-500 dark:text-gray-400">
                Discover products from the world&apos;s most trusted names.
              </p>
            </motion.div>
            <motion.div
              className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
              {...staggerContainer}
            >
              {brands.slice(0, 12).map((brand) => (
                <motion.div key={brand.id} {...fadeUpChild}>
                  <Link
                    to={`/brand/${brand.slug}`}
                    className="card-hover flex flex-col items-center gap-3 rounded-2xl bg-gray-50 p-6 text-center dark:bg-gray-800/50"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-100 text-xl font-bold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                      {brand.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                        {brand.name}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {brand.productCount} Products
                      </p>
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
