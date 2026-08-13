'use client'

type Props = {
  search: string
  setSearch: (v: string) => void
  category: string
  setCategory: (v: string) => void
  maxPrice: number
  setMaxPrice: (v: number) => void
}

export default function FilterSidebar({
  search,
  setSearch,
  category,
  setCategory,
  maxPrice,
  setMaxPrice,
}: Props) {
  return (
    <aside className="rounded-2xl border border-zinc-200 bg-white p-5 lg:sticky lg:top-24">
      <h3 className="text-lg font-semibold">Filters</h3>

      <div className="mt-5">
        <label className="text-sm font-medium">Search</label>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products"
          className="mt-2 w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="mt-6">
        <label className="text-sm font-medium">Category</label>
        <div className="mt-3 space-y-2 text-sm">
          {['All', 'Men', 'Collections', 'Sneakers'].map((item) => (
            <label key={item} className="flex items-center gap-2">
              <input
                type="radio"
                checked={category === item}
                onChange={() => setCategory(item)}
              />
              {item}
            </label>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <label className="text-sm font-medium">
          Max Price: ₹{maxPrice}
        </label>

        <input
          type="range"
          min="1000"
          max="8000"
          step="100"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 w-full"
        />
      </div>

      <div className="mt-6">
        <p className="text-sm font-medium">Sizes</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {['S', 'M', 'L', 'XL'].map((size) => (
            <button
              key={size}
              className="rounded-lg border border-zinc-300 px-3 py-1 text-sm hover:border-black"
            >
              {size}
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}