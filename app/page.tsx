'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDownLeft,
  ArrowUpLeft,
  ArrowDownRight,
  ChevronLeft,
  ChevronRight,
  Truck,
  RefreshCcw,
  ShieldCheck,
  Percent,
  Star,
} from 'lucide-react'

export default function HomePage() {
  const heroSlides = [
    {
      badge: 'New Drop',
      heading: ['City Fits,', 'After Dark'],
      text: 'Clean layers, relaxed shapes and confident streetwear for every late-night plan.',
      image:
        'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?q=88&w=2000&auto=format&fit=crop',
    },
    {
      badge: 'Street Edit',
      heading: ['Make Your', 'Own Rules'],
      text: 'Statement silhouettes and easy everyday pieces made to stand out without trying too hard.',
      image:
        'https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=88&w=2000&auto=format&fit=crop',
    },
    {
      badge: 'Denim Season',
      heading: ['Blue Mood,', 'Big Energy'],
      text: 'Washed denim, oversized layers and effortless fits built for repeat wear.',
      image:
        'https://images.unsplash.com/photo-1548883354-94bcfe321cbb?q=88&w=2000&auto=format&fit=crop',
    },
    {
      badge: 'Weekend Uniform',
      heading: ['Relaxed By', 'Design'],
      text: 'Soft textures, easy tailoring and off-duty essentials that keep the look sharp.',
      image:
        'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=88&w=2000&auto=format&fit=crop',
    },
    {
      badge: 'Sneaker Culture',
      heading: ['Fresh From', 'The Ground Up'],
      text: 'Build the whole fit from the shoes up with clean sneakers and street-ready staples.',
      image:
        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=88&w=2000&auto=format&fit=crop',
    },
    {
      badge: 'Essential Layers',
      heading: ['Keep It', 'Effortless'],
      text: 'Minimal basics, premium layers and modern proportions for an always-ready wardrobe.',
      image:
        'https://images.unsplash.com/photo-1589310243389-96a5483213a8?q=88&w=2000&auto=format&fit=crop',
    },
    {
      badge: 'Nostra Select',
      heading: ['Dress For', 'Your Moment'],
      text: 'From coffee runs to night plans, curated looks made to move with your day.',
      image:
        'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=88&w=2000&auto=format&fit=crop',
    },
  ]

  const [heroIndex, setHeroIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroSlides.length])

  const changeHero = (dir: 'left' | 'right') => {
    setHeroIndex((prev) => {
      const next = dir === 'left' ? prev - 1 : prev + 1
      return (next + heroSlides.length) % heroSlides.length
    })
  }

  const newArrivalsRef = useRef<HTMLDivElement>(null)

  const scrollNewArrivals = (dir: 'left' | 'right') => {
    const el = newArrivalsRef.current
    if (!el) return
    el.scrollBy({ left: dir === 'left' ? -320 : 320, behavior: 'smooth' })
  }

  const newArrivals = [
    {
      name: 'Straight-Fit Denim: Oatmilk',
      category: 'Men Jeans',
      price: 1999,
      tag: 'Straight Fit',
      tagPosition: 'bottom' as const,
      image:
        'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Satin Shirt: Brunch',
      category: 'Shirts',
      price: 1499,
      tag: 'Oversized Fit',
      tagPosition: 'top' as const,
      image:
        'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Graphic Knit Polo',
      category: 'T-Shirts',
      price: 1699,
      tag: 'Relaxed Fit',
      tagPosition: 'top' as const,
      image:
        'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Graphic Print Tee',
      category: 'T-Shirts',
      price: 1099,
      tag: 'Oversized Fit',
      tagPosition: 'top' as const,
      image:
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Utility Cargo Pants',
      category: 'Men Pants',
      price: 2199,
      tag: 'Relaxed Fit',
      tagPosition: 'top' as const,
      image:
        'https://images.unsplash.com/photo-1517438476312-10d79c077509?q=80&w=800&auto=format&fit=crop',
    },
  ]

  const newInSlides = [
    {
      eyebrow: 'NOSTRA ORIGINALS: STREET FOOTBALL',
      headline: [
        { text: 'FOR THE ', color: 'white' as const },
        { text: 'LOVE', color: 'accent' as const },
        { text: ' OF THE ', color: 'white' as const },
        { text: 'STREETS', color: 'accent' as const },
      ],
      sub: 'ALL NEW DROP',
      image:
        'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=85&w=1920&auto=format&fit=crop',
    },
    {
      eyebrow: 'NOSTRA ORIGINALS: NIGHT RUN',
      headline: [
        { text: 'BUILT FOR ', color: 'white' as const },
        { text: 'MOTION', color: 'accent' as const },
        { text: ', MADE FOR ', color: 'white' as const },
        { text: 'MORE', color: 'accent' as const },
      ],
      sub: 'ALL NEW DROP',
      image:
        'https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=1920&auto=format&fit=crop',
    },
  ]

  const [newInIndex, setNewInIndex] = useState(0)

  const changeNewIn = (dir: 'left' | 'right') => {
    setNewInIndex((prev) => {
      const next = dir === 'left' ? prev - 1 : prev + 1
      return (next + newInSlides.length) % newInSlides.length
    })
  }

  const activeSlide = newInSlides[newInIndex]

  const fitGuide = [
    {
      name: 'Ben',
      fitType: 'Skinny Fit',
      image:
        'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=900&auto=format&fit=crop',
      callouts: [
        { label: 'skinny thigh', top: '28%', side: 'right' as const, offset: '4%', arrow: 'up-right' as const },
        { label: 'skinny knee', top: '58%', side: 'left' as const, offset: '4%', arrow: 'down-left' as const },
      ],
    },
    {
      name: 'Brak',
      fitType: 'Cropped Denim',
      image:
        'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=900&auto=format&fit=crop',
      callouts: [
        { label: 'wide thigh', top: '34%', side: 'right' as const, offset: '4%', arrow: 'up-right' as const },
      ],
    },
    {
      name: 'Clark',
      fitType: 'Regular Fit',
      image:
        'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=900&auto=format&fit=crop',
      callouts: [
        { label: 'regular knee', top: '20%', side: 'left' as const, offset: '4%', arrow: 'up-left' as const },
        { label: 'regular rise', top: '48%', side: 'right' as const, offset: '4%', arrow: 'down-right' as const },
        { label: 'regular leg opening', top: '68%', side: 'left' as const, offset: '4%', arrow: 'down-left' as const },
      ],
    },
  ]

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

  const categories = [
    {
      title: 'T-Shirts',
      href: '/category/t-shirts',
      image:
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=600&auto=format&fit=crop',
    },
    {
      title: 'Hoodies',
      href: '/category/hoodies',
      image:
        'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop',
    },
    {
      title: 'Sneakers',
      href: '/sneakers',
      image:
        'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop',
    },
    {
      title: 'Jackets',
      href: '/category/jackets',
      image:
        'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop',
    },
    {
      title: 'Caps',
      href: '/category/caps',
      image:
        'https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=600&auto=format&fit=crop',
    },
    {
      title: 'Accessories',
      href: '/category/accessories',
      image:
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop',
    },
  ]

  const perks = [
    { icon: Truck, title: 'Free Shipping', desc: 'On orders above ₹1,999' },
    { icon: RefreshCcw, title: '30 Day Returns', desc: 'Easy exchange & refunds' },
    { icon: ShieldCheck, title: '100% Secure', desc: 'Safe & trusted payments' },
    { icon: Percent, title: 'App Exclusive', desc: 'Extra 20% cashback' },
  ]

  return (
    <main className="bg-white text-zinc-900">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#0d0d0d]">
        <div className="relative h-[72svh] min-h-[540px] w-full overflow-hidden sm:h-[76vh] md:h-[78vh]">
          <div
            className="flex h-full"
            style={{
              width: `${heroSlides.length * 100}%`,
              transform: `translateX(-${(100 / heroSlides.length) * heroIndex}%)`,
              transition: 'transform 0.8s ease',
            }}
          >
            {heroSlides.map((slide, i) => (
              <div
                key={i}
                className="relative h-full shrink-0"
                style={{ width: `${100 / heroSlides.length}%` }}
              >
                <img
                  src={slide.image}
                  alt={slide.heading.join(' ')}
                  className="h-full w-full object-cover opacity-78"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-black/5" />
              </div>
            ))}
          </div>

          {/* Slide content overlay */}
          <div className="container-app pointer-events-none absolute inset-0 flex items-start pt-12 pb-32 sm:items-center sm:py-20">
            <div className="pointer-events-auto w-full max-w-2xl text-white">
              <span className="inline-block rounded bg-[#ed1c24] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.2em]">
                {heroSlides[heroIndex].badge}
              </span>

              <h1 className="mt-5 text-4xl font-black uppercase italic leading-[0.95] min-[390px]:text-5xl md:mt-6 md:text-7xl">
                {heroSlides[heroIndex].heading[0]}
                <br />
                <span className="text-[#ed1c24]">
                  {heroSlides[heroIndex].heading[1]}
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-6 text-white/85 sm:mt-6 sm:text-lg sm:leading-8">
                {heroSlides[heroIndex].text}
              </p>

              <div className="mt-6 grid w-full max-w-[360px] grid-cols-2 gap-2.5 sm:mt-10 sm:flex sm:max-w-none sm:flex-wrap sm:gap-4">
                <Link
                  href="/men"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#ed1c24] px-3 py-3 text-center text-[11px] font-extrabold uppercase tracking-wide text-white hover:bg-[#c8151c] sm:min-h-0 sm:justify-start sm:px-7 sm:text-sm"
                >
                  Shop Men
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/sneakers"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border-2 border-white px-3 py-3 text-center text-[11px] font-extrabold uppercase tracking-wide text-white hover:bg-white hover:text-black sm:min-h-0 sm:justify-start sm:px-7 sm:text-sm"
                >
                  Shop Sneakers
                </Link>
              </div>
            </div>
          </div>

          {/* Manual arrows */}
          <button
            aria-label="Previous slide"
            onClick={() => changeHero('left')}
            className="absolute bottom-20 left-4 z-20 rounded-full bg-white/90 p-2.5 shadow-md transition hover:bg-white md:bottom-auto md:left-6 md:top-1/2 md:-translate-y-1/2"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            aria-label="Next slide"
            onClick={() => changeHero('right')}
            className="absolute bottom-20 right-4 z-20 rounded-full bg-white/90 p-2.5 shadow-md transition hover:bg-white md:bottom-auto md:right-6 md:top-1/2 md:-translate-y-1/2"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setHeroIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === heroIndex ? 'w-6 bg-[#ed1c24]' : 'w-2 bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

         {/* Perks strip */}
      <section className="border-b border-zinc-200 bg-[#f7f7f8]">
        <div className="container-app grid grid-cols-2 gap-6 py-6 sm:flex sm:flex-nowrap sm:items-center sm:justify-between sm:gap-4">
          {perks.map((perk) => (
            <div
              key={perk.title}
              className="flex items-center justify-center gap-3 text-center sm:justify-start sm:text-left"
            >
              <perk.icon className="h-6 w-6 shrink-0 text-[#ed1c24]" />
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wide text-zinc-900">
                  {perk.title}
                </p>
                <p className="text-xs text-zinc-500">{perk.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop by category */}
      <section className="container-app py-12">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-black uppercase italic md:text-4xl">
            Shop by Category
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-4 md:grid-cols-6">
          {categories.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group flex flex-col items-center gap-3"
            >
              <div className="h-20 w-20 overflow-hidden rounded-full border-2 border-zinc-100 shadow-sm transition group-hover:border-[#ed1c24] md:h-28 md:w-28">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
              <p className="text-center text-xs font-bold uppercase tracking-wide text-zinc-800 group-hover:text-[#ed1c24] md:text-sm">
                {cat.title}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Category banners */}
      <section className="container-app pb-12">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Men',
              tag: 'Fresh out the lab',
              href: '/men',
              image:
                'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop',
            },
            {
              title: 'Sneakers',
              tag: 'Fresh pairs',
              href: '/sneakers',
              image:
                'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
            },
            {
              title: 'Collections',
              tag: 'Official collabs',
              href: '/collections',
              image:
                'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop',
            },
          ].map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group relative overflow-hidden rounded-xl bg-zinc-100 shadow-sm"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-[330px] w-full object-cover sm:h-[420px] transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#ff5257]">
                      {item.tag}
                    </p>
                    <h3 className="mt-1 text-2xl font-black uppercase italic">
                      {item.title}
                    </h3>
                  </div>

                  <span className="rounded-md bg-[#ed1c24] px-4 py-2 text-sm font-extrabold uppercase group-hover:bg-white group-hover:text-black">
                    Shop
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="bg-[#f7f7f8] py-12">
        <div className="container-app">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#ed1c24]">
                Bestsellers
              </p>
              <h2 className="mt-2 text-3xl font-black uppercase italic md:text-4xl">
                Most Loved This Week
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {trending.map((item) => (
              <div
                key={item.name}
                className="product-card group"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="product-image h-full w-full object-cover"
                  />
                  <span className="badge-new absolute left-3 top-3 rounded px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide">
                    Bestseller
                  </span>
                  <span className="badge-sale absolute right-3 top-3 rounded px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide">
                    -30%
                  </span>
                </div>

                <div className="p-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-zinc-400">
                    NOSTRA
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-zinc-900">
                    {item.name}
                  </h3>

                  <div className="mt-1 flex items-center gap-1 text-xs text-zinc-500">
                    <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                    4.5 (128)
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <p className="text-lg font-black text-zinc-900">
                      ₹{item.price}
                    </p>
                    <p className="text-sm text-zinc-400 line-through">
                      ₹{Math.round(item.price * 1.4)}
                    </p>
                  </div>

                  <button className="mt-4 w-full rounded-md bg-[#0d0d0d] px-4 py-3 text-xs font-extrabold uppercase tracking-wide text-white hover:bg-[#ed1c24]">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="relative py-14">
        <div className="container-app">
          <h2 className="text-center text-2xl font-black uppercase tracking-wide text-[#152048] md:text-3xl">
            New Arrivals
          </h2>

          <div className="relative mt-8">
            <button
              aria-label="Scroll left"
              onClick={() => scrollNewArrivals('left')}
              className="absolute left-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white p-2 shadow-md hover:bg-zinc-100 md:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              ref={newArrivalsRef}
              className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth"
            >
              {newArrivals.map((item) => (
                <Link
                  key={item.name}
                  href="/men"
                  className="group relative w-[70%] shrink-0 snap-start overflow-hidden rounded-lg border border-zinc-100 sm:w-[42%] md:w-[calc(25%-0.75rem)]"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-zinc-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    {item.tagPosition === 'top' && (
                      <span className="absolute left-0 top-3 bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-zinc-800">
                        {item.tag}
                      </span>
                    )}

                    {item.tagPosition === 'bottom' && (
                      <span className="absolute inset-x-0 bottom-0 bg-black/80 py-2 text-center text-sm font-extrabold uppercase tracking-[0.15em] text-white">
                        {item.tag}
                      </span>
                    )}
                  </div>

                  <div className="px-1 py-3">
                    <h3 className="text-sm font-semibold text-zinc-900">
                      {item.name}
                    </h3>
                    <p className="text-sm text-zinc-500">{item.category}</p>
                    <p className="mt-1 text-sm font-bold text-zinc-900">
                      ₹{item.price}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <button
              aria-label="Scroll right"
              onClick={() => scrollNewArrivals('right')}
              className="absolute right-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white p-2 shadow-md hover:bg-zinc-100 md:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* New In banner */}
      <section className="pb-14">
        <div className="container-app">
          <h2 className="text-center text-2xl font-black uppercase tracking-wide text-[#152048] md:text-3xl">
            New In
          </h2>
        </div>

        <div className="relative mt-6 overflow-hidden">
          <div className="relative h-[420px] w-full md:h-[560px]">
            <img
              src={activeSlide.image}
              alt="New in drop"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />
          </div>

          <button
            aria-label="Previous slide"
            onClick={() => changeNewIn('left')}
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-md hover:bg-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            aria-label="Next slide"
            onClick={() => changeNewIn('right')}
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-md hover:bg-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute inset-y-0 left-6 flex flex-col justify-center md:left-14">
            <h3 className="max-w-md text-4xl font-black uppercase italic leading-[1.05] md:text-6xl">
              {activeSlide.headline.map((part, i) => (
                <span
                  key={i}
                  className={
                    part.color === 'accent' ? 'text-[#8CFF3B]' : 'text-white'
                  }
                >
                  {part.text}
                </span>
              ))}
            </h3>

            <p className="mt-4 text-sm font-bold uppercase tracking-[0.3em] text-white/90">
              {activeSlide.sub}
            </p>
          </div>

          <div className="absolute bottom-4 right-4 text-right text-xs font-semibold uppercase tracking-wide text-white/90 md:bottom-6 md:right-8 md:text-sm">
            {activeSlide.eyebrow.split(':').map((line, i) => (
              <p key={i}>{line.trim()}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Fit Guide */}
      <section className="border-y border-zinc-100 bg-white py-12">
        <div className="container-app mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#ed1c24]">
            Find your fit
          </p>
          <h2 className="mt-2 text-2xl font-black uppercase tracking-wide text-[#152048] md:text-3xl">
            Jeans Fit Guide
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3">
          {fitGuide.map((fit) => (
            <div
              key={fit.name}
              className="relative border-zinc-100 md:border-r last:border-r-0"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-zinc-100">
                <img
                  src={fit.image}
                  alt={`${fit.name} ${fit.fitType}`}
                  className="h-full w-full object-cover"
                  style={{
                    outline: '2px dashed rgba(255,255,255,0.6)',
                    outlineOffset: '-14px',
                  }}
                />

                {/* Mild dark tint so callout labels stay readable on any photo */}
                <div className="absolute inset-0 bg-black/25" />

                {fit.callouts.map((c, i) => (
                  <div
                    key={i}
                    className="absolute flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1"
                    style={{
                      top: c.top,
                      ...(c.side === 'left' ? { left: c.offset } : { right: c.offset }),
                    }}
                  >
                    {c.arrow === 'up-right' && (
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-white" />
                    )}
                    {c.arrow === 'down-left' && (
                      <ArrowDownLeft className="h-5 w-5 shrink-0 text-white" />
                    )}
                    {c.arrow === 'up-left' && (
                      <ArrowUpLeft className="h-5 w-5 shrink-0 text-white" />
                    )}
                    {c.arrow === 'down-right' && (
                      <ArrowDownRight className="h-5 w-5 shrink-0 text-white" />
                    )}
                    <span className="font-marker whitespace-nowrap text-base leading-none text-white">
                      {c.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-white px-6 py-6 text-center">
                <h3 className="font-marker text-4xl leading-none text-zinc-900 md:text-5xl">
                  {fit.name}
                </h3>
                <p className="mt-2 text-sm font-black uppercase tracking-[0.25em] text-zinc-800">
                  {fit.fitType}
                </p>
                <Link
                  href="/men"
                  className="mt-4 inline-block text-xs font-bold uppercase tracking-wide text-[#ed1c24] hover:underline"
                >
                  Shop {fit.fitType} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container-app py-12">
        <div className="overflow-hidden rounded-xl bg-[#0d0d0d]">
          <div className="grid gap-8 px-6 py-12 md:grid-cols-2 md:items-center md:px-12">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#ed1c24]">
                Join the club
              </p>

              <h2 className="mt-3 text-3xl font-black uppercase italic leading-[1.05] text-white md:text-4xl">
                Get 20% off your first order
              </h2>

              <p className="mt-3 max-w-md text-sm text-zinc-400">
                Be the first to know about new drops and exclusive
                collections.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="h-12 flex-1 rounded-md border-2 border-white/10 bg-white/5 px-5 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#ed1c24]"
              />

              <button className="h-12 shrink-0 rounded-md bg-[#ed1c24] px-6 text-sm font-extrabold uppercase tracking-wide text-white hover:bg-[#c8151c]">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-[#0d0d0d] text-zinc-300">
        <div className="container-app grid gap-10 py-12 md:grid-cols-4">
          <div>
            <div className="text-2xl font-black italic tracking-tight text-white">
              NOSTRA<span className="text-[#ed1c24]">.</span>
            </div>
            <p className="mt-4 text-sm leading-6 text-zinc-400">
              Officially unofficial streetwear for people who don&apos;t do
              boring.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-wide text-white">
              Shop
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-zinc-400">
              <li><Link href="/men" className="hover:text-[#ed1c24]">Men</Link></li>
              <li><Link href="/sneakers" className="hover:text-[#ed1c24]">Sneakers</Link></li>
              <li><Link href="/collections" className="hover:text-[#ed1c24]">Collections</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-wide text-white">
              Support
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-zinc-400">
              <li className="hover:text-[#ed1c24]">Shipping</li>
              <li className="hover:text-[#ed1c24]">Returns</li>
              <li className="hover:text-[#ed1c24]">Track Order</li>
              <li className="hover:text-[#ed1c24]">Contact Us</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-wide text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-zinc-400">
              <li className="hover:text-[#ed1c24]">About</li>
              <li className="hover:text-[#ed1c24]">Careers</li>
              <li className="hover:text-[#ed1c24]">Privacy Policy</li>
              <li className="hover:text-[#ed1c24]">Terms of Service</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="container-app flex flex-col items-center justify-between gap-2 py-4 text-sm text-zinc-500 md:flex-row">
            <p>© 2026 NOSTRA. All rights reserved.</p>
            <p>Designed by Srinivasan B.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
