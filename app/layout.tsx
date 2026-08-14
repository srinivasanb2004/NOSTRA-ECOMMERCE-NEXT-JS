import type { Metadata } from 'next'
import { Manrope, Permanent_Marker } from 'next/font/google'
import './globals.css'

import Navbar from '@/components/navbar'
import { AuthProvider } from '@/components/auth-provider'
import UserDataSync from '@/components/user-data-sync'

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
  title: 'NOSTRA Mens Clothing',
  applicationName: 'NOSTRA Mens Clothing',
  description: 'NOSTRA mens clothing — modern streetwear, everyday essentials, sneakers and curated menswear.',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    title: 'NOSTRA Mens Clothing',
    description: 'Modern menswear, streetwear, sneakers and curated everyday essentials.',
    type: 'website',
  },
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
            <UserDataSync />
            <Navbar />
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  )
}