'use client'

import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()

    const res = await signIn('credentials', {
      email,
      password,
      redirect: false
    })

    if (res?.ok) {
      router.push('/dashboard')
    } else {
      alert('Invalid email or password')
    }
  }

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-10 sm:px-6">
      <form onSubmit={handleLogin} className="w-full space-y-4 rounded-3xl border p-6 shadow-sm sm:p-8">
        <h1 className="text-center text-3xl font-bold">Login</h1>

        <input
          className="w-full rounded-xl border p-3"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full rounded-xl border p-3"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full rounded-md bg-[#ed1c24] py-3 font-bold uppercase tracking-wide text-white hover:bg-[#c8151c]">
          Login
        </button>
      </form>
    </main>
  )
}