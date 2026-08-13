'use client'

import Link from 'next/link'
import { Check, Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useWishlistStore, useCartStore } from '@/lib/store'

export default function WishlistPage() {
  const { items, removeItem, clearWishlist } = useWishlistStore()
  const addItem = useCartStore((state) => state.addItem)
  const [addedId, setAddedId] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])
  if (!mounted) return <main className="container-app min-h-[60vh] py-16" />

  const addToCart = (item: (typeof items)[number]) => {
    addItem({ id: item.id, name: item.name, price: item.price, image: item.image })
    setAddedId(item.id)
    window.setTimeout(() => setAddedId((current) => current === item.id ? null : current), 1800)
  }

  if (items.length === 0) {
    return (
      <main className="container-app py-12 text-center sm:py-20">
        <div className="mx-auto max-w-lg rounded-[1.5rem] border border-zinc-200 bg-gradient-to-b from-zinc-50 to-white p-6 shadow-sm sm:rounded-[2rem] sm:p-10">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm"><Heart className="h-9 w-9 text-zinc-300" /></span>
          <h1 className="mt-6 text-3xl font-black uppercase italic">Your wishlist is empty</h1>
          <p className="mx-auto mt-3 max-w-sm text-zinc-500">Tap the heart on products you love. We’ll keep them here while you make up your mind.</p>
          <Link href="/men" className="mt-7 inline-flex rounded-full bg-[#ed1c24] px-7 py-3 text-sm font-black uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-[#c8151c]">Discover products</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="bg-white pb-16">
      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="container-app flex flex-col gap-4 py-7 sm:flex-row sm:items-end sm:justify-between sm:py-10">
          <div><p className="text-xs font-black uppercase tracking-[0.22em] text-[#ed1c24]">Saved for later</p><h1 className="mt-2 text-3xl font-black uppercase italic sm:text-4xl">Your wishlist</h1><p className="mt-2 text-sm text-zinc-500">{items.length} {items.length === 1 ? 'item' : 'items'} waiting for you</p></div>
          <button onClick={clearWishlist} className="w-fit text-xs font-bold uppercase tracking-wide text-zinc-500 underline underline-offset-4 transition hover:text-red-600">Clear wishlist</button>
        </div>
      </section>

      {addedId !== null && (
        <div className="fixed bottom-5 left-1/2 z-[110] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-black px-5 py-3 text-sm font-bold text-white shadow-2xl sm:bottom-auto sm:left-auto sm:right-5 sm:top-28 sm:translate-x-0">
          <Check className="h-4 w-4 text-green-400" /> Added to cart
        </div>
      )}

      <div className="container-app py-6 sm:py-10">
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => {
            const added = addedId === item.id
            return (
              <article key={item.id} className="group overflow-hidden rounded-[1.5rem] border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <Link href={`/products/${item.id}`} className="block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100">
                    {item.image ? <img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /> : <div className="flex h-full items-center justify-center text-sm text-zinc-400">No image</div>}
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-black uppercase tracking-wider shadow">Saved</span>
                  </div>
                  <div className="p-3 sm:p-4"><p className="text-[10px] font-black uppercase tracking-[0.18em] text-zinc-400">NOSTRA</p><h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-semibold">{item.name}</h3><p className="mt-3 text-lg font-black">₹{item.price.toLocaleString('en-IN')}</p></div>
                </Link>
                <div className="flex gap-2 border-t border-zinc-100 p-2.5 sm:p-4">
                  <button onClick={() => addToCart(item)} className={`flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full px-2 py-2.5 text-[10px] sm:gap-2 sm:px-4 sm:text-xs font-black uppercase tracking-wide text-white transition ${added ? 'bg-green-600' : 'bg-[#ed1c24] hover:bg-[#c8151c]'}`}>
                    {added ? <><Check className="h-4 w-4" />Added to cart</> : <><ShoppingBag className="h-4 w-4" />Add to cart</>}
                  </button>
                  <button onClick={() => removeItem(item.id)} className="flex h-9 w-9 shrink-0 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-zinc-200 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600" aria-label="Remove from wishlist"><Trash2 className="h-4 w-4" /></button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </main>
  )
}
