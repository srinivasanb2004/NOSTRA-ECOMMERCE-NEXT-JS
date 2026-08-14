'use client'
import { useEffect, useRef } from 'react'
import { useSession } from 'next-auth/react'
import { useCartStore, useWishlistStore } from '@/lib/store'

export default function UserDataSync() {
  const { status } = useSession()
  const cart = useCartStore((s) => s.items)
  const wishlist = useWishlistStore((s) => s.items)
  const replaceCart = useCartStore((s) => s.replaceItems)
  const replaceWishlist = useWishlistStore((s) => s.replaceItems)
  const ready = useRef(false)

  useEffect(() => {
    if (status !== 'authenticated') { ready.current = false; return }
    let cancelled = false
    Promise.all([fetch('/api/cart').then((r) => r.json()), fetch('/api/wishlist').then((r) => r.json())]).then(([cloudCart, cloudWishlist]) => {
      if (cancelled) return
      if (Array.isArray(cloudCart) && cloudCart.length) replaceCart(cloudCart)
      else if (useCartStore.getState().items.length) fetch('/api/cart', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: useCartStore.getState().items }) }).catch(() => {})
      if (Array.isArray(cloudWishlist) && cloudWishlist.length) replaceWishlist(cloudWishlist)
      else if (useWishlistStore.getState().items.length) fetch('/api/wishlist', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: useWishlistStore.getState().items }) }).catch(() => {})
      ready.current = true
    }).catch(() => { ready.current = true })
    return () => { cancelled = true }
  }, [status, replaceCart, replaceWishlist])

  useEffect(() => {
    if (status !== 'authenticated' || !ready.current) return
    const timer = setTimeout(() => fetch('/api/cart', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: cart }) }).catch(() => {}), 500)
    return () => clearTimeout(timer)
  }, [cart, status])

  useEffect(() => {
    if (status !== 'authenticated' || !ready.current) return
    const timer = setTimeout(() => fetch('/api/wishlist', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: wishlist }) }).catch(() => {}), 500)
    return () => clearTimeout(timer)
  }, [wishlist, status])

  return null
}
