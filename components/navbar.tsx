'use client'

import Link from 'next/link'
import { ShoppingBag, User, Heart } from 'lucide-react'
import { useCartStore, useWishlistStore } from '@/lib/store'
import { useEffect, useState } from 'react'
import SearchBar from '@/components/search-bar'

const ANNOUNCEMENTS = [
  'FREE SHIPPING ON ORDERS ABOVE ₹999',
  'FLAT 20% OFF ON YOUR FIRST ORDER — USE CODE NOSTRA20',
  '30 DAYS EASY RETURNS & EXCHANGES',
  'COD AVAILABLE ON ALL ORDERS',
]

export default function Navbar() {
  const totalItems = useCartStore((state) => state.totalItems)

  const totalWishlistItems = useWishlistStore(
    (state) => state.totalWishlistItems
  )

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const loopedAnnouncements = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS]

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement marquee */}
      <div className="overflow-hidden bg-[#0d0d0d] py-2 text-white">
        <div className="marquee-track">
          {loopedAnnouncements.map((text, i) => (
            <span
              key={i}
              className="mx-6 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.15em]"
            >
              {text}
            </span>
          ))}
        </div>
      </div>

      <div className="border-b border-black/10 bg-white/95 backdrop-blur-xl">
        <div className="container-app flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-black italic tracking-tight text-zinc-900 md:text-2xl"
          >
            NOSTRA<span className="text-[#ed1c24]">.</span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-7 text-[13px] font-extrabold uppercase tracking-wide md:flex">
            <Link
              href="/men"
              className="group relative text-zinc-800 transition hover:text-[#ed1c24]"
            >
              Men
              <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-[#ed1c24] transition-transform duration-300 group-hover:scale-x-100" />
            </Link>

            <Link
              href="/women"
              className="group relative text-zinc-800 transition hover:text-[#ed1c24]"
            >
              Women
              <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-[#ed1c24] transition-transform duration-300 group-hover:scale-x-100" />
            </Link>

            <Link
              href="/collections"
              className="group relative text-zinc-800 transition hover:text-[#ed1c24]"
            >
              Collections
              <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-[#ed1c24] transition-transform duration-300 group-hover:scale-x-100" />
            </Link>

            <Link
              href="/men"
              className="group relative text-zinc-800 transition hover:text-[#ed1c24]"
            >
              Sneakers
              <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-[#ed1c24] transition-transform duration-300 group-hover:scale-x-100" />
            </Link>

            <span className="rounded bg-[#ed1c24] px-2 py-1 text-[11px] text-white">
              Sale
            </span>
          </nav>

          {/* Search */}
          <div className="hidden flex-1 justify-center px-4 lg:flex">
            <SearchBar />
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-1 md:gap-2">
            {/* Account */}
            <Link
              href="/login"
              aria-label="Account"
              className="rounded-md p-2 text-zinc-800 transition hover:bg-zinc-100"
            >
              <User className="h-5 w-5" />
            </Link>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="relative rounded-md p-2 text-zinc-800 transition hover:bg-zinc-100"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5" />

              {mounted && totalWishlistItems > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#ed1c24] text-[10px] font-bold text-white shadow">
                  {totalWishlistItems}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              className="relative rounded-md p-2 text-zinc-800 transition hover:bg-zinc-100"
              aria-label="Cart"
            >
              <ShoppingBag className="h-5 w-5" />

              {mounted && totalItems > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#0d0d0d] text-[10px] font-bold text-white shadow">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile search */}
        <div className="border-t border-black/5 px-4 py-2 lg:hidden">
          <SearchBar />
        </div>
      </div>
    </header>
  )
}
