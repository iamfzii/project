import { Metadata } from 'next'
import AboutPage from '../../components/pages/AboutPage'

export const metadata: Metadata = {
  title: 'About Muhammad Babar - Strategic Architect of Modern Search | SEO Expert',
  description: 'Learn about Muhammad Babar, the strategic architect behind the 3-Layer Authority Framework. 5+ years of experience in AI-powered search optimization and GEO strategies.',
  alternates: {
    canonical: 'https://strategic-architect-seo.com/about',
  },
}

export default function About() {
  return <AboutPage />
}