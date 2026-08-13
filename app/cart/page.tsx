'use client'

import Link from 'next/link'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/lib/store'

export default function CartPage() {
  const { items, increase, decrease, removeItem } = useCartStore()

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const shipping = subtotal > 1999 ? 0 : 99
  const tax = Math.round(subtotal * 0.05)
  const total = subtotal + shipping + tax

  if (items.length === 0) {
    return (
      <main className="container-app py-20 text-center">
        <div className="mx-auto max-w-md rounded-[2rem] border border-zinc-200 bg-white p-10 shadow-sm">
          <ShoppingBag className="mx-auto h-16 w-16 text-zinc-300" />
          <h1 className="mt-6 text-3xl font-black">Your cart is empty</h1>
          <p className="mt-2 text-zinc-600">
            Looks like you haven't added anything yet.
          </p>
          <Link
            href="/men"
            className="mt-6 inline-flex rounded-md bg-[#ed1c24] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white hover:bg-[#c8151c]"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="bg-white">
      <div className="container-app py-10">
        <div className="mb-8">
          <p className="text-sm text-zinc-500">Home / Cart</p>
          <h1 className="mt-2 text-4xl font-black">Shopping Cart</h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          {/* Items */}
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 rounded-[2rem] border border-zinc-200 bg-white p-4 shadow-sm"
              >
                <div className="h-32 w-24 overflow-hidden rounded-xl bg-zinc-100">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-zinc-400">
                      Image
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                      NOSTRA
                    </p>

                    <h3 className="mt-1 text-lg font-semibold text-zinc-900">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-lg font-black text-zinc-900">
                      ₹{item.price}
                    </p>

                    <p className="mt-2 text-sm text-zinc-500">
                      Delivery in 2-4 days
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 rounded-full border border-zinc-200 px-2 py-1">
                      <button
                        onClick={() => decrease(item.id)}
                        className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-zinc-100"
                      >
                        <Minus className="h-4 w-4" />
                      </button>

                      <span className="min-w-6 text-center text-sm font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increase(item.id)}
                        className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-zinc-100"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="flex items-center gap-1 text-sm font-medium text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <aside className="sticky top-24 h-fit rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-black">Order Summary</h2>

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-600">Subtotal</span>
                <span className="font-semibold">₹{subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-zinc-600">Shipping</span>
                <span className="font-semibold">
                  {shipping === 0 ? 'Free' : `₹${shipping}`}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-zinc-600">Tax</span>
                <span className="font-semibold">₹{tax}</span>
              </div>
            </div>

            <div className="mt-6 border-t border-zinc-200 pt-4">
              <div className="flex justify-between text-lg font-black">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-zinc-50 p-3">
              <div className="flex gap-2">
                <input
                  placeholder="Coupon code"
                  className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-black"
                />
                <button className="rounded-lg border border-black px-4 py-2 text-sm font-semibold hover:bg-black hover:text-white">
                  Apply
                </button>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-green-50 p-3 text-sm text-green-700">
              🎉 You qualify for free shipping on orders above ₹1999.
            </div>

            <Link
              href="/checkout"
              className="mt-6 flex w-full items-center justify-center rounded-md bg-[#ed1c24] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white hover:bg-[#c8151c]"
            >
              Proceed to Checkout
            </Link>

            <p className="mt-4 text-center text-xs text-zinc-500">
              Secure checkout • Easy returns • Trusted payments
            </p>
          </aside>
        </div>
      </div>
    </main>
  )
}