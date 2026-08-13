'use client'

import { Search, Clock, X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

type Result = {
  id: number
  name: string
  image: string
  price: number
}

export default function SearchBar() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Result[]>([])
  const [open, setOpen] = useState(false)
  const [recent, setRecent] = useState<string[]>([])
  const [activeIndex, setActiveIndex] = useState(-1)

  const inputRef = useRef<HTMLInputElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)

  // Load recent searches
  useEffect(() => {
    const saved = localStorage.getItem('nostra-recent-searches')
    if (saved) {
      setRecent(JSON.parse(saved))
    }
  }, [])

  // Search products
  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }

    const timeout = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`
        )

        const data = await res.json()
        setResults(data)
        setOpen(true)
      } catch (error) {
        console.error('Search failed', error)
      }
    }, 250)

    return () => {
      clearTimeout(timeout)
    }
  }, [query])

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener(
        'mousedown',
        handleClickOutside
      )
    }
  }, [])

  const saveRecent = (value: string) => {
    const updated = [
      value,
      ...recent.filter((r) => r !== value),
    ].slice(0, 5)

    setRecent(updated)

    localStorage.setItem(
      'nostra-recent-searches',
      JSON.stringify(updated)
    )
  }

  const handleSubmit = (value: string) => {
    if (!value.trim()) return

    saveRecent(value)
    setOpen(false)

    window.location.href = `/search?q=${encodeURIComponent(value)}`
  }

  return (
    <div
      ref={wrapperRef}
      className="relative hidden w-full max-w-sm md:block"
    >
      {/* Search input */}
      <div className="flex items-center rounded-md border-2 border-zinc-200 bg-zinc-50 px-4 py-2 transition focus-within:border-[#0d0d0d] focus-within:bg-white">
        <Search className="h-4 w-4 shrink-0 text-zinc-500" />

        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              setActiveIndex((i) =>
                Math.min(i + 1, results.length - 1)
              )
            }

            if (e.key === 'ArrowUp') {
              e.preventDefault()
              setActiveIndex((i) => Math.max(i - 1, -1))
            }

            if (e.key === 'Enter') {
              e.preventDefault()

              if (activeIndex >= 0 && results[activeIndex]) {
                handleSubmit(results[activeIndex].name)
              } else {
                handleSubmit(query)
              }
            }

            if (e.key === 'Escape') {
              setOpen(false)
            }
          }}
          placeholder="Search products"
          className="ml-2 w-full bg-transparent text-sm font-medium text-zinc-900 outline-none placeholder:font-normal placeholder:text-zinc-400"
        />

        {query && (
          <button
            onClick={() => {
              setQuery('')
              setResults([])
              setOpen(false)
            }}
            className="ml-2 shrink-0 text-zinc-400 hover:text-zinc-700"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-md border border-zinc-200 bg-white shadow-xl">
          {query.trim() ? (
            results.length > 0 ? (
              <div className="max-h-96 overflow-y-auto">
                {results.map((item, index) => (
                  <Link
                    key={item.id}
                    href={`/products/${item.id}`}
                    onClick={() => {
                      saveRecent(item.name)
                      setOpen(false)
                    }}
                    className={`flex items-center gap-3 px-4 py-3 transition ${
                      activeIndex === index
                        ? 'bg-zinc-100'
                        : 'hover:bg-zinc-50'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-14 w-12 rounded-lg object-cover"
                    />

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-zinc-900">
                        {item.name}
                      </p>
                      <p className="text-sm font-semibold text-zinc-700">
                        ₹{item.price}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="p-4 text-sm text-zinc-500">
                No products found
              </p>
            )
          ) : recent.length > 0 ? (
            <div className="p-3">
              <div className="mb-2 flex items-center justify-between px-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  Recent Searches
                </p>

                <button
                  onClick={() => {
                    setRecent([])
                    localStorage.removeItem(
                      'nostra-recent-searches'
                    )
                  }}
                  className="text-xs text-zinc-500 hover:text-zinc-700"
                >
                  Clear
                </button>
              </div>

              <div className="space-y-1">
                {recent.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleSubmit(item)}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm hover:bg-zinc-50"
                  >
                    <Clock className="h-4 w-4 text-zinc-400" />
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <p className="p-4 text-sm text-zinc-500">
              Start typing to search products
            </p>
          )}
        </div>
      )}
    </div>
  )
}