'use client'

import Link from 'next/link'
import { Check, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Tag, Trash2, Truck } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useCartStore, useWishlistStore } from '@/lib/store'

export default function CartPage() {
  const { items, increase, decrease, removeItem } = useCartStore()
  const toggleWishlist = useWishlistStore((state) => state.toggleItem)
  const [coupon, setCoupon] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null)
  const [couponMessage, setCouponMessage] = useState('')
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
    const savedCoupon = localStorage.getItem('nostra-applied-coupon')
    if (savedCoupon === 'NOSTRA20') {
      setAppliedCoupon('NOSTRA20')
      setCoupon('NOSTRA20')
      setCouponMessage('20% discount applied successfully.')
    }
  }, [])

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items])
  const shippingTarget = 1999
  const shipping = subtotal >= shippingTarget ? 0 : 99
  const discount = appliedCoupon === 'NOSTRA20' ? Math.round(subtotal * 0.2) : 0
  const tax = Math.round((subtotal - discount) * 0.05)
  const total = subtotal - discount + shipping + tax
  const remaining = Math.max(0, shippingTarget - subtotal)
  const progress = Math.min(100, (subtotal / shippingTarget) * 100)

  if (!mounted) return <main className="container-app min-h-[60vh] py-16" />

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'NOSTRA20') {
      setAppliedCoupon('NOSTRA20')
      setCouponMessage('20% discount applied successfully.')
      localStorage.setItem('nostra-applied-coupon', 'NOSTRA20')
    } else {
      setAppliedCoupon(null)
      setCouponMessage('Try NOSTRA20 for 20% off your first order.')
      localStorage.removeItem('nostra-applied-coupon')
    }
  }

  const saveForLater = (item: (typeof items)[number]) => {
    toggleWishlist({ id: item.id, name: item.name, price: item.price, image: item.image })
    removeItem(item.id)
  }

  if (items.length === 0) {
    return (
      <main className="container-app py-12 text-center sm:py-20">
        <div className="mx-auto max-w-lg rounded-[1.5rem] border border-zinc-200 bg-gradient-to-b from-zinc-50 to-white p-6 shadow-sm sm:rounded-[2rem] sm:p-10">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm"><ShoppingBag className="h-9 w-9 text-zinc-300" /></span>
          <h1 className="mt-6 text-3xl font-black uppercase italic">Your bag is empty</h1>
          <p className="mt-3 text-zinc-500">Your next favourite fit is probably one scroll away.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3"><Link href="/men" className="rounded-full bg-[#ed1c24] px-7 py-3 text-sm font-black uppercase tracking-wide text-white hover:bg-[#c8151c]">Shop men</Link><Link href="/sneakers" className="rounded-full border border-black px-7 py-3 text-sm font-black uppercase tracking-wide hover:bg-black hover:text-white">Shop sneakers</Link></div>
        </div>
      </main>
    )
  }

  return (
    <main className="bg-white pb-16">
      <section className="border-b border-zinc-200 bg-zinc-50"><div className="container-app py-6 sm:py-9"><p className="text-xs font-black uppercase tracking-[0.22em] text-[#ed1c24]">Checkout starts here</p><h1 className="mt-2 text-3xl font-black uppercase italic sm:text-4xl">Shopping bag</h1><p className="mt-2 text-sm text-zinc-500">{items.reduce((sum, item) => sum + item.quantity, 0)} items in your bag</p></div></section>
      <div className="container-app py-6 sm:py-8">
        <div className="mb-7 rounded-2xl border border-zinc-200 bg-white p-4">
          <div className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4"><span className="flex items-center gap-2 font-bold"><Truck className="h-4 w-4" />{remaining > 0 ? `Add ₹${remaining.toLocaleString('en-IN')} more for free shipping` : 'You unlocked free shipping!'}</span><span className="text-xs font-black">₹{subtotal.toLocaleString('en-IN')}</span></div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-100"><div className="h-full rounded-full bg-[#ed1c24] transition-all" style={{ width: `${progress}%` }} /></div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_390px]">
          <div className="space-y-4">
            {items.map((item) => (
              <article key={item.id} className="grid grid-cols-[88px_minmax(0,1fr)] gap-3 rounded-[1.25rem] border border-zinc-200 bg-white p-3 shadow-sm min-[380px]:grid-cols-[100px_minmax(0,1fr)] min-[380px]:gap-4 min-[380px]:p-4 sm:grid-cols-[130px_minmax(0,1fr)] sm:rounded-[1.5rem]">
                <Link href={`/products/${item.id}`} className="h-32 overflow-hidden rounded-xl bg-zinc-100 min-[380px]:h-36 sm:h-44">{item.image ? <img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-500 hover:scale-105" /> : null}</Link>
                <div className="flex min-w-0 flex-col justify-between">
                  <div><p className="text-[10px] font-black uppercase tracking-[0.18em] text-zinc-400">NOSTRA</p><Link href={`/products/${item.id}`}><h3 className="mt-1 line-clamp-2 font-bold hover:underline">{item.name}</h3></Link><p className="mt-2 text-lg font-black">₹{item.price.toLocaleString('en-IN')}</p><p className="mt-1 text-xs text-zinc-500">{item.size ? `Size ${item.size}` : 'Standard fit'}{item.color ? ` · ${item.color}` : ''}</p><p className="mt-1 text-xs text-zinc-500">Estimated delivery: 2–4 business days</p></div>
                  <div className="mt-4 flex flex-col items-start gap-3 min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between">
                    <div className="flex items-center rounded-full border border-zinc-200 p-1"><button onClick={() => decrease(item.id)} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-zinc-100" aria-label="Decrease quantity"><Minus className="h-4 w-4" /></button><span className="min-w-8 text-center text-sm font-bold">{item.quantity}</span><button onClick={() => increase(item.id)} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-zinc-100" aria-label="Increase quantity"><Plus className="h-4 w-4" /></button></div>
                    <div className="flex gap-3"><button onClick={() => saveForLater(item)} className="flex items-center gap-1 text-xs font-bold text-zinc-500 hover:text-black"><Heart className="h-4 w-4" />Save</button><button onClick={() => removeItem(item.id)} className="flex items-center gap-1 text-xs font-bold text-red-600 hover:text-red-700"><Trash2 className="h-4 w-4" />Remove</button></div>
                  </div>
                </div>
              </article>
            ))}
            <Link href="/men" className="inline-flex text-sm font-bold underline underline-offset-4 hover:text-[#ed1c24]">← Continue shopping</Link>
          </div>

          <aside className="h-fit rounded-[1.5rem] border border-zinc-200 bg-white p-4 shadow-lg sm:p-6 lg:sticky lg:top-32">
            <h2 className="text-2xl font-black uppercase italic">Order summary</h2>
            <div className="mt-6 space-y-3 text-sm"><div className="flex justify-between"><span className="text-zinc-500">Subtotal</span><span className="font-bold">₹{subtotal.toLocaleString('en-IN')}</span></div>{discount > 0 && <div className="flex justify-between text-green-700"><span>Coupon discount</span><span className="font-bold">-₹{discount.toLocaleString('en-IN')}</span></div>}<div className="flex justify-between"><span className="text-zinc-500">Shipping</span><span className="font-bold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div><div className="flex justify-between"><span className="text-zinc-500">Estimated tax</span><span className="font-bold">₹{tax.toLocaleString('en-IN')}</span></div></div>
            <div className="my-6 border-t border-dashed border-zinc-300" />
            <div className="flex items-end justify-between"><span className="font-black uppercase">Total</span><span className="text-2xl font-black">₹{total.toLocaleString('en-IN')}</span></div>

            <div className="mt-6 rounded-2xl bg-zinc-50 p-3 sm:p-4"><p className="mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-wide"><Tag className="h-4 w-4" />Promo code</p><div className="flex gap-2"><input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Enter code" className="min-w-0 flex-1 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm" /><button onClick={applyCoupon} className="rounded-full bg-black px-4 py-2 text-xs font-black uppercase text-white hover:bg-zinc-800">Apply</button></div>{couponMessage && <p className={`mt-2 text-xs ${appliedCoupon ? 'text-green-700' : 'text-zinc-500'}`}>{couponMessage}</p>}<p className="mt-2 text-[11px] text-zinc-400">First-order offer: NOSTRA20</p></div>

            <Link href="/checkout" className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#ed1c24] px-6 py-3.5 text-sm font-black uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-[#c8151c]">Secure checkout <ShieldCheck className="h-4 w-4" /></Link>
            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-zinc-500"><Check className="h-4 w-4 text-green-600" />30-day returns · Secure payments</div>
          </aside>
        </div>
      </div>
    </main>
  )
}
