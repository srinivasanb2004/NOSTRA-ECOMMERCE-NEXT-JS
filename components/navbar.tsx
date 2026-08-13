'use client'

import Link from 'next/link'
import { ShoppingBag, User, Heart, Home } from 'lucide-react'
import { useCartStore, useWishlistStore } from '@/lib/store'
import { useEffect, useState } from 'react'
import SearchBar from '@/components/search-bar'

export default function Navbar() {
  const totalItems = useCartStore((state) => state.totalItems)

  const totalWishlistItems = useWishlistStore(
    (state) => state.totalWishlistItems
  )

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[#f7f3ee]/80 backdrop-blur-xl">
      <div className="container-app flex h-16 items-center justify-between gap-4">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-extrabold tracking-[0.42em] text-zinc-900 md:text-2xl"
        >
          NOSTRA
        </Link>

        {/* Search */}
        <div className="hidden flex-1 justify-center px-4 lg:flex">
          <SearchBar />
        </div>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 text-sm font-semibold md:flex">
          <Link
            href="/"
            className="group relative flex items-center gap-1 text-zinc-700 transition hover:text-black"
          >
            <Home className="h-4 w-4" />
            Home
            <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-black transition-transform duration-300 group-hover:scale-x-100" />
          </Link>

          <Link
            href="/men"
            className="group relative text-zinc-700 transition hover:text-black"
          >
            Men
            <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-black transition-transform duration-300 group-hover:scale-x-100" />
          </Link>

          <Link
            href="/women"
            className="group relative text-zinc-700 transition hover:text-black"
          >
            Women
            <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-black transition-transform duration-300 group-hover:scale-x-100" />
          </Link>

          <Link
            href="/collections"
            className="group relative text-zinc-700 transition hover:text-black"
          >
            Collections
            <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-black transition-transform duration-300 group-hover:scale-x-100" />
          </Link>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Account */}
          <Link
            href="/login"
            aria-label="Account"
            className="rounded-full p-2 text-zinc-700 transition hover:bg-white hover:text-black hover:shadow-sm"
          >
            <User className="h-5 w-5" />
          </Link>

          {/* Wishlist */}
          <Link
            href="/wishlist"
            className="relative rounded-full p-2 text-zinc-700 transition hover:bg-white hover:text-black hover:shadow-sm"
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5" />

            {mounted && totalWishlistItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow">
                {totalWishlistItems}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            className="relative rounded-full p-2 text-zinc-700 transition hover:bg-white hover:text-black hover:shadow-sm"
            aria-label="Cart"
          >
            <ShoppingBag className="h-5 w-5" />

            {mounted && totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black text-[10px] font-bold text-white shadow">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}