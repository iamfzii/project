import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { JsonLd } from '../components/JsonLd'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-inter'
})

export const metadata: Metadata = {
  metadataBase: new URL('https://strategic-architect-seo.com'),
  title: {
    default: 'Muhammad Babar | Strategic Architect of Modern Search | 3-Layer Authority Framework',
    template: '%s | Strategic Architect of Modern Search'
  },
  description: 'Stop ranking. Start being the answer. I help established businesses move beyond rankings to become the definitive, cited answer in Google\'s AI Overviews through my proven 3-Layer Authority Framework.',
  keywords: [
    'SEO strategist',
    'AI Overview optimization',
    'Generative Engine Optimization',
    'GEO specialist',
    'Answer Engine Optimization',
    'AEO expert',
    'technical SEO consultant',
    'search authority framework',
    'AI-powered search optimization',
    'Google AI Overview',
    'ChatGPT optimization',
    'Claude AI optimization',
    'Gemini search optimization',
    'E-A-T optimization',
    'schema markup expert',
    'B2B SEO consultant',
    'SaaS SEO specialist'
  ],
  authors: [{ name: 'Muhammad Babar', url: 'https://strategic-architect-seo.com/about' }],
  creator: 'Muhammad Babar',
  publisher: 'Strategic Architect of Modern Search',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://strategic-architect-seo.com',
    siteName: 'Strategic Architect of Modern Search',
    title: 'Muhammad Babar | Strategic Architect of Modern Search',
    description: 'Stop ranking. Start being the answer. Expert in AI Overview optimization and the 3-Layer Authority Framework.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Strategic Architect of Modern Search - 3-Layer Authority Framework',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Babar | Strategic Architect of Modern Search',
    description: 'Stop ranking. Start being the answer. Expert in AI Overview optimization.',
    images: ['/og-image.jpg'],
    creator: '@strategicarchitect',
  },
  alternates: {
    canonical: 'https://strategic-architect-seo.com',
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
  category: 'SEO Consulting',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <JsonLd />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.pexels.com" />
        <meta name="theme-color" content="#0A7CFF" />
        <meta name="msapplication-TileColor" content="#0A7CFF" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <Navbar />
        <main role="main">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}