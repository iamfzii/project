import { Metadata } from 'next'
import BlueprintPage from '../../components/pages/BlueprintPage'

export const metadata: Metadata = {
  title: 'The 3-Layer Authority Framework Blueprint | Modern Search Strategy',
  description: 'Discover the comprehensive 3-Layer Authority Framework: Core SEO Excellence, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) for AI-powered search dominance.',
  alternates: {
    canonical: 'https://strategic-architect-seo.com/blueprint',
  },
}

export default function Blueprint() {
  return <BlueprintPage />
}