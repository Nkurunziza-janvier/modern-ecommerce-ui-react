import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { HiArrowLeft } from 'react-icons/hi2'
import Breadcrumb from '@/components/ui/Breadcrumb'
import Button from '@/components/ui/Button'

const blogPosts = [
 { id: 1, slug: 'spring-fashion-trends-2026', title: 'Spring Fashion Trends 2026: What to Wear This Season', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.\n\nDuis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80', author: 'Sarah Johnson', date: '2026-03-15', category: 'Fashion', readTime: '5 min' },
]

export default function SingleBlog() {
 const { slug } = useParams()
 const post = blogPosts.find(p => p.slug === slug)

 if (!post) {
  return <div className="container-premium py-20 text-center"><h2 className="text-2xl font-bold">Post Not Found</h2><Link to="/blog" className="text-primary-500 mt-4 inline-block">Back to Blog</Link></div>
 }

 return (
  <>
   <Helmet><title>{post.title} - ShopPremium Blog</title></Helmet>
   <div className="container-premium py-8 max-w-4xl">
    <Breadcrumb items={[{ label: 'Blog', path: '/blog' }, { label: post.title, path: `/blog/${post.slug}` }]} />
    <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-secondary-500 hover:text-primary-500 transition-colors mb-6"><HiArrowLeft className="w-4 h-4" /> Back to Blog</Link>
    <article className="space-y-6">
     <div className="flex items-center gap-3 text-sm text-secondary-500">
      <span className="px-3 py-1 rounded-full bg-primary-50 text-primary-600 font-medium">{post.category}</span>
      <span>{post.readTime} read</span>
      <span>·</span>
      <span>{post.date}</span>
     </div>
     <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">{post.title}</h1>
     <div className="flex items-center gap-3 text-sm text-secondary-500">
      <span>By {post.author}</span>
     </div>
     <img src={post.image} alt={post.title} className="w-full aspect-video object-cover rounded-2xl" />
     <div className="prose max-w-none text-secondary-500 leading-relaxed whitespace-pre-line">
      {post.content}
     </div>
    </article>
   </div>
  </>
 )
}
