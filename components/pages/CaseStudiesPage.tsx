'use client'

import React from 'react';
import { TrendingUp, Target, BarChart, Award, ArrowRight, CheckCircle, Users, Clock } from 'lucide-react';

const CaseStudiesPage = () => {
  const caseStudies = [
    {
      id: 1,
      title: "B2B SaaS Platform - Traffic Recovery & AI Dominance",
      industry: "Enterprise Software",
      challenge: "Suffered 67% traffic drop after algorithm update, losing $2M+ in pipeline",
      solution: "Complete 3-Layer Authority Framework implementation with emergency recovery protocols",
      timeline: "12 weeks",
      results: [
        { metric: "Traffic Recovery", value: "156%", icon: TrendingUp },
        { metric: "AI Overview Features", value: "85%", icon: Target },
        { metric: "Lead Generation", value: "240%", icon: Users },
        { metric: "Featured Snippets", value: "320%", icon: Award }
      ],
      details: [
        "Layer 1: Fixed critical technical issues causing crawl problems",
        "Layer 2: Restructured 200+ pages with answer-first methodology", 
        "Layer 3: Implemented advanced schema and E-A-T optimization",
        "Result: Now dominates AI Overviews for 47 high-value search terms"
      ]
    },
    {
      id: 2,
      title: "Tech Startup - Zero to Authority in Competitive Niche",
      industry: "Developer Tools",
      challenge: "New market entrant competing against established authorities",
      solution: "Strategic GEO implementation targeting AI citation opportunities",
      timeline: "16 weeks",
      results: [
        { metric: "Organic Visibility", value: "890%", icon: BarChart },
        { metric: "AI Citations", value: "73%", icon: Target },
        { metric: "Brand Searches", value: "450%", icon: TrendingUp },
        { metric: "Conversion Rate", value: "185%", icon: Award }
      ],
      details: [
        "Identified content gaps in competitor AI Overview coverage",
        "Created citation-worthy technical resources and guides",
        "Built authoritative link profile through expert content",
        "Result: Featured as primary source in ChatGPT and Claude responses"
      ]
    },
    {
      id: 3,
      title: "Enterprise Client - Multi-Regional Authority Building",
      industry: "Financial Services", 
      challenge: "Fragmented presence across multiple markets and languages",
      solution: "Scalable 3-Layer Framework with international SEO focus",
      timeline: "20 weeks",
      results: [
        { metric: "Global Visibility", value: "425%", icon: BarChart },
        { metric: "Multi-Language Features", value: "92%", icon: Target },
        { metric: "Regional Authority", value: "380%", icon: Award },
        { metric: "Qualified Leads", value: "295%", icon: Users }
      ],
      details: [
        "Implemented framework across 12 regional markets",
        "Advanced hreflang and international schema implementation",
        "Cultural adaptation of answer-first content approach",
        "Result: Dominant authority across English, Spanish, and German markets"
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Proven Results & Success Stories
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Real case studies showing how the 3-Layer Authority Framework delivers measurable, 
            business-changing results across different industries and scenarios.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
            <p className="text-blue-900 font-medium">
              <strong>Note:</strong> All metrics are verified and represent actual client results. 
              Company names anonymized for confidentiality.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {caseStudies.map((study, index) => (
              <div key={study.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 lg:p-8">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <div className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Case Study {study.id}
                    </div>
                    <div className="text-gray-700 font-medium bg-white px-3 py-1 rounded-full text-sm">
                      {study.industry}
                    </div>
                    <div className="flex items-center text-gray-600 bg-white px-3 py-1 rounded-full text-sm">
                      <Clock className="h-4 w-4 mr-1" />
                      {study.timeline}
                    </div>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">{study.title}</h2>
                </div>

                <div className="p-6 lg:p-8">
                  {/* Challenge & Solution */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8">
                    <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
                      <h3 className="text-lg font-semibold text-red-700 mb-3 flex items-center">
                        <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                        The Challenge
                      </h3>
                      <p className="text-gray-700 leading-relaxed">{study.challenge}</p>
                    </div>
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
                      <h3 className="text-lg font-semibold text-blue-700 mb-3 flex items-center">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                        The Solution
                      </h3>
                      <p className="text-gray-700 leading-relaxed">{study.solution}</p>
                    </div>
                  </div>

                  {/* Results Grid */}
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">Key Results</h3>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                      {study.results.map((result, idx) => (
                        <div key={idx} className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-4 lg:p-6 text-center hover:shadow-lg hover:scale-105 transition-all duration-300">
                          <result.icon className="h-8 w-8 lg:h-10 lg:w-10 text-blue-600 mx-auto mb-3" />
                          <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">{result.value}</div>
                          <div className="text-sm lg:text-base text-gray-600 font-medium">{result.metric}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Implementation Details */}
                  <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-green-800 mb-4 flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      Implementation Highlights
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                      {study.details.map((detail, idx) => (
                        <div key={idx} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 text-sm lg:text-base leading-relaxed">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Summary */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Consistent Results Across Industries</h2>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
              { metric: "Average Traffic Increase", value: "490%" },
              { metric: "AI Overview Features", value: "83%" },
              { metric: "Featured Snippet Growth", value: "275%" },
              { metric: "Client Satisfaction", value: "100%" }
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md">
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
                <div className="text-gray-700 font-medium">{stat.metric}</div>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">What Makes These Results Possible?</h3>
            <p className="text-gray-700 mb-6">
              Each success story follows the same systematic approach: building authority from the ground up 
              through the proven 3-Layer Framework, with customization based on industry and competitive landscape.
            </p>
            <p className="text-gray-700">
              The key difference? We don't just optimize for rankings—we optimize for being the definitive, 
              cited answer across all search contexts.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Become the Next Success Story?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            These results aren't coincidence—they're the natural outcome of strategic authority building. 
            Let's discuss how to achieve similar results for your business.
          </p>
          <button className="bg-white text-blue-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 hover:scale-105 transition-all duration-300 flex items-center justify-center mx-auto group">
            Start Your Success Story
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesPage;