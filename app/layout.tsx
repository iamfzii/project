import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Strategic Architect of Modern Search - AI Overview & GEO Expert | Muhammad Babar',
  description: 'Expert SEO strategist specializing in AI Overview optimization, Generative Engine Optimization (GEO), and the 3-Layer Authority Framework. Helping businesses dominate AI-powered search results.',
  keywords: 'SEO expert, AI Overview optimization, Generative Engine Optimization, GEO, Answer Engine Optimization, AEO, modern search, AI search optimization, Muhammad Babar',
  authors: [{ name: 'Muhammad Babar' }],
  creator: 'Muhammad Babar',
  publisher: 'Strategic Architect of Modern Search',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://strategic-architect-seo.com',
    title: 'Strategic Architect of Modern Search - AI Overview & GEO Expert',
    description: 'Expert SEO strategist specializing in AI Overview optimization, Generative Engine Optimization (GEO), and the 3-Layer Authority Framework.',
    siteName: 'Strategic Architect of Modern Search',
    images: [
      {
        url: 'https://strategic-architect-seo.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Strategic Architect of Modern Search',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Strategic Architect of Modern Search - AI Overview & GEO Expert',
    description: 'Expert SEO strategist specializing in AI Overview optimization, Generative Engine Optimization (GEO), and the 3-Layer Authority Framework.',
    creator: '@strategicarchitect',
    images: ['https://strategic-architect-seo.com/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://strategic-architect-seo.com',
  },
}

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}