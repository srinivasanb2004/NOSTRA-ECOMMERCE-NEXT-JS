import { notFound } from 'next/navigation'
import ProductGrid from '@/components/product-grid'
import MenFilters from '@/components/men-filters'
import SortDropdown from '@/components/sort-dropdown'
import { getProductsBySubcategory } from '@/lib/product-service'

const categoryConfig = {
  't-shirts': {
    title: 'T-Shirts',
    eyebrow: 'Everyday rotation',
    description: 'Graphic tees, clean basics and relaxed silhouettes made for repeat wear.',
    image: 'https://images.unsplash.com/photo-1581382576815-c0edcf85a058?q=90&w=2400&auto=format&fit=crop',
    imagePosition: 'center 42%',
  },
  hoodies: {
    title: 'Hoodies',
    eyebrow: 'Comfort, upgraded',
    description: 'Heavyweight layers and relaxed hoodies for off-duty days and late-night plans.',
    image: 'https://images.unsplash.com/photo-1534265618661-adfe32dfe515?q=90&w=2400&auto=format&fit=crop',
    imagePosition: 'center 58%',
  },
  jackets: {
    title: 'Jackets',
    eyebrow: 'Layer up',
    description: 'Denim, bomber and utility jackets designed to finish the fit without overthinking it.',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=90&w=2000&auto=format&fit=crop',
  },
  caps: {
    title: 'Caps',
    eyebrow: 'Top it off',
    description: 'Everyday caps, clean logos and street-ready headwear for the final detail.',
    image: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?q=90&w=2000&auto=format&fit=crop',
  },
  accessories: {
    title: 'Accessories',
    eyebrow: 'Details matter',
    description: 'Bags, watches, sunglasses and everyday add-ons that complete your rotation.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=90&w=2000&auto=format&fit=crop',
    accessoryImages: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=90&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=90&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=90&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=90&w=1200&auto=format&fit=crop',
    ],
  },
} as const

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ search?: string; color?: string; size?: string; maxPrice?: string; sort?: string; stock?: string }>
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params
  const config = categoryConfig[slug as keyof typeof categoryConfig]
  if (!config) notFound()

  const query = await searchParams
  const search = query.search || ''
  const color = query.color || ''
  const size = query.size || ''
  const maxPrice = Number(query.maxPrice || 8000)
  const sort = query.sort || 'newest'
  const inStock = query.stock === '1'

  let products = await getProductsBySubcategory(config.title)
  if (search) products = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
  if (color) products = products.filter((p) => p.colors.includes(color))
  if (size) products = products.filter((p) => p.sizes.includes(size))
  products = products.filter((p) => p.price <= maxPrice)
  if (inStock) products = products.filter((p) => p.stock > 0)
  if (sort === 'price_asc') products.sort((a, b) => a.price - b.price)
  if (sort === 'price_desc') products.sort((a, b) => b.price - a.price)

  return (
    <main className="bg-white pb-16">
      <section className="relative isolate overflow-hidden bg-black">
        <div className="relative h-[52svh] min-h-[420px] sm:h-[58vh]">
          {'accessoryImages' in config ? (
            <div className="absolute inset-0 grid grid-cols-2 md:grid-cols-4">
              {config.accessoryImages.map((image, index) => (
                <div key={image} className="relative min-h-0 overflow-hidden border-white/10 md:border-r">
                  <img
                    src={image}
                    alt={['NOSTRA watch', 'NOSTRA sunglasses', 'NOSTRA bracelet', 'NOSTRA chain'][index]}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          ) : (
            <img
              src={config.image}
              alt={config.title}
              className="h-full w-full object-cover opacity-90"
              style={{ objectPosition: 'imagePosition' in config ? config.imagePosition : 'center' }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-black/5" />
          <div className="container-app absolute inset-0 flex items-center">
            <div className="max-w-2xl text-white">
              <p className="text-xs font-black uppercase tracking-[0.24em] text-[#ff565d]">{config.eyebrow}</p>
              <h1 className="mt-3 text-5xl font-black uppercase italic leading-none sm:text-6xl md:text-7xl">{config.title}</h1>
              <p className="mt-4 max-w-xl text-sm leading-6 text-white/75 sm:text-base">{config.description}</p>
              <a href="#products" className="mt-7 inline-flex rounded-full bg-[#ed1c24] px-6 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-white hover:text-black">Shop {config.title}</a>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="container-app scroll-mt-36 py-8 sm:py-12">
        <div className="mb-6 sm:mb-8">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-[#ed1c24]">NOSTRA {config.title}</p>
          <h2 className="mt-2 text-2xl font-black uppercase italic sm:text-3xl md:text-4xl">Shop the category</h2>
        </div>
        <div className="grid min-w-0 gap-5 sm:gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <MenFilters />
          <div className="min-w-0">
            <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-zinc-600">Showing <span className="font-semibold text-black">{products.length}</span> products</p>
              <SortDropdown defaultValue={sort} />
            </div>
            {products.length > 0 ? <ProductGrid products={products} /> : (
              <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-10 text-center">
                <h3 className="text-xl font-black">Products are ready to be seeded</h3>
                <p className="mt-2 text-sm text-zinc-500">Run <code>npm run seed</code> to load the updated {config.title} products.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
