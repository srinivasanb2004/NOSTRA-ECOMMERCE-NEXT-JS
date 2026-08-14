'use client'
import { Check, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { useCartStore } from '@/lib/store'

type Props = { id: number; name: string; price: number; image?: string; stock?: number }
export default function AddToCartButton({ id, name, price, image, stock }: Props) {
  const addItem = useCartStore((state) => state.addItem)
  const [added, setAdded] = useState(false)
  const soldOut = stock === 0
  return <button disabled={soldOut} onClick={(e) => { e.preventDefault(); e.stopPropagation(); addItem({ id, name, price, image }); setAdded(true); setTimeout(() => setAdded(false), 1800) }} className={`flex w-full items-center justify-center gap-2 rounded-full px-3 py-3 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] sm:px-4 sm:text-sm ${soldOut ? 'cursor-not-allowed bg-zinc-300' : added ? 'bg-green-600' : 'bg-[#ed1c24] hover:bg-[#c8151c]'}`}>{soldOut ? 'Sold out' : added ? <><Check className="h-4 w-4" /> Added to cart</> : <><ShoppingBag className="h-4 w-4" /> Add to Cart</>}</button>
}
