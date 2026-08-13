'use client'

import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'

export type HeroSlide = {
  eyebrow: string
  title: string
  accent: string
  description: string
  image: string
  href?: string
  cta?: string
}

export default function CategoryHeroSlider({
  slides,
  compact = false,
}: {
  slides: HeroSlide[]
  compact?: boolean
}) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [slides.length])

  const move = (direction: number) => {
    setIndex((current) => (current + direction + slides.length) % slides.length)
  }

  return (
    <section className="container-app pt-6 md:pt-8">
      <div className={`relative overflow-hidden rounded-[1.5rem] bg-black ${compact ? 'h-[400px] sm:h-[430px]' : 'h-[500px] sm:h-[540px] md:h-[610px]'}`}>
        {slides.map((slide, slideIndex) => (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-700 ${slideIndex === index ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          >
            <img src={slide.image} alt={slide.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/78 via-black/30 to-transparent" />
          </div>
        ))}

        <div className="relative z-10 flex h-full items-end p-5 text-white sm:p-7 md:items-center md:p-14">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.28em] text-[#ff565d]">
              {slides[index].eyebrow}
            </p>
            <h1 className="mt-4 text-3xl font-black uppercase italic leading-[0.95] min-[380px]:text-4xl md:text-6xl">
              {slides[index].title}{' '}
              <span className="text-[#ed1c24]">{slides[index].accent}</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/80 sm:mt-5 sm:leading-7 md:text-base">
              {slides[index].description}
            </p>
            <Link
              href={slides[index].href || '#products'}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[11px] sm:mt-7 sm:px-6 sm:text-xs font-black uppercase tracking-[0.14em] text-black transition hover:-translate-y-0.5 hover:bg-[#ed1c24] hover:text-white"
            >
              {slides[index].cta || 'Shop the edit'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <button onClick={() => move(-1)} aria-label="Previous banner" className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-black shadow-lg transition hover:scale-105 md:block">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button onClick={() => move(1)} aria-label="Next banner" className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-black shadow-lg transition hover:scale-105 md:block">
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="absolute bottom-4 right-4 z-20 flex gap-1.5 sm:bottom-5 sm:right-6 sm:gap-2">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.title}
              onClick={() => setIndex(slideIndex)}
              aria-label={`Show ${slide.title}`}
              className={`h-1.5 rounded-full transition-all ${slideIndex === index ? 'w-8 bg-[#ed1c24]' : 'w-3 bg-white/50 hover:bg-white'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
