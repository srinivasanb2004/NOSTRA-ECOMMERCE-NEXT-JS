import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'

import Navbar from '@/components/navbar'
import { AuthProvider } from '@/components/auth-provider'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: 'NOSTRA — Premium Fashion Store',
  description: 'Modern fashion e-commerce built with Next.js',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${manrope.variable} bg-[#f7f3ee] font-sans text-zinc-900 antialiased`}
      >
        <AuthProvider>
          <div className="min-h-screen">
            <Navbar />
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  )
}