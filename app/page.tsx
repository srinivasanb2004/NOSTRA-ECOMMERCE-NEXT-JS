'use client'

import Link from 'next/link'
import { ArrowRight, Truck, RefreshCcw, ShieldCheck, Star } from 'lucide-react'

export default function HomePage() {
  const trending = [
    {
      name: 'Oversized Graphic Tee',
      price: 1499,
      image:
        'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Premium Beige Hoodie',
      price: 2499,
      image:
        'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Satin Relaxed Shirt',
      price: 1999,
      image:
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Classic Denim Jacket',
      price: 3299,
      image:
        'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop',
    },
  ]

  return (
    <main className="bg-[#f7f3ee] text-zinc-900">
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop"
            alt="Fashion hero"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>

        <div className="container-app relative flex min-h-[80vh] items-center py-20">
          <div className="max-w-2xl text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/80">
              New season • premium essentials
            </p>

            <h1 className="mt-6 text-5xl font-black leading-[0.95] md:text-7xl">
              Wear confidence every day
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
              Elevated everyday fashion inspired by premium streetwear and modern
              essentials.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/men"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-black hover:bg-zinc-200"
              >
                Shop Men
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/women"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                Shop Women
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Category cards */}
      <section className="container-app py-16">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500">
            Shop by category
          </p>
          <h2 className="mt-2 text-3xl font-black md:text-4xl">
            Curated collections
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Men',
              href: '/men',
              image:
                'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop',
            },
            {
              title: 'Women',
              href: '/women',
              image:
                'https://images.unsplash.com/photo-1524504388940-b1c1722653f?q=80&w=1200&auto=format&fit=crop',
            },
            {
              title: 'Collections',
              href: '/collections',
              image:
                'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop',
            },
          ].map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group relative overflow-hidden rounded-[2rem] bg-zinc-100 shadow-sm"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-white/70">
                      Explore
                    </p>
                    <h3 className="mt-1 text-2xl font-black">{item.title}</h3>
                  </div>

                  <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur group-hover:bg-white group-hover:text-black">
                    Shop
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="container-app pb-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500">
              Trending now
            </p>
            <h2 className="mt-2 text-3xl font-black md:text-4xl">
              Most loved this week
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {trending.map((item) => (
            <div
              key={item.name}
              className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-black px-3 py-1 text-[11px] font-semibold text-white">
                  Bestseller
                </span>
              </div>

              <div className="p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  NOSTRA
                </p>
                <h3 className="mt-1 text-sm font-semibold text-zinc-900">
                  {item.name}
                </h3>

                <div className="mt-3 flex items-center gap-2">
                  <p className="text-lg font-black text-zinc-900">
                    ₹{item.price}
                  </p>
                  <p className="text-sm text-zinc-400 line-through">
                    ₹{Math.round(item.price * 1.4)}
                  </p>
                </div>

                <button className="mt-4 w-full rounded-full bg-black px-4 py-3 text-sm font-semibold text-white hover:bg-zinc-800">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container-app pb-16">
        <div className="rounded-[2.5rem] border border-zinc-200 bg-white px-6 py-12 text-center shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500">
            Join the club
          </p>

          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            Get 10% off your first order
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-zinc-600">
            Be the first to know about new drops and exclusive collections.
          </p>

          <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="h-12 flex-1 rounded-full border border-zinc-200 px-5 outline-none focus:border-black"
            />

            <button className="h-12 rounded-full bg-black px-6 text-sm font-semibold text-white hover:bg-zinc-800">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white">
        <div className="container-app grid gap-10 py-12 md:grid-cols-4">
          <div>
            <div className="text-2xl font-black tracking-[0.35em]">
              NOSTRA
            </div>
            <p className="mt-4 text-sm leading-6 text-zinc-600">
              Premium everyday fashion inspired by modern streetwear.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-wide">
              Shop
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-zinc-600">
              <li><Link href="/men">Men</Link></li>
              <li><Link href="/women">Women</Link></li>
              <li><Link href="/collections">Collections</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-wide">
              Support
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-zinc-600">
              <li>Shipping</li>
              <li>Returns</li>
              <li>Track Order</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-wide">
              Company
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-zinc-600">
              <li>About</li>
              <li>Careers</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-200">
          <div className="container-app flex flex-col items-center justify-between gap-2 py-4 text-sm text-zinc-500 md:flex-row">
            <p>© 2026 NOSTRA. All rights reserved.</p>
            <p>Designed by Srinivasan B.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}