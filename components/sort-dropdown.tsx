'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'

export default function SortDropdown({ defaultValue }: { defaultValue: string }) {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()

  function handleChange(value: string) {
    const next = new URLSearchParams(params.toString())
    if (value === 'newest') next.delete('sort')
    else next.set('sort', value)
    const query = next.toString()
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }

  return (
    <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-start">
      <label className="whitespace-nowrap text-sm text-zinc-600">Sort by</label>
      <select
        value={defaultValue}
        onChange={(e) => handleChange(e.target.value)}
        className="min-w-0 flex-1 rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-black sm:flex-none"
      >
        <option value="newest">Newest</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
      </select>
    </div>
  )
}
