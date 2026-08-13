import ProductGrid from '@/components/product-grid'
import MenFilters from '@/components/men-filters'
import SortDropdown from '@/components/sort-dropdown'
import CategoryHeroSlider from '@/components/category-hero-slider'
import StyleCards from '@/components/style-cards'
import { getProductsByCategory } from '@/lib/product-service'
import { ArrowRight, Sparkles } from 'lucide-react'
import Link from 'next/link'

const heroSlides = [
  { eyebrow: 'NOSTRA CURATED / DROP 01', title: 'The new', accent: 'uniform', description: 'A rotating edit of polos, denim, baggy pants and street-ready layers built to mix together.', image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=88&w=2000&auto=format&fit=crop', href: '#products' },
  { eyebrow: 'SMART CASUAL / REWORKED', title: 'After hours', accent: 'polos', description: 'Clean collars, relaxed trousers and effortless pieces for plans that start at six and end whenever.', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=88&w=2000&auto=format&fit=crop', href: '#products' },
  { eyebrow: 'STREET DEPARTMENT', title: 'Go bigger', accent: 'baggy', description: 'Wide-leg bottoms, oversized tees and utility details inspired by city movement.', image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=88&w=2000&auto=format&fit=crop', href: '#products' },
]

const edits = [
  { title: 'Polos', subtitle: 'Clean classics', image: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?q=85&w=1000&auto=format&fit=crop' },
  { title: 'Jeans', subtitle: 'Denim department', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1000&auto=format&fit=crop' },
  { title: 'Baggy Pants', subtitle: 'Relaxed silhouettes', image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?q=80&w=1000&auto=format&fit=crop' },
  { title: 'Streetwear', subtitle: 'City uniform', image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1000&auto=format&fit=crop' },
  { title: 'T-Shirts', subtitle: 'Graphic rotation', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop' },
  { title: 'Shirts', subtitle: 'Elevated everyday', image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=1000&auto=format&fit=crop' },
  { title: 'Trousers', subtitle: 'Sharp & relaxed', image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=1000&auto=format&fit=crop' },
]

type Props = { searchParams: Promise<{ search?: string; color?: string; size?: string; maxPrice?: string; sort?: string; stock?: string }> }

export default async function CollectionsPage({ searchParams }: Props) {
  const params = await searchParams
  const search = params.search || ''
  const color = params.color || ''
  const size = params.size || ''
  const maxPrice = Number(params.maxPrice || 8000)
  const sort = params.sort || 'newest'
  const inStock = params.stock === '1'
  let collections = await getProductsByCategory('Collections')
  if (search) collections = collections.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
  if (color) collections = collections.filter((p) => p.colors.includes(color))
  if (size) collections = collections.filter((p) => p.sizes.includes(size))
  collections = collections.filter((p) => p.price <= maxPrice)
  if (inStock) collections = collections.filter((p) => p.stock > 0)
  if (sort === 'price_asc') collections.sort((a, b) => a.price - b.price)
  if (sort === 'price_desc') collections.sort((a, b) => b.price - a.price)

  return (
    <main className="bg-white pb-16">
      <CategoryHeroSlider slides={heroSlides} />
      <StyleCards title="Choose your mood" description="Swipe through NOSTRA's style departments and build a head-to-toe look without digging through endless categories." items={edits} />

      <section className="container-app pb-10">
        <div className="overflow-hidden rounded-[1.5rem] bg-[#0d0d0d] p-7 text-white md:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <div className="flex items-center gap-2 text-[#ff565d]"><Sparkles className="h-4 w-4" /><span className="text-xs font-black uppercase tracking-[0.22em]">Build a fit</span></div>
              <h2 className="mt-3 text-3xl font-black uppercase italic">Start with one hero piece. Build around it.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/65">Pair baggy bottoms with a fitted polo, or layer an oversized tee under a clean shirt. Our collection is designed for easy mixing.</p>
            </div>
            <Link href="#products" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-black uppercase tracking-wider text-black hover:bg-[#ed1c24] hover:text-white">Shop all <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section id="products" className="container-app scroll-mt-36 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8"><p className="text-xs font-black uppercase tracking-[0.24em] text-[#ed1c24]">The full collection</p><h2 className="mt-2 text-2xl font-black uppercase italic sm:text-3xl md:text-4xl">Curated drops</h2></div>
        <div className="grid min-w-0 gap-5 sm:gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <MenFilters />
          <div className="min-w-0">
            <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"><p className="text-sm text-zinc-600">Showing <span className="font-semibold text-black">{collections.length}</span> products</p><SortDropdown defaultValue={sort} /></div>
            <ProductGrid products={collections} />
          </div>
        </div>
      </section>
    </main>
  )
}
