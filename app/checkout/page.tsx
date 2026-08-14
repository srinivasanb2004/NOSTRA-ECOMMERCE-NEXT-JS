'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { CreditCard, MapPin, ShieldCheck, Smartphone, Truck } from 'lucide-react'
import { useCartStore } from '@/lib/store'

type Address = { id: string; name: string; phone: string; line1: string; line2?: string | null; city: string; state: string; pincode: string; country: string; isDefault: boolean }
const initial = { firstName: '', lastName: '', email: '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '', country: 'India' }

export default function CheckoutPage() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const { items, clearCart } = useCartStore()
  const [form, setForm] = useState(initial)
  const [addresses, setAddresses] = useState<Address[]>([])
  const [payment, setPayment] = useState<'UPI' | 'CARD' | 'COD'>('COD')
  const [upi, setUpi] = useState('')
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '' })
  const [couponApplied, setCouponApplied] = useState(false)
  const [saveAddress, setSaveAddress] = useState(true)
  const [error, setError] = useState('')
  const [placing, setPlacing] = useState(false)

  useEffect(() => {
    const savedCoupon = localStorage.getItem('nostra-applied-coupon')
    setCouponApplied(savedCoupon === 'NOSTRA20')
    if (session?.user?.email) setForm((f) => ({ ...f, email: f.email || session.user.email || '', firstName: f.firstName || session.user.name?.split(' ')[0] || '', lastName: f.lastName || session.user.name?.split(' ').slice(1).join(' ') || '' }))
    if (status === 'authenticated') fetch('/api/account/addresses').then((r) => r.json()).then((data) => { if (!Array.isArray(data)) return; setAddresses(data); const a = data.find((x: Address) => x.isDefault) || data[0]; if (a) setForm((f) => ({ ...f, firstName: a.name.split(' ')[0] || f.firstName, lastName: a.name.split(' ').slice(1).join(' ') || f.lastName, phone: a.phone, line1: a.line1, line2: a.line2 || '', city: a.city, state: a.state, pincode: a.pincode, country: a.country })) }).catch(() => {})
  }, [session, status])

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items])
  const discount = couponApplied ? Math.round(subtotal * 0.2) : 0
  const shipping = subtotal - discount >= 1999 ? 0 : 99
  const tax = Math.round((subtotal - discount) * 0.05)
  const total = Math.max(0, subtotal - discount + shipping + tax)

  function field(key: keyof typeof form, value: string) { setForm((f) => ({ ...f, [key]: value })); setError('') }
  function useAddress(a: Address) { setForm((f) => ({ ...f, firstName: a.name.split(' ')[0] || '', lastName: a.name.split(' ').slice(1).join(' '), phone: a.phone, line1: a.line1, line2: a.line2 || '', city: a.city, state: a.state, pincode: a.pincode, country: a.country })); setError('') }

  async function placeOrder() {
    if (!items.length) { setError('Your cart is empty.'); return }
    const required = [form.firstName, form.email, form.phone, form.line1, form.city, form.state, form.pincode]
    if (required.some((v) => !v.trim())) { setError('Please complete all required delivery fields.'); return }
    if (!/^\d{6}$/.test(form.pincode)) { setError('Enter a valid 6-digit pincode.'); return }
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, '').slice(-10))) { setError('Enter a valid 10-digit mobile number.'); return }
    if (payment === 'UPI' && !/^[\w.-]+@[\w.-]+$/.test(upi)) { setError('Enter a valid UPI ID, for example name@bank.'); return }
    if (payment === 'CARD' && (card.number.replace(/\D/g, '').length < 12 || !/^\d{2}\/\d{2}$/.test(card.expiry) || !/^\d{3,4}$/.test(card.cvv))) { setError('Enter valid card details.'); return }

    setPlacing(true); setError('')
    try {
      if (status === 'authenticated' && saveAddress && !addresses.some((a) => a.line1 === form.line1 && a.pincode === form.pincode)) {
        await fetch('/api/account/addresses', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: `${form.firstName} ${form.lastName}`.trim(), phone: form.phone, line1: form.line1, line2: form.line2, city: form.city, state: form.state, pincode: form.pincode, country: form.country, isDefault: addresses.length === 0 }) })
      }
      const res = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items, email: form.email, phone: form.phone, customerName: `${form.firstName} ${form.lastName}`.trim(), addressLine1: form.line1, addressLine2: form.line2, city: form.city, state: form.state, pincode: form.pincode, country: form.country, paymentMethod: payment, couponCode: couponApplied ? 'NOSTRA20' : '' }) })
      const raw = await res.text()
      let data: any = {}
      try { data = raw ? JSON.parse(raw) : {} } catch { data = {} }
      if (!res.ok) throw new Error(data.error || `Could not place order (${res.status}). Please try again.`)
      if (!data.orderNumber) throw new Error('Order was created but no order number was returned. Please refresh My Orders before retrying.')
      clearCart()
      localStorage.removeItem('nostra-applied-coupon')
      router.push(`/order-success?order=${encodeURIComponent(data.orderNumber)}`)
      router.refresh()
    } catch (e: any) {
      setError(e?.message || 'Could not place order. Please try again.')
    } finally {
      setPlacing(false)
    }
  }

  return <main className="bg-zinc-50"><div className="container-app py-6 sm:py-10"><div className="mb-8"><p className="text-sm text-zinc-500">Home / Cart / Checkout</p><h1 className="mt-2 text-3xl font-black sm:text-4xl">Secure Checkout</h1><div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-zinc-500"><span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4" /> Protected checkout</span><span className="flex items-center gap-1"><Truck className="h-4 w-4" /> Fast delivery</span></div></div>
    <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_390px]"><div className="space-y-6">
      {status === 'authenticated' && addresses.length > 0 && <section className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6"><h2 className="text-xl font-black">Saved addresses</h2><div className="mt-4 grid gap-3 sm:grid-cols-2">{addresses.map((a) => <button key={a.id} type="button" onClick={() => useAddress(a)} className="rounded-2xl border border-zinc-200 p-4 text-left transition hover:border-black"><div className="flex items-start justify-between"><p className="font-black">{a.name}</p>{a.isDefault && <span className="rounded-full bg-green-50 px-2 py-1 text-[10px] font-black uppercase text-green-700">Default</span>}</div><p className="mt-2 text-sm text-zinc-600">{a.line1}, {a.city}, {a.state} – {a.pincode}</p></button>)}</div></section>}
      <section className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6"><div className="flex items-center gap-2"><MapPin className="h-5 w-5" /><h2 className="text-xl font-black">Shipping Address</h2></div><div className="mt-5 grid gap-4 md:grid-cols-2"><input value={form.firstName} onChange={(e) => field('firstName', e.target.value)} placeholder="First name *" className="checkout-input"/><input value={form.lastName} onChange={(e) => field('lastName', e.target.value)} placeholder="Last name" className="checkout-input"/><input value={form.email} onChange={(e) => field('email', e.target.value)} type="email" placeholder="Email *" className="checkout-input md:col-span-2"/><input value={form.phone} onChange={(e) => field('phone', e.target.value.replace(/[^\d+]/g,''))} placeholder="Phone *" className="checkout-input md:col-span-2"/><input value={form.line1} onChange={(e) => field('line1', e.target.value)} placeholder="Street address *" className="checkout-input md:col-span-2"/><input value={form.line2} onChange={(e) => field('line2', e.target.value)} placeholder="Apartment / landmark" className="checkout-input md:col-span-2"/><input value={form.city} onChange={(e) => field('city', e.target.value)} placeholder="City *" className="checkout-input"/><input value={form.state} onChange={(e) => field('state', e.target.value)} placeholder="State *" className="checkout-input"/><input value={form.pincode} onChange={(e) => field('pincode', e.target.value.replace(/\D/g,'').slice(0,6))} inputMode="numeric" placeholder="Pincode *" className="checkout-input"/><input value={form.country} onChange={(e) => field('country', e.target.value)} placeholder="Country" className="checkout-input"/></div>{status === 'authenticated' && <label className="mt-4 flex items-center gap-2 text-sm text-zinc-600"><input type="checkbox" checked={saveAddress} onChange={(e) => setSaveAddress(e.target.checked)} className="accent-black" /> Save this address to my account</label>}</section>
      <section className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6"><h2 className="text-xl font-black">Payment Method</h2><div className="mt-4 grid gap-3 sm:grid-cols-3">{([{id:'UPI',label:'UPI',icon:Smartphone},{id:'CARD',label:'Card',icon:CreditCard},{id:'COD',label:'Cash on Delivery',icon:Truck}] as const).map(({id,label,icon:Icon}) => <button key={id} type="button" onClick={() => { setPayment(id); setError('') }} className={`rounded-2xl border p-4 text-left transition ${payment===id?'border-black bg-black text-white':'border-zinc-200 hover:border-zinc-400'}`}><Icon className="h-5 w-5"/><p className="mt-2 text-sm font-black">{label}</p></button>)}</div>{payment==='UPI' && <input value={upi} onChange={(e)=>setUpi(e.target.value)} placeholder="UPI ID (example: name@bank)" className="checkout-input mt-4"/>}{payment==='CARD' && <div className="mt-4 grid gap-3 sm:grid-cols-2"><input value={card.number} onChange={(e)=>setCard({...card,number:e.target.value.replace(/\D/g,'').slice(0,19)})} placeholder="Card number" className="checkout-input sm:col-span-2"/><input value={card.expiry} onChange={(e)=>setCard({...card,expiry:e.target.value.slice(0,5)})} placeholder="MM/YY" className="checkout-input"/><input value={card.cvv} onChange={(e)=>setCard({...card,cvv:e.target.value.replace(/\D/g,'').slice(0,4)})} type="password" placeholder="CVV" className="checkout-input"/></div>}{payment==='COD' && <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">Pay when your order arrives. Keep the exact amount or use the delivery partner's supported digital payment option.</p>}</section>
      {error && <div className="rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</div>}
    </div>
    <aside className="h-fit rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-32"><h2 className="text-2xl font-black">Order Summary</h2><div className="mt-5 max-h-72 space-y-4 overflow-y-auto pr-1">{items.map((item)=><div key={item.id} className="flex gap-3"><img src={item.image||'/placeholder.jpg'} alt="" className="h-16 w-14 rounded-lg object-cover"/><div className="min-w-0 flex-1"><p className="line-clamp-2 text-sm font-semibold">{item.name}</p><p className="mt-1 text-xs text-zinc-500">Qty {item.quantity}{item.size?` · Size ${item.size}`:''}{item.color?` · ${item.color}`:''}</p></div><p className="text-sm font-black">₹{item.price*item.quantity}</p></div>)}</div>{couponApplied&&<div className="mt-5 rounded-xl bg-green-50 px-3 py-2.5 text-sm font-semibold text-green-700">NOSTRA20 discount carried over from your cart — 20% off</div>}<div className="mt-6 space-y-2 border-t pt-4 text-sm"><div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal}</span></div>{discount>0&&<div className="flex justify-between text-green-700"><span>Discount</span><span>-₹{discount}</span></div>}<div className="flex justify-between"><span>Shipping</span><span>{shipping===0?'Free':`₹${shipping}`}</span></div><div className="flex justify-between"><span>Tax</span><span>₹{tax}</span></div></div><div className="mt-5 flex justify-between border-t pt-4 text-lg font-black"><span>Total</span><span>₹{total}</span></div>{error&&<div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</div>}<button type="button" onClick={placeOrder} disabled={placing||!items.length} className="mt-5 w-full rounded-full bg-[#ed1c24] px-5 py-3.5 text-sm font-black uppercase tracking-wide text-white transition hover:bg-[#c8151c] disabled:cursor-not-allowed disabled:bg-zinc-300">{placing?'Placing order…':'Place order securely'}</button><p className="mt-3 text-center text-[11px] leading-5 text-zinc-400">UPI/card are demo checkout methods in this portfolio project; no real payment is charged.</p></aside>
    </div></div></main>
}
