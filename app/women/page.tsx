import ProductGrid from '@/components/product-grid'
import MenFilters from '@/components/men-filters'
import SortDropdown from '@/components/sort-dropdown'
import { getProductsByCategory } from '@/lib/product-service'

type Props = {
  searchParams: Promise<{
    search?: string
    color?: string
    size?: string
    maxPrice?: string
    sort?: string
  }>
}

export default async function WomenPage({ searchParams }: Props) {
  const params = await searchParams

  const search = params.search || ''
  const color = params.color || ''
  const size = params.size || ''
  const maxPrice = Number(params.maxPrice || 8000)
  const sort = params.sort || 'newest'

  let women = await getProductsByCategory('Women')

  if (search) {
    women = women.filter((p: any) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
  }

  if (color) {
    women = women.filter((p: any) => p.colors.includes(color))
  }

  if (size) {
    women = women.filter((p: any) => p.sizes.includes(size))
  }

  women = women.filter((p: any) => p.price <= maxPrice)

  if (sort === 'price_asc') {
    women = women.sort((a: any, b: any) => a.price - b.price)
  } else if (sort === 'price_desc') {
    women = women.sort((a: any, b: any) => b.price - a.price)
  }

  return (
    <main className="bg-[#f7f3ee] pb-16">
      <section className="border-b border-black/5 bg-white">
        <div className="container-app py-10">
          <p className="text-sm text-zinc-500">Home / Women</p>

          <h1 className="mt-2 text-4xl font-black tracking-tight">
            Women
          </h1>

          <p className="mt-2 max-w-2xl text-zinc-600">
            Elegant dresses, tops, blazers, and wardrobe essentials designed for modern women.
          </p>
        </div>
      </section>

      <section className="container-app py-8">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <MenFilters />

          <div>
            <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-zinc-600">
                Showing <span className="font-semibold text-black">{women.length}</span> products
              </p>

              <SortDropdown defaultValue={sort} />
            </div>

            <ProductGrid products={women} />
          </div>
        </div>
      </section>
    </main>
  )
}