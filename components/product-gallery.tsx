'use client'

import { useState } from 'react'
import { Expand, X, ZoomIn } from 'lucide-react'

export default function ProductGallery({ images, name = 'Product' }: { images: string[]; name?: string }) {
  const safeImages = images.length ? images : ['/placeholder.jpg']
  const [selected, setSelected] = useState(safeImages[0])
  const [zoomOpen, setZoomOpen] = useState(false)

  return (
    <>
      <div className="grid min-w-0 gap-4 md:grid-cols-[88px_minmax(0,1fr)]">
        <div className="order-2 flex gap-3 overflow-x-auto pb-1 md:order-1 md:flex-col md:overflow-visible">
          {safeImages.map((img, index) => (
            <button key={`${img}-${index}`} onClick={() => setSelected(img)} className={`shrink-0 overflow-hidden rounded-xl border-2 bg-zinc-50 transition ${selected === img ? 'border-black' : 'border-transparent hover:border-zinc-300'}`} aria-label={`View image ${index + 1}`}>
              <img src={img} alt={`${name} thumbnail ${index + 1}`} className="h-24 w-20 object-cover" />
            </button>
          ))}
        </div>

        <button type="button" onClick={() => setZoomOpen(true)} className="group relative order-1 aspect-[4/5] min-w-0 overflow-hidden rounded-[1.5rem] bg-zinc-100 text-left md:order-2 md:rounded-[2rem]" aria-label="Open product image zoom">
          <img src={selected} alt={name} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]" />
          <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-xs font-black uppercase tracking-wide shadow-lg backdrop-blur"><ZoomIn className="h-4 w-4" /> Zoom</span>
        </button>
      </div>

      {zoomOpen && (
        <div className="fixed inset-0 z-[150] grid place-items-center bg-black/90 p-3 sm:p-8" role="dialog" aria-modal="true" aria-label="Product image zoom">
          <button onClick={() => setZoomOpen(false)} className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white text-black" aria-label="Close zoom"><X className="h-5 w-5" /></button>
          <div className="relative flex h-full max-h-[92vh] w-full max-w-5xl items-center justify-center overflow-auto rounded-2xl bg-white/5">
            <img src={selected} alt={`${name} enlarged`} className="max-h-full max-w-full object-contain" />
            <span className="pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full bg-black/60 px-3 py-2 text-xs font-semibold text-white sm:flex"><Expand className="h-4 w-4" /> Full product view</span>
          </div>
        </div>
      )}
    </>
  )
}
