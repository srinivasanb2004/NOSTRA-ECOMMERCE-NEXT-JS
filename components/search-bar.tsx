'use client'

import { Search, Clock, X, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

type Result = { id: number; name: string; image: string; price: number }

export default function SearchBar() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Result[]>([])
  const [open, setOpen] = useState(false)
  const [recent, setRecent] = useState<string[]>([])
  const [activeIndex, setActiveIndex] = useState(-1)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const saved = localStorage.getItem('nostra-recent-searches')
    if (saved) setRecent(JSON.parse(saved))
  }, [])

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      setActiveIndex(-1)
      return
    }
    const timeout = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
        setResults(await res.json())
        setOpen(true)
      } catch (error) {
        console.error('Search failed', error)
      }
    }, 250)
    return () => clearTimeout(timeout)
  }, [query])

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const saveRecent = (value: string) => {
    const updated = [value, ...recent.filter((r) => r !== value)].slice(0, 5)
    setRecent(updated)
    localStorage.setItem('nostra-recent-searches', JSON.stringify(updated))
  }

  const handleSubmit = (value: string) => {
    if (!value.trim()) return
    saveRecent(value)
    setOpen(false)
    window.location.href = `/search?q=${encodeURIComponent(value)}`
  }

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md min-w-0">
      <div className="group flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1.5 shadow-sm transition duration-300 hover:border-zinc-400 hover:shadow-md focus-within:border-black focus-within:ring-4 focus-within:ring-black/5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 transition group-focus-within:bg-black group-focus-within:text-white">
          <Search className="h-4 w-4" />
        </span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIndex((i) => Math.min(i + 1, results.length - 1)) }
            if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIndex((i) => Math.max(i - 1, -1)) }
            if (e.key === 'Enter') { e.preventDefault(); handleSubmit(activeIndex >= 0 && results[activeIndex] ? results[activeIndex].name : query) }
            if (e.key === 'Escape') setOpen(false)
          }}
          placeholder="Search tees, sneakers, collections..."
          className="ml-2 min-w-0 flex-1 border-0 bg-transparent px-1 text-sm font-medium outline-none shadow-none ring-0 placeholder:text-zinc-400 focus:border-0 focus:shadow-none"
        />
        {query ? (
          <button onClick={() => { setQuery(''); setResults([]); setOpen(false) }} aria-label="Clear search" className="rounded-full p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-black">
            <X className="h-4 w-4" />
          </button>
        ) : (
          <span className="hidden items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-zinc-500 sm:flex">
            <Sparkles className="h-3 w-3" /> Discover
          </span>
        )}
      </div>

      {open && (
        <div className="absolute left-0 right-0 top-full z-[90] mt-2 overflow-hidden rounded-2xl sm:mt-3 border border-zinc-200 bg-white shadow-2xl">
          {query.trim() ? results.length > 0 ? (
            <div className="max-h-[min(60vh,24rem)] overflow-y-auto p-2">
              {results.map((item, index) => (
                <Link key={item.id} href={`/products/${item.id}`} onClick={() => { saveRecent(item.name); setOpen(false) }} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition ${activeIndex === index ? 'bg-zinc-100' : 'hover:bg-zinc-50'}`}>
                  <img src={item.image} alt={item.name} className="h-14 w-12 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-zinc-900">{item.name}</p>
                    <p className="mt-0.5 text-sm font-black">₹{item.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : <p className="p-5 text-sm text-zinc-500">No products found for “{query}”.</p> : recent.length > 0 ? (
            <div className="p-3">
              <div className="mb-2 flex items-center justify-between px-2">
                <p className="text-xs font-black uppercase tracking-wider text-zinc-500">Recent searches</p>
                <button onClick={() => { setRecent([]); localStorage.removeItem('nostra-recent-searches') }} className="text-xs font-semibold text-zinc-400 hover:text-black">Clear</button>
              </div>
              {recent.map((item) => (
                <button key={item} onClick={() => handleSubmit(item)} className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm hover:bg-zinc-50">
                  <Clock className="h-4 w-4 text-zinc-400" />{item}
                </button>
              ))}
            </div>
          ) : <p className="p-5 text-sm text-zinc-500">Try “oversized tee”, “hoodie” or “sneakers”.</p>}
        </div>
      )}
    </div>
  )
}
