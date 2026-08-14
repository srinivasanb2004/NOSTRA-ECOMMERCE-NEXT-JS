'use client'
import { useState } from 'react'
import { Star } from 'lucide-react'
import { useSession } from 'next-auth/react'

export default function ReviewForm({ productId }: { productId: number }) {
  const { status } = useSession()
  const [rating, setRating] = useState(5)
  const [title, setTitle] = useState('')
  const [comment, setComment] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (status !== 'authenticated') { setMessage('Please sign in to write a review.'); return }
    setLoading(true); setMessage('')
    const res = await fetch('/api/reviews', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ productId, rating, title, comment }) })
    const data = await res.json()
    setLoading(false)
    if (!res.ok) { setMessage(data.error || 'Could not submit review.'); return }
    setMessage('Review submitted. Refresh to see it in the list.'); setComment(''); setTitle('')
  }

  return <form onSubmit={submit} className="rounded-2xl border border-zinc-200 p-5"><h3 className="font-black">Write a review</h3><div className="mt-3 flex gap-1">{[1,2,3,4,5].map((value) => <button type="button" key={value} onClick={() => setRating(value)} aria-label={`${value} stars`}><Star className={`h-6 w-6 ${value <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-zinc-300'}`} /></button>)}</div><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Review title (optional)" className="mt-4 w-full rounded-xl border border-zinc-300 px-3 py-2.5 text-sm outline-none focus:border-black" /><textarea value={comment} onChange={(e) => setComment(e.target.value)} required minLength={5} placeholder="How was the fit, quality and feel?" className="mt-3 min-h-28 w-full rounded-xl border border-zinc-300 px-3 py-2.5 text-sm outline-none focus:border-black" /><button disabled={loading} className="mt-3 rounded-full bg-black px-5 py-2.5 text-xs font-black uppercase tracking-wide text-white hover:bg-[#ed1c24] disabled:opacity-50">{loading ? 'Submitting…' : 'Submit review'}</button>{message && <p className="mt-3 text-sm text-zinc-600">{message}</p>}</form>
}
