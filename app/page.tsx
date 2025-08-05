import { Metadata } from 'next'
import HomePage from '../components/pages/HomePage'

export const metadata: Metadata = {
  title: 'Strategic Architect of Modern Search - AI Overview & GEO Expert | Muhammad Babar',
  description: 'Expert SEO strategist specializing in AI Overview optimization, Generative Engine Optimization (GEO), and the 3-Layer Authority Framework. Helping businesses dominate AI-powered search results.',
  alternates: {
    canonical: 'https://strategic-architect-seo.com',
  },
}

export default function Home() {
  return <HomePage />
}