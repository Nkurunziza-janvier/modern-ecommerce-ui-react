export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function truncate(str, length = 100) {
  if (!str) return ''
  if (str.length <= length) return str
  return str.substring(0, length).trim() + '...'
}

export function getFilteredProducts(products, filters) {
  let result = [...products]

  if (filters.category) {
    result = result.filter(p => p.categorySlug === filters.category)
  }
  if (filters.brand) {
    result = result.filter(p => p.brand.toLowerCase() === filters.brand.toLowerCase())
  }
  if (filters.priceRange) {
    result = result.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1])
  }
  if (filters.colors?.length > 0) {
    result = result.filter(p => p.colors?.some(c => filters.colors.includes(c)))
  }
  if (filters.sizes?.length > 0) {
    result = result.filter(p => p.sizes?.some(s => filters.sizes.includes(s)))
  }
  if (filters.rating) {
    result = result.filter(p => p.rating >= filters.rating)
  }
  if (filters.availability) {
    result = result.filter(p => filters.availability === 'in_stock' ? p.inStock : !p.inStock)
  }
  if (filters.discount) {
    result = result.filter(p => (p.discount || 0) >= filters.discount)
  }
  if (filters.searchQuery) {
    const q = filters.searchQuery.toLowerCase()
    result = result.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tags?.some(t => t.toLowerCase().includes(q)))
  }

  switch (filters.sortBy) {
    case 'price-asc': result.sort((a, b) => a.price - b.price); break
    case 'price-desc': result.sort((a, b) => b.price - a.price); break
    case 'rating': result.sort((a, b) => b.rating - a.rating); break
    case 'popular': result.sort((a, b) => b.reviewCount - a.reviewCount); break
    case 'discount': result.sort((a, b) => (b.discount || 0) - (a.discount || 0)); break
    default: result.sort((a, b) => b.id - a.id)
  }

  return result
}

export function paginate(items, page, perPage) {
  const start = (page - 1) * perPage
  return {
    items: items.slice(start, start + perPage),
    total: items.length,
    totalPages: Math.ceil(items.length / perPage),
    currentPage: page,
  }
}

export function formatDiscount(price, comparePrice) {
  if (!comparePrice || comparePrice <= price) return 0
  return Math.round(((comparePrice - price) / comparePrice) * 100)
}

export function getRelatedProducts(products, current, limit = 4) {
  return products
    .filter(p => p.id !== current.id && (p.category === current.category || p.brand === current.brand))
    .slice(0, limit)
}
