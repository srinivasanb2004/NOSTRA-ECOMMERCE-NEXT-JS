'use client'

import { useState } from 'react'

export default function SizeSelector({
  sizes,
}: {
  sizes: string[]
}) {
  const [selected, setSelected] = useState(sizes[0] || '')

  return (
    <div className="mt-6">
      <div className="mb-3 flex items-center justify-between">
        <p className="font-semibold">Select Size</p>
        <button className="text-sm text-zinc-500 hover:text-black">
          Size guide
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => setSelected(size)}
            className={`h-12 min-w-12 rounded-xl border px-4 text-sm font-medium transition ${
              selected === size
                ? 'border-black bg-black text-white'
                : 'border-zinc-300 hover:border-black'
            }`}
          >
            {size}
          </button>
        ))}
      </div>

      {selected && (
        <p className="mt-3 text-sm text-zinc-600">
          Selected size: <span className="font-medium text-black">{selected}</span>
        </p>
      )}
    </div>
  )
}