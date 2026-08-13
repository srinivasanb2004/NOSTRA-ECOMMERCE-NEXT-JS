'use client'

import Link from 'next/link'
import { useCartStore } from '@/lib/store'

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore()

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const shipping = subtotal > 1999 ? 0 : 99
  const tax = Math.round(subtotal * 0.05)
  const total = subtotal + shipping + tax

  return (
    <main className="bg-white">
      <div className="container-app py-6 sm:py-10">
        <div className="mb-8">
          <p className="text-sm text-zinc-500">Home / Checkout</p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">Checkout</h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          {/* Form */}
          <div className="space-y-6 rounded-[1.5rem] border border-zinc-200 bg-white p-4 shadow-sm sm:rounded-[2rem] sm:p-6">
            <section>
              <h2 className="text-xl font-black">Shipping Address</h2>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <input placeholder="First name" className="rounded-xl border border-zinc-200 px-4 py-3 outline-none focus:border-black" />
                <input placeholder="Last name" className="rounded-xl border border-zinc-200 px-4 py-3 outline-none focus:border-black" />
                <input placeholder="Email" type="email" className="rounded-xl border border-zinc-200 px-4 py-3 outline-none focus:border-black md:col-span-2" />
                <input placeholder="Phone" className="rounded-xl border border-zinc-200 px-4 py-3 outline-none focus:border-black md:col-span-2" />
                <input placeholder="Street address" className="rounded-xl border border-zinc-200 px-4 py-3 outline-none focus:border-black md:col-span-2" />
                <input placeholder="City" className="rounded-xl border border-zinc-200 px-4 py-3 outline-none focus:border-black" />
                <input placeholder="State" className="rounded-xl border border-zinc-200 px-4 py-3 outline-none focus:border-black" />
                <input placeholder="Postal code" className="rounded-xl border border-zinc-200 px-4 py-3 outline-none focus:border-black" />
                <input placeholder="Country" className="rounded-xl border border-zinc-200 px-4 py-3 outline-none focus:border-black" />
              </div>
            </section>

            <section className="border-t border-zinc-200 pt-6">
              <h2 className="text-xl font-black">Payment Method</h2>

              <div className="mt-4 space-y-3">
                <label className="flex items-center gap-3 rounded-xl border border-zinc-200 p-4">
                  <input type="radio" name="payment" defaultChecked />
                  UPI
                </label>

                <label className="flex items-center gap-3 rounded-xl border border-zinc-200 p-4">
                  <input type="radio" name="payment" />
                  Credit / Debit Card
                </label>

                <label className="flex items-center gap-3 rounded-xl border border-zinc-200 p-4">
                  <input type="radio" name="payment" />
                  Cash on Delivery
                </label>
              </div>
            </section>

            <Link
              href="/order-success"
              onClick={() => clearCart()}
              className="flex w-full items-center justify-center rounded-md bg-[#ed1c24] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white hover:bg-[#c8151c]"
            >
              Place Order
            </Link>
          </div>

          {/* Summary */}
          <aside className="h-fit rounded-[1.5rem] border border-zinc-200 bg-white p-4 shadow-sm sm:rounded-[2rem] sm:p-6 lg:sticky lg:top-32">
            <h2 className="text-2xl font-black">Order Summary</h2>

            <div className="mt-6 space-y-4 text-sm">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between gap-4">
                  <span className="text-zinc-700">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-semibold">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-zinc-200 pt-4 text-sm space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>₹{tax}</span>
              </div>
            </div>

            <div className="mt-6 border-t border-zinc-200 pt-4 flex justify-between text-lg font-black">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}