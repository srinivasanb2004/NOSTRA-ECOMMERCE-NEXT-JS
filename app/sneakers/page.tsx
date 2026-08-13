import ProductGrid from '@/components/product-grid'
import CategoryHeroSlider from '@/components/category-hero-slider'
import StyleCards from '@/components/style-cards'
import MenFilters from '@/components/men-filters'
import SortDropdown from '@/components/sort-dropdown'
import { getProductsByCategory } from '@/lib/product-service'
import { Footprints, RefreshCcw, ShieldCheck, Truck } from 'lucide-react'

const heroSlides = [
  { eyebrow: 'NOSTRA SNEAKERS / NEW DROP', title: 'Step into', accent: 'new', description: 'Everyday sneakers, retro runners and statement soles curated for the rest of your wardrobe.', image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=90&w=2000&auto=format&fit=crop', href: '#products', cta: 'Shop sneakers' },
  { eyebrow: 'COURT CLASSICS', title: 'Keep it', accent: 'clean', description: 'Low-profile silhouettes and timeless colourways for an effortless daily rotation.', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=90&w=2000&auto=format&fit=crop', href: '#products', cta: 'See court styles' },
  { eyebrow: 'RUNNER ENERGY', title: 'Made to', accent: 'move', description: 'Cushioned shapes, technical details and bold soles that bring motion to every fit.', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=90&w=2000&auto=format&fit=crop', href: '#products', cta: 'Explore runners' },
]

const shoeEdits = [
  { title: 'Low Tops', subtitle: 'Everyday essential', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop' },
  { title: 'Retro Runners', subtitle: 'Archive energy', image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1000&auto=format&fit=crop' },
  { title: 'Chunky Soles', subtitle: 'Go bold', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop' },
  { title: 'White Sneakers', subtitle: 'Clean rotation', image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?q=80&w=1000&auto=format&fit=crop' },
  { title: 'High Tops', subtitle: 'Street icon', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1000&auto=format&fit=crop' },
]

type Props = { searchParams: Promise<{ search?: string; color?: string; size?: string; maxPrice?: string; sort?: string; stock?: string }> }

export default async function SneakersPage({ searchParams }: Props) {
  const params = await searchParams
  const search = params.search || ''
  const color = params.color || ''
  const size = params.size || ''
  const maxPrice = Number(params.maxPrice || 8000)
  const sort = params.sort || 'newest'
  const inStock = params.stock === '1'
  let sneakers = await getProductsByCategory('Sneakers')
  if (search) sneakers = sneakers.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
  if (color) sneakers = sneakers.filter((p) => p.colors.includes(color))
  if (size) sneakers = sneakers.filter((p) => p.sizes.includes(size))
  sneakers = sneakers.filter((p) => p.price <= maxPrice)
  if (inStock) sneakers = sneakers.filter((p) => p.stock > 0)
  if (sort === 'price_asc') sneakers.sort((a, b) => a.price - b.price)
  if (sort === 'price_desc') sneakers.sort((a, b) => b.price - a.price)

  return (
    <main className="bg-white pb-16">
      <CategoryHeroSlider slides={heroSlides} />
      <StyleCards title="Pick your pair" description="Browse by sneaker mood—from minimal low tops to retro runners and statement soles." items={shoeEdits} />
      <section className="border-y border-zinc-200 bg-zinc-50">
        <div className="container-app grid grid-cols-2 gap-6 py-7 md:grid-cols-4">
          {[{ icon: Footprints, title: 'Fit-first selection', text: 'Everyday comfort' }, { icon: Truck, title: 'Free shipping', text: 'Above ₹1,999' }, { icon: RefreshCcw, title: 'Easy returns', text: '30 day window' }, { icon: ShieldCheck, title: 'Secure checkout', text: 'Trusted payments' }].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3"><span className="rounded-full bg-white p-2.5 shadow-sm"><Icon className="h-5 w-5" /></span><div><p className="text-xs font-black uppercase">{title}</p><p className="text-xs text-zinc-500">{text}</p></div></div>
          ))}
        </div>
      </section>
      <section id="products" className="container-app scroll-mt-36 py-12">
        <div className="mb-6 sm:mb-8"><p className="text-xs font-black uppercase tracking-[0.24em] text-[#ed1c24]">Sneaker wall</p><h2 className="mt-2 text-2xl font-black uppercase italic sm:text-3xl md:text-4xl">Fresh pairs</h2></div>
        <div className="grid min-w-0 gap-5 sm:gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <MenFilters />
          <div className="min-w-0">
            <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"><p className="text-sm text-zinc-600">Showing <span className="font-semibold text-black">{sneakers.length}</span> products</p><SortDropdown defaultValue={sort} /></div>
            {sneakers.length > 0 ? <ProductGrid products={sneakers} /> : <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-10 text-center"><h3 className="text-xl font-black">Sneaker catalog ready for products</h3><p className="mt-2 text-sm text-zinc-500">Run the updated seed to add the Sneakers catalog to your database.</p></div>}
          </div>
        </div>
      </section>
    </main>
  )
}
