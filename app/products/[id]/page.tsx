import { notFound } from 'next/navigation'
import { ShieldCheck, Star, Truck, RotateCcw, Sparkles } from 'lucide-react'
import ProductGallery from '@/components/product-gallery'
import RelatedProducts from '@/components/related-products'
import ProductPurchasePanel from '@/components/product-purchase-panel'
import ReviewForm from '@/components/review-form'
import RecentlyViewed from '@/components/recently-viewed'
import { prisma } from '@/lib/prisma'

type Props = { params: Promise<{ id: string }> }

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const product = await prisma.product.findUnique({ where: { id: Number(id) }, include: { reviews: { include: { user: { select: { name: true } } }, orderBy: { createdAt: 'desc' }, take: 8 } } })
  if (!product) notFound()

  const related = await prisma.product.findMany({ where: { id: { not: product.id }, OR: [{ subcategory: product.subcategory }, { category: product.category }] }, orderBy: [{ featured: 'desc' }, { rating: 'desc' }], take: 4 })
  const images = product.gallery?.length ? product.gallery : [product.image]
  const material = product.category === 'Sneakers' ? 'Breathable textile / synthetic upper, cushioned insole and durable rubber outsole.' : product.subcategory === 'Jackets' ? 'Structured cotton-blend outer with durable trims and soft inner finish.' : 'Soft premium cotton-blend fabric selected for comfort, shape retention and everyday wear.'

  return (
    <main className="bg-white pb-28 lg:pb-0">
      <div className="container-app py-5 sm:py-8">
        <div className="grid min-w-0 gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <ProductGallery images={images} name={product.name} />
          <div className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500">{product.brand} / {product.subcategory}</p>
            <h1 className="mt-2 text-3xl font-black leading-tight md:text-4xl">{product.name}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-2"><div className="flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-sm font-bold text-green-700"><Star className="h-4 w-4 fill-green-600 text-green-600" />{product.rating.toFixed(1)}</div><span className="text-sm text-zinc-500">({product.reviewCount} reviews)</span>{product.featured && <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-black uppercase tracking-wide text-white">Bestseller</span>}</div>
            <div className="mt-6 flex flex-wrap items-end gap-x-3 gap-y-2"><p className="text-3xl font-black">₹{product.price}</p><p className="text-lg text-zinc-400 line-through">₹{product.mrp}</p><span className="rounded-full bg-red-50 px-3 py-1 text-sm font-bold text-[#ed1c24]">{product.discount}% OFF</span></div>
            <p className="mt-2 text-xs text-zinc-500">Inclusive of all taxes</p>
            <p className="mt-6 leading-relaxed text-zinc-600">{product.description}</p>

            <ProductPurchasePanel product={{ id: product.id, name: product.name, price: product.price, image: product.image, colors: product.colors, sizes: product.sizes, stock: product.stock, subcategory: product.subcategory }} />

            <div className="mt-6 grid gap-3 sm:grid-cols-3"><div className="rounded-2xl bg-zinc-50 p-4"><Truck className="h-5 w-5" /><p className="mt-2 text-sm font-black">Fast delivery</p><p className="mt-1 text-xs text-zinc-500">Free above ₹1,999</p></div><div className="rounded-2xl bg-zinc-50 p-4"><RotateCcw className="h-5 w-5" /><p className="mt-2 text-sm font-black">30-day returns</p><p className="mt-1 text-xs text-zinc-500">Easy exchange window</p></div><div className="rounded-2xl bg-zinc-50 p-4"><ShieldCheck className="h-5 w-5" /><p className="mt-2 text-sm font-black">Secure checkout</p><p className="mt-1 text-xs text-zinc-500">UPI, cards & COD</p></div></div>

            <div className="mt-8 divide-y rounded-2xl border border-zinc-200 px-5"><details open className="group py-5"><summary className="cursor-pointer list-none font-black">Product details</summary><ul className="mt-3 space-y-2 text-sm text-zinc-600"><li>• Category: {product.subcategory}</li><li>• Fit: Modern everyday silhouette</li><li>• Finish: Premium NOSTRA construction</li><li>• Designed for repeat wear</li></ul></details><details className="group py-5"><summary className="cursor-pointer list-none font-black">Material & care</summary><p className="mt-3 text-sm leading-6 text-zinc-600">{material}</p><p className="mt-2 text-sm text-zinc-600">Care: gentle wash, wash similar colours together, dry in shade and avoid harsh bleach.</p></details></div>
          </div>
        </div>

        <section className="mt-12 rounded-[1.5rem] border border-zinc-200 bg-white p-5 sm:mt-16 sm:rounded-[2rem] sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><div><div className="flex items-center gap-2 text-[#ed1c24]"><Sparkles className="h-4 w-4" /><p className="text-xs font-black uppercase tracking-[0.2em]">Verified style feedback</p></div><h2 className="mt-2 text-2xl font-black">Ratings & Reviews</h2><p className="mt-1 text-zinc-600">What NOSTRA customers are saying</p></div><div className="md:text-right"><p className="text-4xl font-black">{product.rating.toFixed(1)}</p><p className="text-sm text-zinc-500">Based on {product.reviewCount} reviews</p></div></div>
          <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_0.8fr]"><div className="space-y-4">{product.reviews.length ? product.reviews.map((review) => <article key={review.id} className="rounded-2xl border border-zinc-200 p-5"><div className="flex text-yellow-400">{'★★★★★'.split('').map((star, index) => <span key={index} className={index < review.rating ? '' : 'text-zinc-200'}>{star}</span>)}</div>{review.title && <h3 className="mt-3 font-black">{review.title}</h3>}<p className="mt-2 text-zinc-700">{review.comment}</p><p className="mt-4 text-sm font-semibold text-zinc-900">{review.user.name || 'NOSTRA Customer'}</p></article>) : <div className="rounded-2xl bg-zinc-50 p-6 text-sm text-zinc-600">No customer reviews yet. Be the first to review this product.</div>}</div><ReviewForm productId={product.id} /></div>
        </section>

        <RelatedProducts products={related} />
        <RecentlyViewed currentId={product.id} />
      </div>
    </main>
  )
}
