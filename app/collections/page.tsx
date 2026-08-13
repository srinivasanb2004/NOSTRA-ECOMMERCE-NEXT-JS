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

export default async function CollectionsPage({
  searchParams,
}: Props) {
  const params = await searchParams

  const search = params.search || ''
  const color = params.color || ''
  const size = params.size || ''
  const maxPrice = Number(params.maxPrice || 8000)
  const sort = params.sort || 'newest'

  let collections = await getProductsByCategory('Collections')

  if (search) {
    collections = collections.filter((p: any) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
  }

  if (color) {
    collections = collections.filter((p: any) => p.colors.includes(color))
  }

  if (size) {
    collections = collections.filter((p: any) => p.sizes.includes(size))
  }

  collections = collections.filter((p: any) => p.price <= maxPrice)

  if (sort === 'price_asc') {
    collections = collections.sort((a: any, b: any) => a.price - b.price)
  } else if (sort === 'price_desc') {
    collections = collections.sort((a: any, b: any) => b.price - a.price)
  }

  return (
    <main className="bg-[#f7f3ee] pb-16">
      <section className="border-b border-black/5 bg-white">
        <div className="container-app py-10">
          <p className="text-sm text-zinc-500">Home / Collections</p>

          <h1 className="mt-2 text-4xl font-black tracking-tight">
            Collections
          </h1>

          <p className="mt-2 max-w-2xl text-zinc-600">
            Curated capsule wardrobes, seasonal edits, and limited-edition fashion collections.
          </p>
        </div>
      </section>

      <section className="container-app py-8">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <MenFilters />

          <div>
            <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-zinc-600">
                Showing <span className="font-semibold text-black">{collections.length}</span> products
              </p>

              <SortDropdown defaultValue={sort} />
            </div>

            <ProductGrid products={collections} />
          </div>
        </div>
      </section>
    </main>
  )
}