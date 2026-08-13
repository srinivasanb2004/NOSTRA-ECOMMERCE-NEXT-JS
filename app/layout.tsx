import type { Metadata } from 'next'
import { Manrope, Permanent_Marker } from 'next/font/google'
import './globals.css'

import Navbar from '@/components/navbar'
import { AuthProvider } from '@/components/auth-provider'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
})

const marker = Permanent_Marker({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-marker',
})

export const metadata: Metadata = {
  title: 'NOSTRA — Officially Unofficial Streetwear',
  description: 'Bold graphic tees, hoodies, sneakers and pop-culture fashion.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${manrope.variable} ${marker.variable} bg-white font-sans text-zinc-900 antialiased`}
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