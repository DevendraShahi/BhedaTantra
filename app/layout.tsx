import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { LanguageProvider } from './lib/i18n'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'bhedatantra - Ideas, debate, and accountability—together.',
  description: 'A platform for meaningful discourse, fact-checking, and policy analysis. Join the conversation that shapes Nepal\'s future.',
  keywords: ['Nepal', 'politics', 'debate', 'fact-check', 'policy', 'analysis'],
  authors: [{ name: 'bhedatantra' }],
  creator: 'bhedatantra',
  publisher: 'bhedatantra',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bhedatantra.vercel.app',
    title: 'bhedatantra - Ideas, debate, and accountability—together.',
    description: 'A platform for meaningful discourse, fact-checking, and policy analysis.',
    siteName: 'bhedatantra',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'bhedatantra - Ideas, debate, and accountability—together.',
    description: 'A platform for meaningful discourse, fact-checking, and policy analysis.',
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'your-google-site-verification',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <LanguageProvider>
          {children}
          <Analytics />
        </LanguageProvider>
      </body>
    </html>
  )
}