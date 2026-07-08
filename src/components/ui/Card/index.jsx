import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/helpers'

export default function Card({
 children,
 className,
 hover = true,
 padding = true,
 ...props
}) {
 return (
  <motion.div
   initial={{ opacity: 0, y: 20 }}
   whileInView={{ opacity: 1, y: 0 }}
   viewport={{ once: true, margin: '-50px' }}
   transition={{ duration: 0.4 }}
   className={cn(
    'bg-white rounded-2xl border border-secondary-100',
    hover && 'card-hover',
    padding && 'p-6',
    className
   )}
   {...props}
  >
   {children}
  </motion.div>
 )
}

export function CardImage({ src, alt, className, aspectRatio = 'aspect-[4/3]' }) {
 return (
  <div className={cn('overflow-hidden rounded-xl', aspectRatio, className)}>
   <img
    src={src}
    alt={alt}
    loading="lazy"
    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
   />
  </div>
 )
}

export function CardContent({ children, className, ...props }) {
 return <div className={cn('space-y-3', className)} {...props}>{children}</div>
}

export function CardTitle({ children, className, as: Component = 'h3', ...props }) {
 return <Component className={cn('text-lg font-semibold text-gray-900', className)} {...props}>{children}</Component>
}

export function CardDescription({ children, className, ...props }) {
 return <p className={cn('text-sm text-secondary-500 leading-relaxed', className)} {...props}>{children}</p>
}
