'use client'

import Link from 'next/link'
import { Heart, Trash2 } from 'lucide-react'
import { useWishlistStore, useCartStore } from '@/lib/store'

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore()
  const addItem = useCartStore((state) => state.addItem)

  if (items.length === 0) {
    return (
      <main className="container-app py-20 text-center">
        <Heart className="mx-auto h-16 w-16 text-zinc-300" />
        <h1 className="mt-6 text-3xl font-black">
          Your wishlist is empty
        </h1>
        <p className="mt-2 text-zinc-600">
          Save products you love and come back to them anytime.
        </p>
        <Link
          href="/men"
          className="mt-6 inline-flex rounded-md bg-[#ed1c24] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white hover:bg-[#c8151c]"
        >
          Discover Products
        </Link>
      </main>
    )
  }

  return (
    <main className="bg-white">
      <div className="container-app py-10">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm text-zinc-500">Home / Wishlist</p>
            <h1 className="mt-2 text-4xl font-black">Wishlist</h1>
          </div>

          <p className="text-sm text-zinc-600">
            {items.length} saved items
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-sm"
            >
              <Link href={`/products/${item.id}`} className="block">
                <div className="aspect-[4/5] overflow-hidden bg-zinc-100">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-zinc-400">
                      No image
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                    NOSTRA
                  </p>

                  <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-zinc-900">
                    {item.name}
                  </h3>

                  <p className="mt-3 text-lg font-black text-zinc-900">
                    ₹{item.price}
                  </p>
                </div>
              </Link>

              <div className="flex gap-2 border-t border-zinc-100 p-4">
                <button
                  onClick={() =>
                    addItem({
                      id: item.id,
                      name: item.name,
                      price: item.price,
                      image: item.image,
                    })
                  }
                  className="flex-1 rounded-md bg-[#ed1c24] px-4 py-2 text-sm font-bold uppercase tracking-wide text-white hover:bg-[#c8151c]"
                >
                  Move to Cart
                </button>

                <button
                  onClick={() => removeItem(item.id)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 hover:border-red-300 hover:text-red-600"
                  aria-label="Remove from wishlist"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}