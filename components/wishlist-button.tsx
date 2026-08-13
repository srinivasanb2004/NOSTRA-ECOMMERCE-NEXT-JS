'use client'

import { Heart } from 'lucide-react'
import { useWishlistStore } from '@/lib/store'
import { useEffect, useState } from 'react'

type Props = {
  id: number
  name: string
  price: number
  image?: string
}

export default function WishlistButton({
  id,
  name,
  price,
  image,
}: Props) {
  const toggleItem = useWishlistStore((state) => state.toggleItem)
  const isInWishlist = useWishlistStore((state) =>
    state.isInWishlist(id)
  )

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <div className="h-10 w-10 rounded-full bg-white/80" />
    )
  }

  return (
    <button
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()

        toggleItem({
          id,
          name,
          price,
          image,
        })
      }}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow transition hover:scale-105 hover:bg-white"
      aria-label="Toggle wishlist"
    >
      <Heart
        className={`h-5 w-5 transition ${
          isInWishlist
            ? 'fill-red-500 text-red-500'
            : 'text-zinc-700'
        }`}
      />
    </button>
  )
}