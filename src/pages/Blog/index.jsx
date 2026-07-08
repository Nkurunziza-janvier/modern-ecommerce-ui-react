import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { HiArrowRight } from 'react-icons/hi2'
import Breadcrumb from '@/components/ui/Breadcrumb'

const blogPosts = [
 { id: 1, slug: 'spring-fashion-trends-2026', title: 'Spring Fashion Trends 2026: What to Wear This Season', excerpt: 'Discover the hottest fashion trends for spring 2026, from pastel colors to sustainable fabrics.', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80', author: 'Sarah Johnson', date: '2026-03-15', category: 'Fashion', readTime: '5 min' },
 { id: 2, slug: 'ultimate-guide-wireless-headphones', title: 'The Ultimate Guide to Wireless Headphones in 2026', excerpt: 'Everything you need to know before buying wireless headphones this year.', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80', author: 'Mike Chen', date: '2026-03-12', category: 'Technology', readTime: '8 min' },
 { id: 3, slug: 'home-decor-tips-2026', title: '10 Home Decor Tips to Transform Your Living Space', excerpt: 'Simple yet effective home decor ideas that will elevate your living space.', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80', author: 'Emily Davis', date: '2026-03-10', category: 'Home & Living', readTime: '6 min' },
 { id: 4, slug: 'skincare-routine-guide', title: 'The Perfect Skincare Routine: A Step-by-Step Guide', excerpt: 'Build the perfect skincare routine with our comprehensive guide.', image: 'https://images.unsplash.com/photo-1570194065650-d99fb4ee38b3?w=800&q=80', author: 'Dr. Lisa Park', date: '2026-03-08', category: 'Beauty', readTime: '7 min' },
 { id: 5, slug: 'running-shoes-buying-guide', title: 'How to Choose the Right Running Shoes', excerpt: 'Find the perfect running shoes for your feet and running style.', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80', author: 'Alex Turner', date: '2026-03-05', category: 'Sports', readTime: '6 min' },
 { id: 6, slug: 'sustainable-living-tips', title: 'Sustainable Living: Small Changes That Make a Big Difference', excerpt: 'Easy ways to live more sustainably without compromising on style or comfort.', image: 'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800&q=80', author: 'Green Living Team', date: '2026-03-01', category: 'Lifestyle', readTime: '4 min' },
]

export default function Blog() {
 return (
  <>
   <Helmet><title>Blog - ShopPremium</title></Helmet>
   <section className="bg-secondary-50 border-b border-secondary-100">
    <div className="container-premium py-8">
     <Breadcrumb items={[{ label: 'Blog', path: '/blog' }]} />
     <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Blog</h1>
     <p className="text-secondary-500 mt-2">Insights, guides, and stories from our team</p>
    </div>
   </section>

   <div className="container-premium py-12">
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
     {blogPosts.map((post, i) => (
      <motion.article key={post.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
       className="group bg-white rounded-2xl border border-secondary-100 overflow-hidden card-hover">
       <Link to={`/blog/${post.slug}`} className="block aspect-[16/10] overflow-hidden">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
       </Link>
       <div className="p-5 space-y-3">
        <div className="flex items-center gap-3 text-xs text-secondary-500">
         <span className="px-2.5 py-1 rounded-full bg-primary-50 text-primary-600 font-medium">{post.category}</span>
         <span>{post.readTime} read</span>
        </div>
        <Link to={`/blog/${post.slug}`}>
         <h2 className="text-lg font-semibold text-gray-900 group-hover:text-primary-500 transition-colors line-clamp-2">{post.title}</h2>
        </Link>
        <p className="text-sm text-secondary-500 line-clamp-2">{post.excerpt}</p>
        <div className="flex items-center justify-between pt-2">
         <div className="flex items-center gap-2 text-xs text-secondary-500">
          <span>{post.author}</span>
          <span>·</span>
          <span>{post.date}</span>
         </div>
         <Link to={`/blog/${post.slug}`} className="text-primary-500 hover:text-primary-600 transition-colors">
          <HiArrowRight className="w-4 h-4" />
         </Link>
        </div>
       </div>
      </motion.article>
     ))}
    </div>
   </div>
  </>
 )
}
