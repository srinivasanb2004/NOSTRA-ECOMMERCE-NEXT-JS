import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export type StyleCard = {
  title: string
  subtitle: string
  image: string
  href?: string
}

export default function StyleCards({ title, description, items }: { title: string; description: string; items: StyleCard[] }) {
  return (
    <section className="container-app py-12 md:py-16">
      <div className="mb-7 flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.25em] text-[#ed1c24]">Curated for you</p>
          <h2 className="mt-2 text-3xl font-black uppercase italic md:text-4xl">{title}</h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-zinc-500">{description}</p>
      </div>

      <div className="flex snap-x gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((item) => (
          <Link key={item.title} href={item.href || '#products'} className="group min-w-[76%] snap-start overflow-hidden rounded-[1.4rem] bg-zinc-100 sm:min-w-[46%] lg:min-w-[30%]">
            <div className="relative h-[340px] overflow-hidden sm:h-[420px]">
              <img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5 text-white">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">{item.subtitle}</p>
                  <h3 className="mt-1 text-2xl font-black uppercase italic">{item.title}</h3>
                </div>
                <span className="rounded-full bg-white p-2.5 text-black transition group-hover:bg-[#ed1c24] group-hover:text-white">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
