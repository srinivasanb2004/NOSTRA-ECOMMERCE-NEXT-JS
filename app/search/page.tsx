import { prisma } from '@/lib/prisma'
import ProductGrid from '@/components/product-grid'

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q = '' } = await searchParams

  const products = q
    ? await prisma.product.findMany({
        where: {
          OR: [
            { name: { contains: q, mode: 'insensitive' } },
            { category: { contains: q, mode: 'insensitive' } },
            { subcategory: { contains: q, mode: 'insensitive' } },
          ],
        },
        orderBy: { createdAt: 'desc' },
      })
    : []

  return (
    <main className="bg-white">
      <section className="container-app py-7 sm:py-10">
        <p className="text-sm text-zinc-500">Search</p>

        <h1 className="mt-2 break-words text-3xl font-black sm:text-4xl">
          Results for "{q}"
        </h1>

        <p className="mt-2 text-zinc-600">
          {products.length} products found
        </p>
      </section>

      <section className="container-app pb-12">
        {products.length > 0 ? (
          <ProductGrid products={products} />
        ) : (
          <div className="rounded-[1.5rem] border border-zinc-200 bg-white p-6 text-center shadow-sm sm:rounded-[2rem] sm:p-12">
            <h2 className="text-2xl font-black text-zinc-900">
              No products found
            </h2>
            <p className="mt-2 text-zinc-600">
              Try searching for shirts, hoodies, polos, or sneakers.
            </p>
          </div>
        )}
      </section>
    </main>
  )
}