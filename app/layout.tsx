import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'JyotishGPT - AI-Powered Vedic Astrology',
  description: 'Discover your cosmic blueprint with AI-powered Vedic astrology. Free daily Rashi predictions, personalized Kundli analysis, and auspicious Muhurta timing.',
  keywords: ['jyotish', 'vedic astrology', 'kundli', 'rashi', 'indian astrology', 'free kundli', 'daily rashi'],
  openGraph: {
    title: 'JyotishGPT - AI-Powered Vedic Astrology',
    description: 'Discover your cosmic blueprint with AI-powered Vedic astrology.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
