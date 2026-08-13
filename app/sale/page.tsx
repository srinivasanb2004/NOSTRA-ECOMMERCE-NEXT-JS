import ProductGrid from '@/components/product-grid'
import { getSaleProducts } from '@/lib/product-service'

export default async function SalePage() {
  const products = await getSaleProducts()

  return (
    <main className="bg-white pb-16">
      <section className="overflow-hidden bg-[#ed1c24] text-white">
        <div className="container-app py-12 text-center sm:py-16">
          <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-xs font-black uppercase tracking-[0.22em]">Limited-time prices</span>
          <h1 className="mt-4 text-5xl font-black uppercase italic sm:text-6xl">NOSTRA Sale</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/80 sm:text-base">Shop products with 20% or more off while the drop lasts.</p>
        </div>
      </section>
      <section className="container-app py-10 sm:py-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div><p className="text-xs font-black uppercase tracking-[0.2em] text-[#ed1c24]">Price drop</p><h2 className="mt-1 text-3xl font-black uppercase italic">Best deals</h2></div>
          <p className="text-sm text-zinc-500">{products.length} products</p>
        </div>
        {products.length > 0 ? <ProductGrid products={products} /> : <p className="rounded-2xl bg-zinc-50 p-10 text-center text-zinc-500">No sale products yet. Run the updated seed to refresh the catalog.</p>}
      </section>
    </main>
  )
}
