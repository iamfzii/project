export function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Strategic Architect of Modern Search",
    "alternateName": "Muhammad Babar SEO Consultant",
    "url": "https://strategic-architect-seo.com",
    "logo": "https://strategic-architect-seo.com/logo.png",
    "description": "Expert SEO strategist specializing in AI Overview optimization, Generative Engine Optimization (GEO), and the 3-Layer Authority Framework for modern search dominance.",
    "founder": {
      "@type": "Person",
      "name": "Muhammad Babar",
      "jobTitle": "Strategic Architect of Modern Search",
      "description": "Full-Stack SEO Strategist & GEO Specialist with 5+ years of experience in AI-powered search optimization.",
      "knowsAbout": [
        "Search Engine Optimization",
        "Generative Engine Optimization",
        "Answer Engine Optimization", 
        "AI Overview Optimization",
        "Technical SEO",
        "Schema Markup",
        "E-A-T Optimization",
        "Content Strategy"
      ]
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "availableLanguage": "English"
    },
    "areaServed": "Worldwide",
    "serviceType": "SEO Consulting"
  };

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Muhammad Babar",
    "jobTitle": "Strategic Architect of Modern Search",
    "description": "Full-Stack SEO Strategist & GEO Specialist helping businesses dominate AI-powered search results through the proven 3-Layer Authority Framework.",
    "url": "https://strategic-architect-seo.com",
    "image": "https://strategic-architect-seo.com/muhammad-babar.jpg",
    "sameAs": [
      "https://linkedin.com/in/muhammad-babar-seo",
      "https://twitter.com/strategicarchitect"
    ],
    "knowsAbout": [
      "SEO Strategy",
      "Generative Engine Optimization",
      "AI Overview Optimization",
      "Answer Engine Optimization",
      "Technical SEO",
      "Schema Markup",
      "E-A-T Optimization",
      "Content Strategy",
      "B2B SEO",
      "SaaS SEO"
    ],
    "hasOccupation": {
      "@type": "Occupation",
      "name": "SEO Consultant",
      "description": "Specializes in modern search optimization including AI Overviews, GEO, and AEO strategies"
    }
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "3-Layer Authority Framework",
    "description": "Comprehensive SEO strategy combining Core SEO Excellence, Answer Engine Optimization, and Generative Engine Optimization for AI-powered search dominance.",
    "provider": {
      "@type": "Person",
      "name": "Muhammad Babar"
    },
    "areaServed": "Worldwide",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "SEO Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Traffic Drop Diagnosis",
            "description": "Emergency analysis and recovery for sudden Google traffic drops"
          }
        },
        {
          "@type": "Offer", 
          "itemOffered": {
            "@type": "Service",
            "name": "AI Overview Optimization",
            "description": "GEO implementation for AI Overview dominance"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service", 
            "name": "SEO & GEO Roadmap Development",
            "description": "Strategic intelligence for market leadership in search"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Advanced Schema Markup",
            "description": "Technical precision for enhanced search visibility"
          }
        }
      ]
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the 3-Layer Authority Framework?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The 3-Layer Authority Framework is a comprehensive approach to modern search optimization consisting of: Layer 1 (Core SEO Excellence) - the technical foundation, Layer 2 (Answer Engine Optimization) - content structured for direct answers, and Layer 3 (Generative Engine Optimization) - AI trust signals for machine understanding."
        }
      },
      {
        "@type": "Question", 
        "name": "What is Generative Engine Optimization (GEO)?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "GEO is the practice of optimizing content to be trusted, cited, and featured by AI systems like Google's Gemini, ChatGPT, Claude, and Perplexity. It involves advanced technical frameworks that make your content a 'verifiable source of truth' for Large Language Models."
        }
      },
      {
        "@type": "Question",
        "name": "How do you help with AI Overview optimization?",
        "acceptedAnswer": {
          "@type": "Answer", 
          "text": "I implement strategic GEO methodologies including advanced schema markup, E-A-T optimization, answer-first content structuring, and authority signals that help your content become the primary source for AI-generated answers in your industry."
        }
      },
      {
        "@type": "Question",
        "name": "What makes your approach different from traditional SEO?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "While traditional SEO focuses on rankings, my approach focuses on becoming the definitive answer. I combine technical SEO excellence with Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) to ensure your content dominates both traditional search results and AI-powered answers."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}