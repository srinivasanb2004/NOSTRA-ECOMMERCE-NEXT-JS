'use client'

import Link from 'next/link'
import { Heart, Menu, ShoppingBag, User, X, ChevronRight, Home } from 'lucide-react'
import { useCartStore, useWishlistStore } from '@/lib/store'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import SearchBar from '@/components/search-bar'
import { useSession } from 'next-auth/react'

const ANNOUNCEMENTS = [
  'FREE SHIPPING ON ORDERS ABOVE ₹1,999',
  'FLAT 20% OFF ON YOUR FIRST ORDER — USE CODE NOSTRA20',
  '30 DAYS EASY RETURNS & EXCHANGES',
  'COD AVAILABLE ON ALL ORDERS',
]

const MOBILE_LINKS = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Men', href: '/men' },
  { label: 'Collections', href: '/collections' },
  { label: 'Sneakers', href: '/sneakers' },
]

export default function Navbar() {
  const pathname = usePathname()
  const { status } = useSession()
  const totalItems = useCartStore((state) => state.totalItems)
  const totalWishlistItems = useWishlistStore((state) => state.totalWishlistItems)
  const [mounted, setMounted] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => setMounted(true), [])
  useEffect(() => setMobileOpen(false), [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [mobileOpen])

  const loopedAnnouncements = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS]

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="overflow-hidden bg-[#0d0d0d] py-2 text-white">
        <div className="marquee-track">
          {loopedAnnouncements.map((text, i) => (
            <span key={i} className="mx-5 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.14em] sm:mx-6 sm:text-[11px]">
              {text}
            </span>
          ))}
        </div>
      </div>

      <div className="border-b border-black/10 bg-white/95 backdrop-blur-xl">
        <div className="container-app flex h-16 items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-zinc-900 transition hover:bg-zinc-100 md:hidden"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link href="/" className="mr-auto text-xl font-black italic tracking-tight text-zinc-900 sm:text-2xl md:mr-0">
            NOSTRA<span className="text-[#ed1c24]">.</span>
          </Link>

          <nav className="hidden items-center gap-7 text-[13px] font-extrabold uppercase tracking-wide md:flex">
            {MOBILE_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className={`group relative transition ${pathname === item.href ? 'text-[#ed1c24]' : 'text-zinc-800 hover:text-[#ed1c24]'}`}>
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 w-full origin-left bg-[#ed1c24] transition-transform duration-300 ${pathname === item.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              </Link>
            ))}
            <Link href="/sale" className="relative rounded bg-[#ed1c24] px-2.5 py-1 text-[11px] text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#c8151c] animate-pulse">Sale<span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-white ring-2 ring-[#ed1c24]" /></Link>
          </nav>

          <div className="hidden flex-1 justify-center px-4 lg:flex">
            <SearchBar />
          </div>

          <div className="flex shrink-0 items-center gap-0 sm:gap-1 md:gap-2">
            <Link href={status === 'authenticated' ? '/account' : '/login'} aria-label="Account" className="rounded-full p-2 text-zinc-800 transition hover:bg-zinc-100">
              <User className="h-5 w-5" />
            </Link>
            <Link href="/wishlist" className="relative rounded-full p-2 text-zinc-800 transition hover:bg-zinc-100" aria-label="Wishlist">
              <Heart className="h-5 w-5" />
              {mounted && totalWishlistItems > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#ed1c24] px-1 text-[9px] font-bold text-white shadow">
                  {totalWishlistItems > 9 ? '9+' : totalWishlistItems}
                </span>
              )}
            </Link>
            <Link href="/cart" className="relative rounded-full p-2 text-zinc-800 transition hover:bg-zinc-100" aria-label="Cart">
              <ShoppingBag className="h-5 w-5" />
              {mounted && totalItems > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0d0d0d] px-1 text-[9px] font-bold text-white shadow">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>

        <div className="border-t border-black/5 px-3 py-2 sm:px-4 lg:hidden">
          <SearchBar />
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-[120] md:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button type="button" aria-label="Close navigation menu" onClick={() => setMobileOpen(false)} className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />
          <aside className="absolute inset-y-0 left-0 flex w-[min(88vw,360px)] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
              <Link href="/" onClick={() => setMobileOpen(false)} className="text-2xl font-black italic tracking-tight">
                NOSTRA<span className="text-[#ed1c24]">.</span>
              </Link>
              <button type="button" onClick={() => setMobileOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-zinc-100" aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-5">
              <p className="px-3 text-[10px] font-black uppercase tracking-[0.24em] text-zinc-400">Shop NOSTRA</p>
              <div className="mt-3 space-y-1">
                {MOBILE_LINKS.map((item) => {
                  const Icon = item.icon
                  const active = pathname === item.href
                  return (
                    <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={`flex items-center justify-between rounded-2xl px-4 py-4 text-base font-black uppercase tracking-wide transition ${active ? 'bg-black text-white' : 'text-zinc-900 hover:bg-zinc-100'}`}>
                      <span className="flex items-center gap-3">{Icon ? <Icon className="h-5 w-5" /> : null}{item.label}</span>
                      <ChevronRight className={`h-4 w-4 ${active ? 'text-[#ff565d]' : 'text-zinc-400'}`} />
                    </Link>
                  )
                })}
              </div>

              <Link href="/sale" onClick={() => setMobileOpen(false)} className="mt-4 flex items-center justify-between rounded-2xl bg-[#ed1c24] px-4 py-4 text-base font-black uppercase tracking-wide text-white shadow-lg animate-pulse">
                <span>🔥 Sale</span><ChevronRight className="h-4 w-4" />
              </Link>

              <div className="mt-7 rounded-2xl bg-[#ed1c24] p-5 text-white">
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-white/75">NOSTRA offer</p>
                <p className="mt-2 text-xl font-black uppercase italic">Fresh fits. Better prices.</p>
                <p className="mt-2 text-sm text-white/80">Use NOSTRA20 in your cart for 20% off your first order.</p>
              </div>

              <Link href={status === 'authenticated' ? '/account' : '/login'} onClick={() => setMobileOpen(false)} className="mt-6 flex items-center justify-between rounded-2xl border border-zinc-200 px-4 py-4 text-sm font-black uppercase"><span className="flex items-center gap-2"><User className="h-4 w-4" />{status === 'authenticated' ? 'My account' : 'Sign in'}</span><ChevronRight className="h-4 w-4" /></Link>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <Link href="/wishlist" onClick={() => setMobileOpen(false)} className="flex items-center justify-center gap-2 rounded-xl border border-zinc-200 px-3 py-3 text-sm font-bold"><Heart className="h-4 w-4" /> Wishlist</Link>
                <Link href="/cart" onClick={() => setMobileOpen(false)} className="flex items-center justify-center gap-2 rounded-xl border border-zinc-200 px-3 py-3 text-sm font-bold"><ShoppingBag className="h-4 w-4" /> Cart</Link>
              </div>
            </nav>
          </aside>
        </div>
      )}
    </header>
  )
}
