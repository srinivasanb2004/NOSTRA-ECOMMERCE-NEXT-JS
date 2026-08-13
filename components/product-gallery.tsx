'use client'

import { useState } from 'react'

export default function ProductGallery({
  images,
}: {
  images: string[]
}) {
  const [selected, setSelected] = useState(images[0])

  return (
    <div className="grid gap-4 md:grid-cols-[96px_1fr]">
      <div className="order-2 flex gap-3 overflow-x-auto md:order-1 md:flex-col md:overflow-visible">
        {images.map((img) => (
          <button
            key={img}
            onClick={() => setSelected(img)}
            className={`overflow-hidden rounded-xl border-2 transition ${
              selected === img
                ? 'border-black'
                : 'border-transparent hover:border-zinc-300'
            }`}
          >
            <img
              src={img}
              alt="Thumbnail"
              className="h-24 w-24 object-cover"
            />
          </button>
        ))}
      </div>

      <div className="group order-1 overflow-hidden rounded-[2rem] bg-white md:order-2">
        <img
          src={selected}
          alt="Product"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
      </div>
    </div>
  )
}