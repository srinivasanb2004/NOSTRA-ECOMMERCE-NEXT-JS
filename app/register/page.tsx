'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function RegisterPage() {
  const router = useRouter()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const res = await fetch('/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    })

    const data = await res.json()

    if (res.ok) {
      alert('Account created successfully')
      router.push('/login')
    } else {
      alert(data.error || 'Registration failed')
    }
  }

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-10 sm:px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full space-y-4 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <h1 className="text-center text-3xl font-bold">Create account</h1>

        <input
          className="w-full rounded-xl border border-zinc-300 p-3"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full rounded-xl border border-zinc-300 p-3"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full rounded-xl border border-zinc-300 p-3"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full rounded-md bg-[#ed1c24] py-3 font-bold uppercase tracking-wide text-white hover:bg-[#c8151c]"
        >
          Register
        </button>
      </form>
    </main>
  )
}