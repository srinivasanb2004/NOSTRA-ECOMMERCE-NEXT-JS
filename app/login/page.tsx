'use client'

import Link from 'next/link'
import { signIn } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'
import { Eye, EyeOff, LockKeyhole } from 'lucide-react'

function LoginContent() {
  const router = useRouter()
  const params = useSearchParams()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()

    setLoading(true)
    setError('')

    try {
      const res = await signIn('credentials', {
        email: email.trim().toLowerCase(),
        password,
        redirect: false,
      })

      if (res?.ok) {
        const callbackUrl = params.get('callbackUrl') || '/account'

        router.push(callbackUrl)
        router.refresh()
      } else {
        setError('Invalid email or password. Please try again.')
      }
    } catch {
      setError('Something went wrong while signing in. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="bg-zinc-50">
      <div className="mx-auto flex min-h-[72vh] max-w-md items-center px-4 py-10 sm:px-6">
        <form
          onSubmit={handleLogin}
          className="w-full rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-black text-white">
            <LockKeyhole className="h-5 w-5" />
          </span>

          <p className="mt-5 text-center text-xs font-black uppercase tracking-[0.2em] text-[#ed1c24]">
            Welcome back
          </p>

          <h1 className="mt-2 text-center text-3xl font-black">
            Sign in to NOSTRA
          </h1>

          <p className="mt-2 text-center text-sm text-zinc-500">
            Access saved addresses, wishlist and order tracking.
          </p>

          <div className="mt-6 space-y-4">
            <input
              className="checkout-input"
              type="email"
              required
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="relative">
              <input
                className="checkout-input pr-12"
                type={show ? 'text' : 'password'}
                required
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 transition hover:text-black"
                aria-label={show ? 'Hide password' : 'Show password'}
              >
                {show ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full rounded-full bg-[#ed1c24] py-3.5 text-sm font-black uppercase tracking-wide text-white transition hover:bg-[#c8151c] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>

          <p className="mt-5 text-center text-sm text-zinc-500">
            New to NOSTRA?{' '}
            <Link
              href="/register"
              className="font-black text-black underline underline-offset-4"
            >
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </main>
  )
}

function LoginLoading() {
  return (
    <main className="bg-zinc-50">
      <div className="mx-auto flex min-h-[72vh] max-w-md items-center justify-center px-4 py-10">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-zinc-200 border-t-black" />
          <p className="mt-3 text-sm font-medium text-zinc-500">
            Loading sign in...
          </p>
        </div>
      </div>
    </main>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginLoading />}>
      <LoginContent />
    </Suspense>
  )
}