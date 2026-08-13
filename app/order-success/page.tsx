import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'

export default function OrderSuccessPage() {
  return (
    <main className="container-app flex min-h-[65vh] items-center justify-center py-12 sm:py-20">
      <div className="max-w-md rounded-[1.5rem] border border-zinc-200 bg-white p-6 text-center shadow-sm sm:rounded-[2rem] sm:p-10">
        <CheckCircle2 className="mx-auto h-20 w-20 text-green-600" />

        <h1 className="mt-6 text-3xl font-black">Order Confirmed!</h1>

        <p className="mt-3 text-zinc-600">
          Thank you for shopping with NOSTRA. Your order has been placed successfully.
        </p>

        <div className="mt-6 rounded-xl bg-zinc-50 p-4 text-sm text-zinc-700">
          Estimated delivery: <span className="font-semibold">2-5 business days</span>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/men"
            className="rounded-md bg-[#ed1c24] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white hover:bg-[#c8151c]"
          >
            Continue Shopping
          </Link>

          <Link
            href="/"
            className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold hover:border-black"
          >
            Go to Home
          </Link>
        </div>
      </div>
    </main>
  )
}