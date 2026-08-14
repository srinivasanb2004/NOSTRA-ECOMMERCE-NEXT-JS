export type ProductFilterParams = {
  search?: string
  color?: string
  size?: string
  maxPrice?: string
  sort?: string
  stock?: string
  brand?: string
  discount?: string
  subcategory?: string
}

export function filterProducts<T extends { name: string; colors: string[]; sizes: string[]; price: number; stock: number; brand: string; discount: number; subcategory: string; rating: number; reviewCount: number; createdAt: Date }>(products: T[], params: ProductFilterParams) {
  const search = (params.search || '').trim().toLowerCase()
  const maxPrice = Number(params.maxPrice || 8000)
  const minDiscount = Number(params.discount || 0)
  let result = products.filter((p) => {
    if (search && !`${p.name} ${p.brand} ${p.subcategory}`.toLowerCase().includes(search)) return false
    if (params.color && !p.colors.includes(params.color)) return false
    if (params.size && !p.sizes.includes(params.size)) return false
    if (params.brand && p.brand !== params.brand) return false
    if (params.subcategory && p.subcategory !== params.subcategory) return false
    if (Number.isFinite(maxPrice) && p.price > maxPrice) return false
    if (minDiscount && p.discount < minDiscount) return false
    if (params.stock === '1' && p.stock <= 0) return false
    return true
  })
  switch (params.sort) {
    case 'price_asc': result.sort((a,b)=>a.price-b.price); break
    case 'price_desc': result.sort((a,b)=>b.price-a.price); break
    case 'rating': result.sort((a,b)=>b.rating-a.rating); break
    case 'popular': result.sort((a,b)=>b.reviewCount-a.reviewCount); break
    case 'discount': result.sort((a,b)=>b.discount-a.discount); break
    default: result.sort((a,b)=>+new Date(b.createdAt)-+new Date(a.createdAt))
  }
  return result
}
