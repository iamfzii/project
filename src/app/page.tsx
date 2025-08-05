import type { Metadata } from 'next'
import { ArrowRight, CheckCircle, TrendingUp, Target, Search, BarChart, Sparkles, Zap, Shield, Users, Award, Clock } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Strategic Architect of Modern Search | 3-Layer Authority Framework',
  description: 'Stop ranking. Start being the answer. I help established businesses move beyond rankings to become the definitive, cited answer in Google\'s AI Overviews through my proven 3-Layer Authority Framework.',
  alternates: {
    canonical: 'https://strategic-architect-seo.com',
  },
  openGraph: {
    title: 'Strategic Architect of Modern Search | 3-Layer Authority Framework',
    description: 'Stop ranking. Start being the answer. Expert in AI Overview optimization.',
    url: 'https://strategic-architect-seo.com',
    type: 'website',
  },
}

export default function HomePage() {
  const clientLogos = [
    "TechFlow", "DataCore", "InnovateLabs", "ScalePoint", "NextGen Solutions"
  ];

  const layers = [
    {
      number: "01",
      title: "Perfecting the Foundation",
      subtitle: "Core SEO Excellence",
      description: "The non-negotiable price of entry. Technical health, performance optimization, and structural SEO that ensures your content can be found and crawled by search engines and AI systems.",
      icon: Shield,
      color: "from-gray-600 to-gray-700"
    },
    {
      number: "02", 
      title: "Architecting for Answers",
      subtitle: "Answer Engine Optimization (AEO)",
      description: "The layer of clarity. Restructuring content with the 'Answer-First' principle to become the clearest, most direct response for both users and AI systems like Google's AI Overviews.",
      icon: Target,
      color: "from-blue-600 to-blue-700"
    },
    {
      number: "03",
      title: "Building AI-Powered Trust",
      subtitle: "Generative Engine Optimization (GEO)",
      description: "The game-winning layer. Advanced technical frameworks that establish your content as a 'verifiable source of truth' for AI systems like Google's Gemini, ChatGPT, Claude, and Perplexity.",
      icon: Sparkles,
      color: "from-purple-600 to-purple-700"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-section py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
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
              
              <p className="text-2xl text-gray-700 leading-relaxed animate-fade-in-up animation-delay-200 font-medium">
                I help established businesses move beyond rankings to become the definitive, cited answer in Google's AI Overviews.
              </p>
              
              <p className="text-xl text-gray-600 leading-relaxed animate-fade-in-up animation-delay-300">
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

      {/* 3-Layer Framework Visual */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-50 to-transparent opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center relative z-10 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 animate-fade-in-up">
              The 3-Layer Authority Framework
            </h2>
            <p className="text-xl text-gray-600 mb-8 animate-fade-in-up animation-delay-200">
              Winning in modern search isn't a single sprint for the #1 spot. It's a strategic, 
              multi-layered marathon to become the definitive, authoritative answer.
            </p>
          </div>
          
          <div className="space-y-8 relative z-10">
            {layers.map((layer, index) => (
              <article 
                key={index}
                className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-500 interactive-card animate-fade-in-up"
                style={{ animationDelay: `${index * 200 + 400}ms` }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-center">
                  {/* Layer Number & Icon */}
                  <div className="lg:col-span-1 text-center lg:text-left">
                    <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r ${layer.color} mb-4 hover:scale-110 transition-transform duration-300 group`}>
                      <layer.icon className="h-10 w-10 text-white group-hover:rotate-12 transition-transform duration-300" />
                    </div>
                    <div className="text-4xl font-bold text-gray-300 hover:text-gray-400 transition-colors duration-300">{layer.number}</div>
                  </div>

                  {/* Layer Content */}
                  <div className="lg:col-span-3">
                    <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors duration-300">
                      {layer.title}
                    </h3>
                    <p className="text-lg text-blue-600 font-semibold mb-4 hover:text-blue-700 transition-colors duration-300">
                      {layer.subtitle}
                    </p>
                    <p className="text-gray-700 leading-relaxed text-lg hover:text-gray-900 transition-colors duration-300">
                      {layer.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          
          <div className="text-center mt-12 animate-fade-in-up animation-delay-1000">
            <Link 
              href="/blueprint"
              className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-all duration-300 group hover:scale-105 text-lg"
            >
              Explore the Complete Blueprint
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Case Study */}
      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-transparent to-blue-50 opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="animate-fade-in-up">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 animate-fade-in-up">
                Proof of the Blueprint: Real-World Business Outcomes
              </h2>
              <article className="bg-gradient-to-r from-green-50 to-blue-50 p-8 rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-500 animate-fade-in-up animation-delay-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 animate-fade-in-up animation-delay-300">
                  Reclaiming AI Overview Authority for a B2B SaaS Leader
                </h3>
                <p className="text-gray-700 mb-6 animate-fade-in-up animation-delay-400">
                  The diagnosis revealed critical flaws in their Foundation (Layer 1) and a complete absence of 
                  AI-Powered Trust signals (Layer 3). Through systematic implementation of the 3-Layer Framework, 
                  we transformed them into the primary authoritative source in 85% of relevant AI Overview results.
                </p>
                <div className="flex items-center space-x-8 mb-6 animate-fade-in-up animation-delay-500">
                  <div className="text-center group cursor-pointer">
                    <div className="text-3xl font-bold text-green-600 group-hover:scale-110 transition-transform duration-300">+240%</div>
                    <div className="text-sm text-gray-600">Topical Authority</div>
                  </div>
                  <div className="text-center group cursor-pointer">
                    <div className="text-3xl font-bold text-blue-600 group-hover:scale-110 transition-transform duration-300">85%</div>
                    <div className="text-sm text-gray-600">AI Overview Features</div>
                  </div>
                  <div className="text-center group cursor-pointer">
                    <div className="text-3xl font-bold text-purple-600 group-hover:scale-110 transition-transform duration-300">156%</div>
                    <div className="text-sm text-gray-600">Traffic Recovery</div>
                  </div>
                </div>
                <Link 
                  href="/case-studies"
                  className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-all duration-300 group hover:scale-105 animate-fade-in-up animation-delay-600"
                >
                  View All Case Studies
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
              </article>
            </div>
            
            <div className="relative animate-fade-in-up animation-delay-400">
              <div className="bg-gray-900 rounded-xl p-6 shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-500">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex space-x-1">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse animation-delay-200"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse animation-delay-400"></div>
                  </div>
                  <span className="text-gray-400 text-sm ml-4">Authority Dashboard</span>
                </div>
                <div className="space-y-4 animate-fade-in animation-delay-800">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Layer 1: Foundation</span>
                    <span className="text-green-400 font-bold animate-bounce">Complete</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-green-400 h-2 rounded-full w-full animate-progress-bar"></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Layer 2: Answers</span>
                    <span className="text-blue-400 font-bold animate-bounce animation-delay-500">Optimized</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-blue-400 h-2 rounded-full w-4/5 animate-progress-bar animation-delay-500"></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Layer 3: AI Trust</span>
                    <span className="text-purple-400 font-bold animate-bounce animation-delay-1000">Authoritative</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-purple-400 h-2 rounded-full w-full animate-progress-bar animation-delay-1000"></div>
                  </div>
                </div>
              </div>
            </div>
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
  );
}