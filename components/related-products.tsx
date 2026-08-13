import Link from 'next/link'

export default function RelatedProducts({
  products,
}: {
  products: any[]
}) {
  if (products.length === 0) return null

  return (
    <section className="mt-16">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">You may also like</h2>
        <Link href="/men" className="text-sm font-medium text-zinc-600 hover:text-black">
          View all
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="aspect-[4/5] overflow-hidden bg-zinc-100">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="p-3">
              <p className="line-clamp-2 text-sm font-medium">
                {product.name}
              </p>

              <p className="mt-1 text-sm font-bold">
                ₹{product.price}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}