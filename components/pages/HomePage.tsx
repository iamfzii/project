'use client'

import React from 'react';
import { ArrowRight, CheckCircle, TrendingUp, Target, Search, BarChart, Sparkles, Zap, Shield, Users, Award, Clock } from 'lucide-react';
import Link from 'next/link';
import { JsonLd } from '../JsonLd';

const HomePage = () => {
  const clientLogos = [
    "TechFlow", "DataCore", "InnovateLabs", "ScalePoint", "NextGen Solutions"
  ];

  const layers = [
    {
      number: "01",
      title: "Dominate AI-Powered Answers",
      subtitle: "Core SEO Excellence",
      description: "The non-negotiable price of entry. Technical health, performance optimization, and structural SEO that ensures your content can be found and crawled.",
      icon: Shield,
      color: "from-gray-600 to-gray-700"
    },
    {
      number: "02", 
      title: "Become the Cited Industry Authority",
      subtitle: "Answer Engine Optimization",
      description: "The layer of clarity. Restructuring content with the 'Answer-First' principle to become the clearest, most direct response for both users and search engines.",
      icon: Target,
      color: "from-blue-600 to-blue-700"
    },
    {
      number: "03",
      title: "Achieve a Flawless Technical Foundation",
      subtitle: "Generative Engine Optimization",
      description: "The game-winning layer. Advanced technical frameworks that establish your content as a 'verifiable source of truth' for AI systems like Google's Gemini and ChatGPT.",
      icon: Sparkles,
      color: "from-purple-600 to-purple-700"
    }
  ];

  return (
    <>
      <JsonLd />
      <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-40 w-80 h-80 bg-pink-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8 relative z-10">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight animate-fade-in-up">
                Stop Ranking.<br />
                <span className="text-blue-600 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-gradient-x">
                  Start Being the Answer.
                </span>
              </h1>
              
              <p className="text-2xl text-gray-700 leading-relaxed animate-fade-in-up animation-delay-100 font-medium">
                I help established businesses move beyond rankings to become the definitive, cited answer in Google's AI Overviews.
              </p>
              
              <p className="text-xl text-gray-600 leading-relaxed animate-fade-in-up animation-delay-200">
                In a world of AI-driven results, your content doesn't just need to be on the page. 
                It needs to be the definitive source. I architect the comprehensive strategy to make you the source.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-400">
                <Link 
                  href="/blueprint"
                  className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center group transform hover:-translate-y-1"
                >
                  Explore the 3-Layer Blueprint
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                  <Sparkles className="ml-1 h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
                <Link 
                  href="/case-studies"
                  className="border border-gray-300 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 hover:border-blue-300 hover:shadow-md hover:scale-105 transition-all duration-300 text-center transform hover:-translate-y-1"
                >
                  View Proof of Results
                </Link>
              </div>
            </div>

            {/* Right Column - Visual */}
            <div className="relative animate-fade-in-up animation-delay-600">
              <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-500 transform hover:scale-105 hover:rotate-1">
                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center animate-pulse">
                      <Search className="h-4 w-4 text-white animate-bounce" />
                    </div>
                    <span className="text-gray-900 font-medium">Google AI Overview</span>
                  </div>
                  <div className="space-y-3">
                    <div className="h-3 bg-gray-200 rounded-full animate-pulse animation-delay-1000"></div>
                    <div className="h-3 bg-blue-200 rounded-full w-4/5 animate-slide-in-right animation-delay-1500"></div>
                    <div className="h-3 bg-gray-200 rounded-full w-3/5 animate-pulse animation-delay-2000"></div>
                    <div className="bg-blue-50 border-l-4 border-blue-600 p-3 rounded animate-fade-in animation-delay-2500 hover:bg-blue-100 transition-colors duration-300">
                      <p className="text-sm font-medium text-blue-900">Your Authority Content Featured Here</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="py-12 bg-white border-y border-gray-100 hover:bg-gray-50 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 mb-8 font-medium animate-fade-in">
            Trusted by Forward-Thinking Tech Leaders & Publications
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12 animate-fade-in animation-delay-300">
            {clientLogos.map((logo, index) => (
              <div key={index} className="text-gray-400 font-semibold text-lg hover:text-gray-600 hover:scale-110 transition-all duration-300 cursor-pointer">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three-Layer System */}
      <section className="py-20 bg-gray-50 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-50 to-transparent opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 animate-fade-in-up">
              The Strategic Layers That Deliver Results
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
              This isn't another SEO checklist. It's a systematic approach to building unshakeable authority 
              that positions you as the definitive answer across all search contexts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {layers.map((layer, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${index * 200 + 400}ms` }}
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className={`bg-gradient-to-r ${layer.color} w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
                    <layer.icon className="h-8 w-8 text-white group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="text-6xl font-bold text-gray-200 group-hover:text-gray-300 transition-colors duration-300">
                    {layer.number}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">{layer.title}</h3>
                <div className="text-blue-600 font-semibold mb-4 group-hover:text-purple-600 transition-colors duration-300">{layer.subtitle}</div>
                <p className="text-gray-700 leading-relaxed group-hover:text-gray-900 transition-colors duration-300">{layer.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16 animate-fade-in-up animation-delay-1000 relative z-10">
            <Link 
              href="/blueprint"
              className="inline-flex items-center space-x-3 bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 hover:shadow-lg hover:scale-105 transition-all duration-300 group transform hover:-translate-y-1"
            >
              <span>Explore the Complete Framework</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
              <Sparkles className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          </div>
        </div>
      </section>

      {/* Results Preview */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-transparent to-blue-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 animate-fade-in-up">
              What Results Look Like
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
              These aren't theoretical improvements. These are measurable, business-changing results 
              achieved through the systematic implementation of the 3-Layer Authority Framework.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 relative z-10">
            {[
              { icon: TrendingUp, stat: "156%", label: "Traffic Recovery", color: "text-blue-600" },
              { icon: Target, stat: "85%", label: "AI Overview Features", color: "text-green-600" },
              { icon: BarChart, stat: "240%", label: "Authority Increase", color: "text-purple-600" },
              { icon: Award, stat: "320%", label: "Featured Snippets", color: "text-orange-600" }
            ].map((metric, index) => (
              <div 
                key={index} 
                className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg hover:scale-105 transition-all duration-300 group cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${index * 100 + 400}ms` }}
              >
                <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                  <metric.icon className={`h-8 w-8 ${metric.color} group-hover:scale-110 transition-transform duration-300`} />
                </div>
                <div className={`text-3xl font-bold ${metric.color} mb-2 group-hover:scale-110 transition-transform duration-300`}>{metric.stat}</div>
                <div className="text-gray-700 font-medium group-hover:text-gray-900 transition-colors duration-300">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="text-center animate-fade-in-up animation-delay-800 relative z-10">
            <Link 
              href="/case-studies"
              className="inline-flex items-center space-x-3 border border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-600 hover:text-white hover:shadow-lg hover:scale-105 transition-all duration-300 group transform hover:-translate-y-1"
            >
              <span>See Complete Case Studies</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why This Approach Works */}
      <section className="py-20 bg-gray-50 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-100 to-transparent opacity-50"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8 animate-fade-in-up relative z-10">
            Why Traditional SEO Falls Short in the AI Era
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 relative z-10">
            <div className="bg-red-50 border border-red-200 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300 animate-fade-in-up animation-delay-200">
              <div className="text-red-600 font-bold text-lg mb-4">❌ Traditional SEO Thinking</div>
              <ul className="text-gray-700 space-y-3 text-left">
                <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Focus on keyword rankings</li>
                <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Content created for search engines</li>
                <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Reactive to algorithm changes</li>  
                <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Competes for visibility</li>
              </ul>
            </div>
            
            <div className="bg-green-50 border border-green-200 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300 animate-fade-in-up animation-delay-400">
              <div className="text-green-600 font-bold text-lg mb-4">✅ Authority-First Approach</div>
              <ul className="text-gray-700 space-y-3 text-left">
                <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Focus on being the definitive answer</li>
                <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Content structured for AI understanding</li>
                <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Future-proof against AI advances</li>
                <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Dominates across all search contexts</li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 animate-fade-in-up animation-delay-600 relative z-10">
            <p className="text-xl text-gray-800 font-medium leading-relaxed">
              "The businesses that will succeed in the AI era are those that position their expertise 
              as the definitive answer—not those chasing algorithm updates."
            </p>
            <div className="text-blue-600 font-semibold mt-4">— Muhammad Babar, Strategic Architect</div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 animate-gradient-x"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob"></div>
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-2000"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 animate-fade-in-up relative z-10">
            Ready to Build the Strategic Layers That Win?
          </h2>
          <p className="text-xl text-blue-100 mb-8 animate-fade-in-up animation-delay-200 relative z-10">
            If you're ready to invest in a truly dominant and future-proof search strategy, 
            let's explore if a strategic partnership is the right fit for your goals.
          </p>
          <button className="bg-white text-blue-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 hover:scale-110 hover:shadow-2xl transition-all duration-300 shadow-lg animate-fade-in-up animation-delay-400 relative z-10 group transform hover:-translate-y-1">
            Book Your Diagnostic Call
            <Zap className="inline-block ml-2 h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
          <p className="text-blue-200 mt-4 text-sm animate-fade-in-up animation-delay-600 relative z-10">
            Strategic consultation • Comprehensive diagnostic • Partnership assessment
          </p>
        </div>
      </section>
      </div>
    </>
  );
};

export default HomePage;