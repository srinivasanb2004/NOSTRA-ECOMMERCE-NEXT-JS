'use client'

import { useRouter, useSearchParams } from 'next/navigation'

export default function SortDropdown({
  defaultValue,
}: {
  defaultValue: string
}) {
  const router = useRouter()
  const params = useSearchParams()

  function handleChange(value: string) {
    const next = new URLSearchParams(params.toString())
    next.set('sort', value)
    router.push(`/men?${next.toString()}`)
  }

  return (
    <div className="flex items-center gap-2">
      <label className="text-sm text-zinc-600">Sort by</label>

      <select
        defaultValue={defaultValue}
        onChange={(e) => handleChange(e.target.value)}
        className="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-black"
      >
        <option value="newest">Newest</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
      </select>
    </div>
  )
}