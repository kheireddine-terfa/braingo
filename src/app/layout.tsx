/* eslint-disable @next/next/no-page-custom-font */
// src/app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Braingo — Digital, Software, AI & Data Solutions',
    template: '%s | Braingo',
  },
  description:
    'Braingo is a digital agency specializing in web, software, AI, and data solutions. We build intelligent products that scale.',
  keywords: [
    'digital agency',
    'AI solutions',
    'software development',
    'data analytics',
    'Algeria',
  ],
  authors: [{ name: 'Braingo Agency' }],
  openGraph: {
    type: 'website',
    siteName: 'Braingo',
    title: 'Braingo — Digital, Software, AI & Data Solutions',
    description: 'We build intelligent digital products that scale.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
