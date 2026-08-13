'use client'

import { useEffect, useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

const colors = ['Black', 'White', 'Blue', 'Brown', 'Beige', 'Grey']
const apparelSizes = ['S', 'M', 'L', 'XL']
const sneakerSizes = ['6', '7', '8', '9', '10', '11']

export default function MenFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const isSneakers = pathname === '/sneakers'

  const search = params.get('search') || ''
  const color = params.get('color') || ''
  const size = params.get('size') || ''
  const maxPrice = params.get('maxPrice') || '8000'
  const inStock = params.get('stock') === '1'

  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchValue, setSearchValue] = useState(search)
  const [priceValue, setPriceValue] = useState(maxPrice)

  useEffect(() => setSearchValue(search), [search])
  useEffect(() => setPriceValue(maxPrice), [maxPrice])

  useEffect(() => {
    if (!mobileOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [mobileOpen])

  function navigate(next: URLSearchParams) {
    const query = next.toString()
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }

  function updateParam(key: string, value: string) {
    const next = new URLSearchParams(params.toString())
    if (!value) next.delete(key)
    else next.set(key, value)
    navigate(next)
  }

  function applySearchAndPrice() {
    const next = new URLSearchParams(params.toString())
    const trimmedSearch = searchValue.trim()

    if (trimmedSearch) next.set('search', trimmedSearch)
    else next.delete('search')

    if (priceValue && priceValue !== '8000') next.set('maxPrice', priceValue)
    else next.delete('maxPrice')

    navigate(next)
    setMobileOpen(false)
  }

  function clearFilters() {
    setSearchValue('')
    setPriceValue('8000')
    setMobileOpen(false)
    router.push(pathname, { scroll: false })
  }

  const sizes = isSneakers ? sneakerSizes : apparelSizes
  const activeCount = [search, color, size, maxPrice !== '8000' ? maxPrice : '', inStock ? 'stock' : ''].filter(Boolean).length

  const filterContent = (
    <>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#ed1c24]">Refine your edit</p>
          <h3 className="mt-1 text-xl font-black">Filters</h3>
        </div>
        <button
          type="button"
          onClick={clearFilters}
          className="text-xs font-bold uppercase tracking-wide text-zinc-500 transition hover:text-black"
        >
          Clear all
        </button>
      </div>

      <div className="mt-6">
        <label className="text-sm font-semibold">Search</label>
        <div className="mt-2 flex overflow-hidden rounded-xl border border-zinc-300 bg-white focus-within:border-black focus-within:ring-2 focus-within:ring-black/5">
          <input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') applySearchAndPrice()
            }}
            placeholder={isSneakers ? 'Search sneakers' : 'Search products'}
            className="min-w-0 flex-1 border-0 px-3 py-3 text-sm shadow-none outline-none focus:shadow-none"
          />
        </div>
      </div>

      <div className="mt-7">
        <div className="flex items-center justify-between gap-3">
          <label className="text-sm font-semibold">Price</label>
          <span className="whitespace-nowrap text-xs font-semibold text-zinc-600">Up to ₹{priceValue}</span>
        </div>
        <input
          type="range"
          min="1000"
          max="8000"
          step="100"
          value={priceValue}
          onChange={(e) => setPriceValue(e.target.value)}
          className="mt-4 w-full accent-black"
        />
        <div className="mt-1 flex justify-between text-[11px] text-zinc-400"><span>₹1,000</span><span>₹8,000</span></div>
      </div>

      <div className="mt-7 border-t border-zinc-100 pt-6">
        <h4 className="text-sm font-semibold">Color</h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {colors.map((c) => (
            <button
              type="button"
              key={c}
              onClick={() => updateParam('color', color === c ? '' : c)}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                color === c ? 'border-black bg-black text-white' : 'border-zinc-300 bg-white hover:border-black'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 border-t border-zinc-100 pt-6">
        <h4 className="text-sm font-semibold">{isSneakers ? 'Shoe size' : 'Size'}</h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {sizes.map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => updateParam('size', size === s ? '' : s)}
              className={`h-11 min-w-11 rounded-xl border px-3 text-sm font-bold transition ${
                size === s ? 'border-black bg-black text-white' : 'border-zinc-300 bg-white hover:border-black'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 border-t border-zinc-100 pt-6">
        <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl bg-zinc-50 px-4 py-3 text-sm font-medium">
          <span>In stock only</span>
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => updateParam('stock', e.target.checked ? '1' : '')}
            className="h-4 w-4 accent-black"
          />
        </label>
      </div>

      <button
        type="button"
        onClick={applySearchAndPrice}
        className="mt-7 w-full rounded-full bg-black px-5 py-3 text-xs font-black uppercase tracking-[0.16em] text-white transition hover:bg-[#ed1c24]"
      >
        Apply filters
      </button>
    </>
  )

  return (
    <>
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="flex w-full items-center justify-between rounded-2xl border border-zinc-200 bg-white px-4 py-3.5 shadow-sm"
        >
          <span className="flex items-center gap-2 text-sm font-black uppercase tracking-wide">
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </span>
          {activeCount > 0 && (
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-[#ed1c24] px-1.5 text-xs font-bold text-white">{activeCount}</span>
          )}
        </button>
      </div>

      <aside className="hidden h-fit rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm lg:sticky lg:top-24 lg:block">
        {filterContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden" role="dialog" aria-modal="true" aria-label="Product filters">
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
          />
          <div className="absolute inset-y-0 left-0 flex w-[min(92vw,380px)] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
              <span className="flex items-center gap-2 text-sm font-black uppercase tracking-wide"><SlidersHorizontal className="h-4 w-4" /> Filter products</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-full bg-zinc-100 transition hover:bg-zinc-200"
                aria-label="Close filters"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 pb-10">
              {filterContent}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
