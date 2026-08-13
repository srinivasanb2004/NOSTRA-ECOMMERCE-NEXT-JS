import { notFound } from 'next/navigation'
import { Heart, ShieldCheck, Star, Truck } from 'lucide-react'
import ProductGallery from '@/components/product-gallery'
import SizeSelector from '@/components/size-selector'
import ColorSelector from '@/components/color-selector'
import RelatedProducts from '@/components/related-products'
import AddToCartButton from '@/components/add-to-cart-button'
import { prisma } from '@/lib/prisma'
import WishlistButton from '@/components/wishlist-button'

type Props = {
  params: Promise<{ id: string }>
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params

  const product = await prisma.product.findUnique({
    where: { id: Number(id) }
  })

  if (!product) notFound()

  const related = await prisma.product.findMany({
    where: {
      category: product.category,
      id: { not: product.id },
    },
    take: 4,
  })

  const images =
    product.gallery?.length > 0
      ? product.gallery
      : [product.image]

  return (
    <main className="bg-white pb-24 lg:pb-0">
      <div className="container-app py-5 sm:py-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Gallery */}
          <ProductGallery images={images} />

          {/* Product Info */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
              {product.brand}
            </p>

            <h1 className="mt-2 text-3xl font-black leading-tight md:text-4xl">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mt-4 flex items-center gap-2">
              <div className="flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-sm font-medium text-green-700">
                <Star className="h-4 w-4 fill-green-600 text-green-600" />
                {product.rating.toFixed(1)}
              </div>

              <span className="text-sm text-zinc-500">
                ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mt-6 flex flex-wrap items-end gap-x-3 gap-y-2">
              <p className="text-3xl font-black">
                ₹{product.price}
              </p>

              <p className="text-lg text-zinc-400 line-through">
                ₹{product.mrp}
              </p>

              <span className="rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-700">
                {product.discount}% OFF
              </span>
            </div>

            <p className="mt-6 leading-relaxed text-zinc-600">
              {product.description}
            </p>

            {/* Color & Size */}
            <ColorSelector colors={product.colors} />
            <SizeSelector sizes={product.sizes} />

            {/* Stock */}
            <div className="mt-6">
              {product.stock > 0 ? (
                <p className="font-medium text-green-700">
                  In stock ({product.stock} left)
                </p>
              ) : (
                <p className="font-medium text-red-600">
                  Out of stock
                </p>
              )}
            </div>

            {/* Delivery */}
            <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5">
              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 h-5 w-5 text-zinc-700" />
                <div>
                  <p className="font-semibold">Delivery by Tomorrow</p>
                  <p className="text-sm text-zinc-600">
                    Free delivery on orders above ₹999
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 text-zinc-700" />
                <div>
                  <p className="font-semibold">Easy 7-day returns</p>
                  <p className="text-sm text-zinc-600">
                    Hassle-free returns and exchanges
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 hidden gap-3 lg:flex">
              <div className="flex-1">
                <AddToCartButton
                  id={product.id}
                  name={product.name}
                  price={product.price}
                />
              </div>

              <WishlistButton
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image || undefined}
              />
            </div>

            {/* Highlights */}
            <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-5">
              <h3 className="font-semibold">Product Highlights</h3>

              <ul className="mt-3 space-y-2 text-sm text-zinc-600">
                <li>• Premium quality fabric</li>
                <li>• Soft and breathable feel</li>
                <li>• Regular fit silhouette</li>
                <li>• Durable stitching and finish</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <section className="mt-12 rounded-[1.5rem] border border-zinc-200 bg-white p-5 sm:mt-16 sm:rounded-[2rem] sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold">Ratings & Reviews</h2>
              <p className="mt-1 text-zinc-600">
                What our customers are saying
              </p>
            </div>

            <div className="text-center md:text-right">
              <p className="text-4xl font-black">
                {product.rating.toFixed(1)}
              </p>
              <p className="text-sm text-zinc-500">
                Based on {product.reviewCount} reviews
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              {
                name: 'Aarav',
                text: 'Excellent fabric quality and the fit is exactly as expected.',
              },
              {
                name: 'Kavin',
                text: 'Looks premium and feels comfortable for all-day wear.',
              },
            ].map((review) => (
              <div
                key={review.name}
                className="rounded-2xl border border-zinc-200 p-5"
              >
                <div className="flex items-center gap-2">
                  <div className="flex text-yellow-400">
                    {'★★★★★'}
                  </div>
                </div>

                <p className="mt-3 text-zinc-700">{review.text}</p>

                <p className="mt-4 text-sm font-semibold text-zinc-900">
                  {review.name}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        <RelatedProducts products={related} />
      </div>

      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-[80] border-t border-zinc-200 bg-white/95 px-3 py-3 backdrop-blur lg:hidden">
        <div className="container-app flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm text-zinc-500">Price</p>
            <p className="truncate text-lg font-black">
              ₹{product.price}
            </p>
          </div>

          <div className="flex-1">
            <AddToCartButton
              id={product.id}
              name={product.name}
              price={product.price}
            />
          </div>
        </div>
      </div>
    </main>
  )
}