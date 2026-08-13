'use client'

import { useRouter, useSearchParams } from 'next/navigation'

const colors = ['Black', 'White', 'Blue', 'Brown', 'Beige', 'Grey']
const sizes = ['S', 'M', 'L', 'XL']

export default function MenFilters() {
  const router = useRouter()
  const params = useSearchParams()

  const search = params.get('search') || ''
  const color = params.get('color') || ''
  const size = params.get('size') || ''
  const maxPrice = params.get('maxPrice') || '8000'

  function updateParam(key: string, value: string) {
    const next = new URLSearchParams(params.toString())

    if (!value) next.delete(key)
    else next.set(key, value)

    router.push(`/men?${next.toString()}`)
  }

  return (
    <aside className="sticky top-24 h-fit rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold">Filters</h3>

        <button
          onClick={() => router.push('/men')}
          className="text-sm text-zinc-500 hover:text-black"
        >
          Clear
        </button>
      </div>

      {/* Search */}
      <div className="mt-6">
        <label className="text-sm font-semibold">Search</label>

        <input
          defaultValue={search}
          placeholder="Search products"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              updateParam('search', (e.target as HTMLInputElement).value)
            }
          }}
          className="mt-2 w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-black"
        />
      </div>

      {/* Price */}
      <div className="mt-8">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold">Price</label>
          <span className="text-sm text-zinc-600">Up to ₹{maxPrice}</span>
        </div>

        <input
          type="range"
          min="1000"
          max="8000"
          step="100"
          defaultValue={maxPrice}
          onMouseUp={(e) =>
            updateParam(
              'maxPrice',
              (e.target as HTMLInputElement).value
            )
          }
          className="mt-3 w-full"
        />
      </div>

      {/* Colors */}
      <div className="mt-8">
        <h4 className="text-sm font-semibold">Color</h4>

        <div className="mt-3 flex flex-wrap gap-2">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() =>
                updateParam('color', color === c ? '' : c)
              }
              className={`rounded-full border px-3 py-1 text-sm transition ${
                color === c
                  ? 'border-black bg-black text-white'
                  : 'border-zinc-300 hover:border-black'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div className="mt-8">
        <h4 className="text-sm font-semibold">Size</h4>

        <div className="mt-3 flex flex-wrap gap-2">
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() =>
                updateParam('size', size === s ? '' : s)
              }
              className={`h-10 w-10 rounded-lg border text-sm font-medium transition ${
                size === s
                  ? 'border-black bg-black text-white'
                  : 'border-zinc-300 hover:border-black'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Stock */}
      <div className="mt-8 border-t pt-6">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="rounded" />
          In stock only
        </label>
      </div>
    </aside>
  )
}