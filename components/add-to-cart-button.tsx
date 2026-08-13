'use client'

import { ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/lib/store'

type Props = {
  id: number
  name: string
  price: number
  image?: string
}

export default function AddToCartButton({
  id,
  name,
  price,
  image,
}: Props) {
  const addItem = useCartStore((state) => state.addItem)

  return (
    <button
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        addItem({ id, name, price, image })
      }}
      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#ed1c24] px-4 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-[#c8151c] active:scale-[0.98]"
    >
      <ShoppingBag className="h-4 w-4" />
      Add to Cart
    </button>
  )
}