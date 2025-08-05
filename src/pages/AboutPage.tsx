import React from 'react';
import { Target, BarChart, TrendingUp, ArrowRight, Award, Users, Clock } from 'lucide-react';

const AboutPage = () => {
  const methodology = [
    {
      icon: Target,
      title: "Layer 1: Perfecting the Foundation",
      description: "Core SEO Excellence - The non-negotiable price of entry. We begin with my proprietary 'Gatekeeper Diagnostic', a 7-pillar framework that provides complete clarity on your content's foundational health and strategic potential."
    },
    {
      icon: BarChart,
      title: "Layer 2: Architecting for Answers", 
      description: "Answer Engine Optimization (AEO) - Based on diagnostic findings, we surgically restructure your content with the 'Answer-First' principle, creating scannable lists and FAQs that position you as the clearest, most direct answer."
    },
    {
      icon: TrendingUp,
      title: "Layer 3: Building AI-Powered Trust",
      description: "Generative Engine Optimization (GEO) - The game-winning layer. Advanced technical frameworks that translate your expertise into the unambiguous language of machines, making you a 'verifiable source of truth' for AI systems."
    }
  ];

  const stats = [
    { icon: Award, number: "500+", label: "AI Overviews Captured" },
    { icon: Users, number: "50+", label: "Businesses Transformed" },
    { icon: Clock, number: "3", label: "Years Ahead of Trends" }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            {/* Left Column - Content */}
            <div className="space-y-8 animate-fade-in-up">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                The Strategist Behind the Strategy
              </h1>
              
              <div className="prose prose-lg text-gray-700 animate-fade-in-up animation-delay-200">
                <p className="text-xl leading-relaxed mb-6 hover:text-gray-900 transition-colors duration-300">
                  I believe the future of search belongs to those who provide genuine value, not those who can 
                  master a short-term trick. In an era where AI systems increasingly determine what information 
                  users see, the businesses that succeed will be those that position their expertise as the 
                  definitive answer.
                </p>
                <p className="text-lg leading-relaxed text-gray-600 hover:text-gray-800 transition-colors duration-300">
                  My mission is to architect the comprehensive strategy that makes you the source—the primary 
                  authority that AI systems reference, cite, and feature when answering questions in your domain.
                </p>
              </div>
            </div>

            {/* Right Column - Professional Image Placeholder */}
            <div className="relative animate-fade-in-up animation-delay-400">
              <div className="bg-gradient-to-br from-blue-100 to-gray-100 rounded-2xl p-8 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-500">
                <div className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
                  <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full mx-auto mb-6 flex items-center justify-center hover:scale-110 hover:rotate-12 transition-transform duration-500 cursor-pointer">
                    <Target className="h-16 w-16 text-white animate-pulse" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors duration-300">GEO & AI Overview Specialist</h3>
                    <p className="text-gray-600 hover:text-gray-800 transition-colors duration-300">Helping businesses dominate AI-powered search results</p>
                    <div className="flex justify-center space-x-4 pt-4">
                      {stats.map((stat, index) => (
                        <div key={index} className="text-center group cursor-pointer">
                          <div className="text-2xl font-bold text-blue-600 group-hover:scale-110 group-hover:text-purple-600 transition-all duration-300">{stat.number}</div>
                          <div className="text-xs text-gray-500">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-50 to-transparent opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 animate-fade-in-up">
              My Proprietary 3-Layer Authority Framework
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
              This systematic approach is a complete, end-to-end system designed to deliver measurable results 
              in the modern search landscape. It's built on a foundation of deep diagnostics and strategic execution 
              across three critical layers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {methodology.map((pillar, index) => (
              <div 
                key={index} 
                className="bg-gray-50 rounded-2xl p-8 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${index * 200 + 400}ms` }}
              >
                <div className="bg-blue-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                  <pillar.icon className="h-8 w-8 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">{pillar.title}</h3>
                <p className="text-gray-700 leading-relaxed group-hover:text-gray-900 transition-colors duration-300">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Journey */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-transparent to-purple-50 opacity-50"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-12 text-center animate-fade-in-up relative z-10">
            My Professional Journey
          </h2>
          
          <div className="prose prose-lg mx-auto text-gray-700 relative z-10">
            <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-500 animate-fade-in-up animation-delay-200">
              <p className="text-xl leading-relaxed mb-6 hover:text-gray-900 transition-colors duration-300">
                My path to becoming a Full-Stack SEO Strategist and GEO specialist has been focused on mastering 
                the complete technical and strategic evolution of modern search. Over 5+ years, I've developed 
                an obsession with understanding how search systems—from traditional Google rankings to AI-powered 
                overviews—select, process, and present authoritative information.
              </p>
              
              <p className="text-lg leading-relaxed mb-6 hover:text-gray-900 transition-colors duration-300">
                My methodology is platform-agnostic, with deep experience implementing winning strategies across 
                Content Management Systems (WordPress, Wix, Squarespace), E-commerce Platforms (Shopify, BigCommerce), 
                and Custom-Coded Web Applications (React, Vue, Next, Vite, JS-heavy sites).
              </p>
              
              <p className="text-lg leading-relaxed mb-6 hover:text-gray-900 transition-colors duration-300">
                When AI-powered search features began emerging, I immediately recognized this as the future 
                of search authority. While others focused on traditional ranking factors, I was developing 
                what I now call the "3-Layer Authority Framework"—a systematic approach that bridges SEO, 
                AEO (Answer Engine Optimization), and GEO (Generative Engine Optimization).
              </p>
              
              <p className="text-lg leading-relaxed mb-8 hover:text-gray-900 transition-colors duration-300">
                Through strategic advisory engagements, I've guided 50+ businesses to achieve AI Overview 
                dominance with an average 40% increase in total search visibility. My clients don't just 
                want to rank; they want to be the definitive, authoritative answer that AI systems naturally 
                reference and cite.
              </p>

              <div className="border-t border-gray-200 pt-8 hover:border-blue-200 transition-colors duration-300">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 hover:text-blue-600 transition-colors duration-300">The Complete SEO → AEO → GEO Evolution</h3>
                <p className="text-lg leading-relaxed hover:text-gray-900 transition-colors duration-300">
                  Perfect SEO gets your pages ranking on page one. AEO takes you beyond rankings—securing 
                  featured snippets and voice search dominance. GEO positions you for the AI-first future—ensuring 
                  your expertise gets cited in ChatGPT responses, Perplexity summaries, and Google's AI Overviews. 
                  I provide the comprehensive strategy to build all three layers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results & Stats */}
      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-50 to-transparent opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 animate-fade-in-up">
              Results That Speak for Themselves
            </h2>
            <p className="text-xl text-gray-600 animate-fade-in-up animation-delay-200">
              Three years ahead of the curve, consistently delivering measurable outcomes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center p-8 bg-gradient-to-br from-blue-50 to-gray-50 rounded-2xl hover:shadow-2xl hover:scale-110 hover:-translate-y-2 transition-all duration-500 group cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${index * 200 + 400}ms` }}
              >
                <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-600 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                  <stat.icon className="h-8 w-8 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="text-4xl font-bold text-blue-600 mb-2 group-hover:text-purple-600 group-hover:scale-110 transition-all duration-300">{stat.number}</div>
                <div className="text-gray-700 font-medium group-hover:text-gray-900 transition-colors duration-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-purple-900 animate-gradient-x"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl opacity-5 animate-blob"></div>
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-5 animate-blob animation-delay-2000"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 animate-fade-in-up relative z-10">
            Ready to Work Together?
          </h2>
          <p className="text-xl text-gray-300 mb-8 animate-fade-in-up animation-delay-200 relative z-10">
            If you're serious about positioning your business as the definitive expert in your field, 
            let's have a strategic conversation about your goals.
          </p>
          <button className="bg-blue-600 text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 hover:scale-110 hover:shadow-2xl transition-all duration-300 shadow-lg flex items-center mx-auto group transform hover:-translate-y-1 animate-fade-in-up animation-delay-400 relative z-10">
            Schedule Your Discovery Call
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
          </button>
          <p className="text-gray-400 mt-4 text-sm animate-fade-in-up animation-delay-600 relative z-10">
            Free 30-minute consultation • Strategic insights guaranteed • No sales pitch
          </p>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;