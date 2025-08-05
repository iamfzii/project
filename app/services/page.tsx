import { Metadata } from 'next'
import ServicesPage from '../../components/pages/ServicesPage'

export const metadata: Metadata = {
  title: 'SEO Services - AI Overview Optimization & GEO Strategy | Strategic Architect',
  description: 'Professional SEO services including traffic drop diagnosis, AI Overview optimization, GEO implementation, and strategic roadmap development. Expert SEO consulting for modern search.',
  alternates: {
    canonical: 'https://strategic-architect-seo.com/services',
  },
}

export default function Services() {
  return <ServicesPage />
}