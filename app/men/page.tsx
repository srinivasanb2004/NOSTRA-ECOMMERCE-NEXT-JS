import ProductGrid from '@/components/product-grid'
import MenFilters from '@/components/men-filters'
import CategoryHeroSlider from '@/components/category-hero-slider'
import StyleCards from '@/components/style-cards'
import { getProductsByCategory } from '@/lib/product-service'
import SortDropdown from '@/components/sort-dropdown'

const heroSlides = [
  { eyebrow: 'NOSTRA MEN / CITY EDIT', title: 'Built for', accent: 'the city', description: 'Sharp layers, relaxed shapes and an effortless streetwear attitude for every day.', image: 'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?q=88&w=2000&auto=format&fit=crop', href: '#products', cta: 'Shop the edit' },
  { eyebrow: 'SMART CASUAL / REWORKED', title: 'Clean meets', accent: 'relaxed', description: 'Easy shirts, modern tailoring and polished essentials without the formal feel.', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=88&w=2000&auto=format&fit=crop', href: '#products', cta: 'Explore shirts' },
  { eyebrow: 'DENIM DEPARTMENT', title: 'Every wash,', accent: 'your way', description: 'Classic blues, washed blacks and relaxed denim made for everyday rotation.', image: 'https://images.unsplash.com/photo-1548883354-94bcfe321cbb?q=88&w=2000&auto=format&fit=crop', href: '#products', cta: 'Shop denim' },
  { eyebrow: 'OFF-DUTY / ESSENTIALS', title: 'Keep it', accent: 'effortless', description: 'Premium basics and laid-back silhouettes for weekends, travel and everything between.', image: 'https://images.unsplash.com/photo-1589310243389-96a5483213a8?q=88&w=2000&auto=format&fit=crop', href: '#products', cta: 'See essentials' },
  { eyebrow: 'MODERN MENSWEAR / DROP 02', title: 'Details make', accent: 'the fit', description: 'Simple pieces with stronger proportions, cleaner styling and a confident finish.', image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=88&w=2000&auto=format&fit=crop', href: '#products', cta: 'Discover the drop' },
  { eyebrow: 'STREET READY / EVERYDAY', title: 'Move with', accent: 'confidence', description: 'Versatile streetwear built to mix, layer and wear on repeat.', image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=88&w=2000&auto=format&fit=crop', href: '#products', cta: 'Shop now' },
]

const styleCards = [
  { title: 'Oversized Tees', subtitle: 'Daily rotation', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop' },
  { title: 'Relaxed Shirts', subtitle: 'Smart casual', image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=1000&auto=format&fit=crop' },
  { title: 'Denim', subtitle: 'Forever essential', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1000&auto=format&fit=crop' },
  { title: 'Street Layers', subtitle: 'Fresh drop', image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1000&auto=format&fit=crop' },
]

type Props = { searchParams: Promise<{ search?: string; color?: string; size?: string; maxPrice?: string; sort?: string; stock?: string }> }

export default async function MenPage({ searchParams }: Props) {
  const params = await searchParams
  const search = params.search || ''
  const color = params.color || ''
  const size = params.size || ''
  const maxPrice = Number(params.maxPrice || 8000)
  const sort = params.sort || 'newest'
  const inStock = params.stock === '1'
  let men = await getProductsByCategory('Men')

  if (search) men = men.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
  if (color) men = men.filter((p) => p.colors.includes(color))
  if (size) men = men.filter((p) => p.sizes.includes(size))
  men = men.filter((p) => p.price <= maxPrice)
  if (inStock) men = men.filter((p) => p.stock > 0)
  if (sort === 'price_asc') men.sort((a, b) => a.price - b.price)
  if (sort === 'price_desc') men.sort((a, b) => b.price - a.price)

  return (
    <main className="bg-white pb-16">
      <CategoryHeroSlider slides={heroSlides} />
      <StyleCards title="Shop the men's edit" description="Jump into the silhouettes defining this season—from oversized tees to relaxed denim and elevated shirts." items={styleCards} />
      <section id="products" className="container-app scroll-mt-36 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-[#ed1c24]">All menswear</p>
          <h2 className="mt-2 text-2xl font-black uppercase italic sm:text-3xl md:text-4xl">Find your next fit</h2>
        </div>
        <div className="grid min-w-0 gap-5 sm:gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <MenFilters />
          <div className="min-w-0">
            <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-zinc-600">Showing <span className="font-semibold text-black">{men.length}</span> products</p>
              <SortDropdown defaultValue={sort} />
            </div>
            <ProductGrid products={men} />
          </div>
        </div>
      </section>
    </main>
  )
}
