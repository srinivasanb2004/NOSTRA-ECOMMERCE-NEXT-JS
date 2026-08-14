'use client'
import { useEffect, useState } from 'react'
import ProductGrid from '@/components/product-grid'

export default function RecentlyViewed({ currentId }: { currentId: number }) {
  const [products, setProducts] = useState<any[]>([])
  useEffect(() => {
    const key = 'nostra-recent-products'
    let ids: number[] = []
    try { ids = JSON.parse(localStorage.getItem(key) || '[]') } catch {}
    const previous = ids.filter((id) => id !== currentId).slice(0, 4)
    localStorage.setItem(key, JSON.stringify([currentId, ...previous].slice(0, 8)))
    if (previous.length) fetch(`/api/products/recent?ids=${previous.join(',')}`).then((r) => r.json()).then((data) => Array.isArray(data) && setProducts(data)).catch(() => {})
  }, [currentId])
  if (!products.length) return null
  return <section className="mt-14"><p className="text-xs font-black uppercase tracking-[0.22em] text-[#ed1c24]">Continue browsing</p><h2 className="mt-2 text-2xl font-black uppercase italic sm:text-3xl">Recently viewed</h2><div className="mt-6"><ProductGrid products={products} /></div></section>
}
