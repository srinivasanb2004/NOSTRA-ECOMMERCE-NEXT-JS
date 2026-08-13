'use client'
import Link from 'next/link'
import { Star } from 'lucide-react'
import AddToCartButton from '@/components/add-to-cart-button'
import WishlistButton from '@/components/wishlist-button'

export default function ProductGrid({
    products,
}: {
    products: any[]
}) {
    return (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
                <div
                    key={product.id}
                    className="product-card group"
                >
                    {/* Clickable area */}
                    <Link href={`/products/${product.id}`} className="block">
                        <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100">
                            <img
                                src={product.image || '/placeholder.jpg'}
                                alt={product.name}
                                className="product-image h-full w-full object-cover"
                            />

                            <div className="absolute right-3 top-3 z-10">
                                <WishlistButton
                                    id={product.id}
                                    name={product.name}
                                    price={product.price}
                                    image={product.image || undefined}
                                />
                            </div>

                            {product.featured && (
                                <span className="badge-new absolute left-3 top-3 rounded px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide">
                                    Bestseller
                                </span>
                            )}

                            {!product.featured && (product.discount || 30) > 0 && (
                                <span className="badge-sale absolute left-3 top-3 rounded px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide">
                                    -{product.discount || 30}%
                                </span>
                            )}
                        </div>

                        <div className="p-4">
                            <p className="text-[11px] font-extrabold uppercase tracking-wide text-zinc-400">
                                NOSTRA
                            </p>

                            <h3 className="mt-1 line-clamp-2 min-h-[48px] text-sm font-semibold text-zinc-900">
                                {product.name}
                            </h3>

                            <div className="mt-2 flex items-center gap-1 text-xs text-zinc-600">
                                <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                                {product.rating ? product.rating.toFixed(1) : '4.5'} (
                                {product.reviewCount || 128})
                            </div>

                            <div className="mt-3 flex items-center gap-2">
                                <p className="text-base font-black text-zinc-900">
                                    ₹{product.price}
                                </p>

                                {product.mrp && (
                                    <p className="text-sm text-zinc-400 line-through">
                                        ₹{product.mrp}
                                    </p>
                                )}

                                <span className="text-xs font-bold text-[#ed1c24]">
                                    {product.discount || 30}% OFF
                                </span>
                            </div>
                        </div>
                    </Link>

                    {/* Non-clickable actions */}
                    <div className="border-t border-zinc-100 p-4">
                        <AddToCartButton
                            id={product.id}
                            name={product.name}
                            price={product.price}
                            image={product.image || undefined}
                        />
                    </div>
                </div>
            ))}
        </div>
    )
}