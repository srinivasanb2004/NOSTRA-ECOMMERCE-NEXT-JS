import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const session = await auth()

  if (!session) {
    redirect('/login')
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-2xl font-bold sm:text-3xl">Welcome to Nostra Dashboard</h1>
      <p className="mt-4 text-zinc-600">
        Logged in as {session.user?.email}
      </p>
    </main>
  )
}