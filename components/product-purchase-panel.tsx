'use client'

import { useState } from 'react'
import { Check, Heart, MapPin, Ruler, ShoppingBag, X } from 'lucide-react'
import { useCartStore, useWishlistStore } from '@/lib/store'

const colorMap: Record<string, string> = { Black: '#111827', White: '#ffffff', Blue: '#2563eb', Brown: '#7c4a2d', Beige: '#d6c2a1', Grey: '#6b7280', Red: '#dc2626' }

export default function ProductPurchasePanel({ product }: { product: { id: number; name: string; price: number; image: string; colors: string[]; sizes: string[]; stock: number; subcategory: string } }) {
  const addItem = useCartStore((s) => s.addItem)
  const wishlistItems = useWishlistStore((s) => s.items)
  const toggleWishlist = useWishlistStore((s) => s.toggleItem)
  const [size, setSize] = useState('')
  const [color, setColor] = useState(product.colors[0] || '')
  const [error, setError] = useState('')
  const [added, setAdded] = useState(false)
  const [sizeGuide, setSizeGuide] = useState(false)
  const [pincode, setPincode] = useState('')
  const [delivery, setDelivery] = useState('')
  const wished = wishlistItems.some((item) => item.id === product.id)

  function addToCart() {
    if (product.stock <= 0) { setError('This item is currently out of stock.'); return }
    if (product.sizes.length && !size) { setError('Please select a size before adding this item to your cart.'); return }
    setError('')
    addItem({ id: product.id, name: product.name, price: product.price, image: product.image, size: size || undefined, color: color || undefined })
    setAdded(true)
    setTimeout(() => setAdded(false), 2200)
  }

  function checkDelivery() {
    if (!/^\d{6}$/.test(pincode)) { setDelivery('Enter a valid 6-digit Indian pincode.'); return }
    const days = 2 + (Number(pincode.slice(-1)) % 3)
    const date = new Date(); date.setDate(date.getDate() + days)
    setDelivery(`Delivery available by ${date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}.`)
  }

  const sneaker = product.subcategory.toLowerCase().includes('top') || product.subcategory.toLowerCase().includes('runner') || product.subcategory.toLowerCase().includes('sneaker')

  return (
    <>
      <p className={`mt-5 text-sm font-bold ${product.stock > 0 ? 'text-green-700' : 'text-red-600'}`}>{product.stock > 0 ? (product.stock <= 5 ? `Only ${product.stock} left in stock` : 'In stock and ready to ship') : 'Out of stock'}</p>
      {product.colors.length > 0 && <div className="mt-6"><p className="mb-3 font-semibold">Colour <span className="font-normal text-zinc-500">{color}</span></p><div className="flex flex-wrap gap-3">{product.colors.map((item) => <button key={item} type="button" onClick={() => setColor(item)} title={item} aria-label={item} className={`h-10 w-10 rounded-full border-2 transition ${color === item ? 'border-black ring-2 ring-black/10 ring-offset-2' : 'border-zinc-300'}`} style={{ backgroundColor: colorMap[item] || '#e5e7eb' }} />)}</div></div>}

      {product.sizes.length > 0 && <div className="mt-6"><div className="mb-3 flex items-center justify-between gap-3"><p className="font-semibold">Select {sneaker ? 'Shoe ' : ''}Size</p><button type="button" onClick={() => setSizeGuide(true)} className="flex items-center gap-1.5 text-sm font-semibold text-zinc-500 hover:text-black"><Ruler className="h-4 w-4" /> Size guide</button></div><div className="flex flex-wrap gap-3">{product.sizes.map((item) => <button key={item} type="button" onClick={() => { setSize(item); setError('') }} className={`h-12 min-w-12 rounded-xl border px-4 text-sm font-bold transition ${size === item ? 'border-black bg-black text-white' : 'border-zinc-300 hover:border-black'}`}>{item}</button>)}</div></div>}

      {error && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}

      <div className="mt-6 rounded-2xl border border-zinc-200 p-4"><p className="flex items-center gap-2 font-semibold"><MapPin className="h-4 w-4" /> Check delivery</p><div className="mt-3 flex gap-2"><input value={pincode} onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" placeholder="Enter pincode" className="min-w-0 flex-1 rounded-xl border border-zinc-300 px-3 py-2.5 text-sm outline-none focus:border-black" /><button type="button" onClick={checkDelivery} className="rounded-xl bg-zinc-900 px-4 text-xs font-black uppercase text-white">Check</button></div>{delivery && <p className={`mt-2 text-sm ${delivery.startsWith('Delivery') ? 'text-green-700' : 'text-red-600'}`}>{delivery}</p>}</div>

      <div className="mt-7 hidden gap-3 lg:flex"><button type="button" onClick={addToCart} disabled={product.stock <= 0} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#ed1c24] px-5 py-3.5 text-sm font-black uppercase tracking-wide text-white transition hover:bg-[#c8151c] disabled:cursor-not-allowed disabled:bg-zinc-300">{added ? <><Check className="h-5 w-5" /> Added to cart</> : <><ShoppingBag className="h-5 w-5" /> Add to cart</>}</button><button type="button" onClick={() => toggleWishlist({ id: product.id, name: product.name, price: product.price, image: product.image })} className={`grid h-12 w-12 place-items-center rounded-full border transition ${wished ? 'border-[#ed1c24] bg-red-50 text-[#ed1c24]' : 'border-zinc-300 hover:border-black'}`} aria-label="Toggle wishlist"><Heart className={`h-5 w-5 ${wished ? 'fill-current' : ''}`} /></button></div>

      <div className="fixed inset-x-0 bottom-0 z-[80] border-t border-zinc-200 bg-white/95 px-3 py-3 backdrop-blur lg:hidden"><div className="container-app flex items-center gap-3"><div className="min-w-0"><p className="text-[11px] text-zinc-500">{size ? `Size ${size}` : 'Select size above'}</p><p className="text-lg font-black">₹{product.price}</p></div><button type="button" onClick={addToCart} disabled={product.stock <= 0} className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-[#ed1c24] px-4 py-3 text-xs font-black uppercase tracking-wide text-white disabled:bg-zinc-300">{added ? <><Check className="h-4 w-4" /> Added</> : <><ShoppingBag className="h-4 w-4" /> Add to cart</>}</button></div></div>

      {sizeGuide && <div className="fixed inset-0 z-[160] grid place-items-center bg-black/50 p-4" role="dialog" aria-modal="true"><div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl"><div className="flex items-center justify-between"><div><p className="text-xs font-black uppercase tracking-wider text-[#ed1c24]">NOSTRA fit guide</p><h3 className="mt-1 text-2xl font-black">Choose your size</h3></div><button onClick={() => setSizeGuide(false)} className="grid h-10 w-10 place-items-center rounded-full bg-zinc-100"><X className="h-5 w-5" /></button></div>{sneaker ? <div className="mt-6 overflow-hidden rounded-2xl border"><div className="grid grid-cols-3 bg-zinc-100 p-3 text-xs font-black"><span>UK</span><span>EU</span><span>Foot length</span></div>{[['6','40','25.0 cm'],['7','41','25.7 cm'],['8','42','26.4 cm'],['9','43','27.0 cm'],['10','44','27.7 cm'],['11','45','28.4 cm']].map((row) => <div key={row[0]} className="grid grid-cols-3 border-t p-3 text-sm"><span>{row[0]}</span><span>{row[1]}</span><span>{row[2]}</span></div>)}</div> : <div className="mt-6 overflow-hidden rounded-2xl border"><div className="grid grid-cols-3 bg-zinc-100 p-3 text-xs font-black"><span>Size</span><span>Chest</span><span>Length</span></div>{[['S','36–38 in','27 in'],['M','38–40 in','28 in'],['L','40–42 in','29 in'],['XL','42–44 in','30 in']].map((row) => <div key={row[0]} className="grid grid-cols-3 border-t p-3 text-sm"><span>{row[0]}</span><span>{row[1]}</span><span>{row[2]}</span></div>)}</div>}<p className="mt-4 text-sm text-zinc-500">For an oversized look, choose one size up. Measurements are a general NOSTRA fit reference.</p></div></div>}
    </>
  )
}
