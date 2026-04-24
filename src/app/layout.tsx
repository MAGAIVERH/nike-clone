import type { Metadata } from 'next'
import { Bebas_Neue, Barlow } from 'next/font/google'

import './globals.css'
import { Navbar } from '@/components/layout'

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
})

const barlow = Barlow({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-barlow',
})

export const metadata: Metadata = {
  title: 'Nike — Just Do It',
  description: 'Shoes, Clothing & Accessories',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${bebasNeue.variable} ${barlow.variable} font-barlow antialiased`}
        suppressHydrationWarning
      >
        <Navbar />

        {children}
      </body>
    </html>
  )
}
