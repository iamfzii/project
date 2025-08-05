import { Metadata } from 'next'
import CaseStudiesPage from '../../components/pages/CaseStudiesPage'

export const metadata: Metadata = {
  title: 'SEO Case Studies - Proven Results & Success Stories | Strategic Architect',
  description: 'Explore real SEO case studies showing traffic recovery, AI Overview optimization, and GEO implementation results. See how the 3-Layer Authority Framework delivers results.',
  alternates: {
    canonical: 'https://strategic-architect-seo.com/case-studies',
  },
}

export default function CaseStudies() {
  return <CaseStudiesPage />
}