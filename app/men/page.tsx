import ProductGrid from '@/components/product-grid'
import MenFilters from '@/components/men-filters'
import { getProductsByCategory } from '@/lib/product-service'
import SortDropdown from '@/components/sort-dropdown'

type Props = {
    searchParams: Promise<{
        search?: string
        color?: string
        size?: string
        maxPrice?: string
        sort?: string
    }>
}

export default async function MenPage({ searchParams }: Props) {
    const params = await searchParams

    const search = params.search || ''
    const color = params.color || ''
    const size = params.size || ''
    const maxPrice = Number(params.maxPrice || 8000)
    const sort = params.sort || 'newest'

    let men = await getProductsByCategory('Men')

    if (search) {
        men = men.filter((p) =>
            p.name.toLowerCase().includes(search.toLowerCase())
        )
    }

    if (color) {
       men = men.filter((p: any) => p.colors.includes(color))
    }

    if (size) {
        men = men.filter((p: any) => p.sizes.includes(size))
    }

    men = men.filter((p) => p.price <= maxPrice)

    if (sort === 'price_asc') {
        men = men.sort((a, b) => a.price - b.price)
    } else if (sort === 'price_desc') {
        men = men.sort((a, b) => b.price - a.price)
    }

    return (
        <main className="bg-[#f7f3ee] pb-16">
            {/* Hero */}
            <section className="border-b border-black/5 bg-white">
                <div className="container-app py-10">
                    <p className="text-sm text-zinc-500">Home / Men</p>

                    <h1 className="mt-2 text-4xl font-black tracking-tight">
                        Men
                    </h1>

                    <p className="mt-2 max-w-2xl text-zinc-600">
                        Explore premium t-shirts, shirts, hoodies, jackets, and everyday essentials curated for modern men.
                    </p>
                </div>
            </section>

            <section className="container-app py-8">
                <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
                    <MenFilters />

                    <div>
                        {/* Toolbar */}
                        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm text-zinc-600">
                                Showing <span className="font-semibold text-black">{men.length}</span> products
                            </p>

                            <SortDropdown defaultValue={sort} />
                        </div>

                        {/* Product Grid */}
                        <ProductGrid products={men} />

                        {/* Pagination */}
                        <div className="mt-10 flex items-center justify-center gap-2">
                            {[1, 2, 3, 4].map((page) => (
                                <button
                                    key={page}
                                    className={`h-10 w-10 rounded-full text-sm font-medium ${page === 1
                                            ? 'bg-black text-white'
                                            : 'border border-zinc-300 bg-white hover:border-black'
                                        }`}
                                >
                                    {page}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}