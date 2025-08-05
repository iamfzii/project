'use client'

import React from 'react';
import { Shield, Target, Sparkles, ArrowRight, CheckCircle, Zap, TrendingUp } from 'lucide-react';

const BlueprintPage = () => {
  const layers = [
    {
      number: "01",
      title: "Core SEO Excellence",
      subtitle: "The Foundation Layer",
      icon: Shield,
      color: "from-gray-600 to-gray-700",
      description: "The non-negotiable price of entry. Technical health, performance optimization, and structural SEO that ensures your content can be found and crawled efficiently.",
      components: [
        "Technical site architecture",
        "Core Web Vitals optimization", 
        "Mobile-first responsive design",
        "Site speed and performance",
        "Crawlability and indexation",
        "URL structure and internal linking"
      ],
      outcome: "Search engines can efficiently crawl, understand, and index your content"
    },
    {
      number: "02",
      title: "Answer Engine Optimization (AEO)",
      subtitle: "The Clarity Layer", 
      icon: Target,
      color: "from-blue-600 to-blue-700",
      description: "Content restructured with the 'Answer-First' principle to become the clearest, most direct response for both users and search engines seeking definitive answers.",
      components: [
        "Answer-first content structure",
        "Featured snippet optimization",
        "FAQ and Q&A implementation",
        "Semantic content organization",
        "User intent alignment",
        "Content depth and comprehensiveness"
      ],
      outcome: "Your content becomes the preferred source for direct answers and featured snippets"
    },
    {
      number: "03", 
      title: "Generative Engine Optimization (GEO)",
      subtitle: "The Authority Layer",
      icon: Sparkles,
      color: "from-purple-600 to-purple-700", 
      description: "Advanced frameworks that establish your content as a 'verifiable source of truth' for AI systems like Google's Gemini, ChatGPT, Claude, and Perplexity.",
      components: [
        "Advanced schema markup",
        "E-A-T signal optimization", 
        "Citation-worthy content creation",
        "Authority link acquisition",
        "Expert author attribution",
        "Fact-checking and verification"
      ],
      outcome: "AI systems cite and reference your content as the authoritative source"
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            The 3-Layer Authority Framework
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            A systematic approach to building unshakeable authority that positions you as 
            the definitive answer across all search contexts—traditional, AI-powered, and beyond.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 text-left">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Why This Framework Works</h3>
            <p className="text-gray-700 mb-4">
              While others chase algorithm updates, this framework focuses on the fundamental principles 
              that both human users and AI systems use to determine authority and trustworthiness.
            </p>
            <p className="text-gray-700">
              Each layer builds upon the previous one, creating a compound effect that establishes 
              your content as the go-to source across all search contexts.
            </p>
          </div>
        </div>
      </section>

      {/* Layer Breakdown */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {layers.map((layer, index) => (
              <div key={index} className={`${index % 2 === 1 ? 'lg:flex-row-reverse' : ''} flex flex-col lg:flex-row items-center gap-12`}>
                {/* Content */}
                <div className="lg:w-1/2 space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className={`bg-gradient-to-r ${layer.color} w-16 h-16 rounded-2xl flex items-center justify-center`}>
                      <layer.icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-6xl font-bold text-gray-200">{layer.number}</div>
                  </div>
                  
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">{layer.title}</h2>
                    <p className="text-blue-600 font-semibold text-lg mb-4">{layer.subtitle}</p>
                    <p className="text-gray-700 text-lg leading-relaxed">{layer.description}</p>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Components:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {layer.components.map((component, idx) => (
                        <div key={idx} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{component}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
                    <p className="text-blue-900 font-medium">
                      <strong>Result:</strong> {layer.outcome}
                    </p>
                  </div>
                </div>

                {/* Visual */}
                <div className="lg:w-1/2">
                  <div className={`bg-gradient-to-br ${layer.color} rounded-2xl p-8 text-white shadow-2xl transform hover:scale-105 transition-transform duration-500`}>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <layer.icon className="h-8 w-8" />
                        <div className="text-2xl font-bold">Layer {layer.number}</div>
                      </div>
                      <div className="text-lg font-semibold">{layer.title}</div>
                      <div className="space-y-2">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="bg-white/20 h-3 rounded-full animate-pulse" style={{animationDelay: `${i * 200}ms`}}></div>
                        ))}
                      </div>
                      <div className="bg-white/30 rounded-lg p-4 text-center">
                        <TrendingUp className="h-8 w-8 mx-auto mb-2" />
                        <div className="text-sm">Authority Building</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              How We Implement This Framework
            </h2>
            <p className="text-xl text-gray-600">
              A systematic, step-by-step approach to building each layer with precision and measurable results.
            </p>
          </div>

          <div className="space-y-8">
            {[
              { step: "01", title: "Comprehensive Site Audit", description: "Deep analysis of current state across all three layers" },
              { step: "02", title: "Strategic Gap Analysis", description: "Identify specific opportunities and competitive advantages" },
              { step: "03", title: "Layer-by-Layer Implementation", description: "Systematic build-out starting with foundation" },
              { step: "04", title: "Performance Monitoring", description: "Track progress across traditional and AI-powered metrics" },
              { step: "05", title: "Continuous Optimization", description: "Refine and enhance based on results and AI evolution" }
            ].map((phase, index) => (
              <div key={index} className="flex items-start space-x-6">
                <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  {phase.step}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{phase.title}</h3>
                  <p className="text-gray-700">{phase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Implement the Complete Framework?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Let's discuss how the 3-Layer Authority Framework can establish your dominance 
            in AI-powered search results.
          </p>
          <button className="bg-white text-blue-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 hover:scale-105 transition-all duration-300 flex items-center justify-center mx-auto group">
            Start Your Authority Building Journey
            <Zap className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default BlueprintPage;