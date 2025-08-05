import React from 'react';
import { ArrowRight, Shield, Target, Sparkles, CheckCircle, Download, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const BlueprintPage = () => {
  const diagnosticPillars = [
    "Technical Health & Performance (Crawling, Indexing, Core Web Vitals)",
    "Content Helpfulness & E-E-A-T (Experience, Expertise, Authority, Trust)",
    "On-Page & Structural SEO (Headings, Internal Linking, On-Page Elements)",
    "Authority & Trust Footprint (Verifiable Mentions, Source Quality)",
    "Generative Engine Optimization (GEO) Readiness (Answer-First Structure, AI Scannability)",
    "Distribution & Platform Compliance (Social Sharing Tags)",
    "User Journey & Conversion Optimization (Readability, Calls-to-Action)"
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 animate-fade-in-up relative z-10">
            The Blueprint for Modern Search Authority
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed animate-fade-in-up animation-delay-200 relative z-10">
            The complete strategic framework for winning in today's AI-driven search landscape. 
            This is the systematic approach that transforms businesses from invisible to indispensable.
          </p>
        </div>
      </section>

      {/* Layer 1: Foundation */}
      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-50 to-transparent opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="animate-fade-in-up">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-gradient-to-r from-gray-600 to-gray-700 w-16 h-16 rounded-2xl flex items-center justify-center hover:scale-110 transition-transform duration-300">
                  <Shield className="h-8 w-8 text-white hover:rotate-12 transition-transform duration-300" />
                </div>
                <div>
                  <div className="text-4xl font-bold text-gray-300">01</div>
                  <div className="text-sm text-gray-500">LAYER ONE</div>
                </div>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Perfecting the Foundation
              </h2>
              <p className="text-xl text-gray-600 mb-6">
                <strong>Core SEO Excellence</strong> - The non-negotiable price of entry
              </p>
              <p className="text-gray-700 leading-relaxed mb-8">
                Before you can be the answer, you must be findable. Layer 1 establishes the technical 
                foundation that ensures your content can be discovered, crawled, and understood by search engines. 
                This isn't about tricks or shortcuts—it's about building an unshakeable foundation that supports 
                everything that comes next.
              </p>
              <p className="text-gray-700 leading-relaxed mb-8">
                We begin with my proprietary <strong>"Gatekeeper Diagnostic"</strong>—a comprehensive 7-pillar 
                framework that provides a 100% clear picture of your content's foundational health and strategic potential.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl hover:scale-105 transition-all duration-500 animate-fade-in-up animation-delay-400">
              <h3 className="text-xl font-bold text-gray-900 mb-6">The 7-Pillar Gatekeeper Diagnostic</h3>
              <div className="space-y-4">
                {diagnosticPillars.map((pillar, index) => (
                  <div key={index} className="flex items-start space-x-3 hover:bg-white p-3 rounded-lg transition-colors duration-300 group">
                    <div className="flex-shrink-0 w-6 h-6 bg-gray-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5 group-hover:bg-blue-600 transition-colors duration-300">
                      {index + 1}
                    </div>
                    <span className="text-gray-700 text-sm leading-relaxed group-hover:text-gray-900 transition-colors duration-300">{pillar}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Layer 2: Answers */}
      <section className="py-20 bg-gray-50 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-50 to-transparent opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="order-2 lg:order-1 bg-blue-50 rounded-2xl p-8 hover:shadow-xl hover:scale-105 transition-all duration-500 animate-fade-in-up animation-delay-400">
              <h3 className="text-xl font-bold text-gray-900 mb-6">The Answer-First Principle</h3>
              <div className="space-y-6">
                <div className="bg-white p-4 rounded-lg border-l-4 border-blue-600 hover:shadow-md transition-shadow duration-300">
                  <h4 className="font-semibold text-gray-900 mb-2">Direct Response Structure</h4>
                  <p className="text-gray-700 text-sm">Lead with the answer, then provide supporting context and evidence.</p>
                </div>
                <div className="bg-white p-4 rounded-lg border-l-4 border-blue-600 hover:shadow-md transition-shadow duration-300">
                  <h4 className="font-semibold text-gray-900 mb-2">Scannable Formatting</h4>
                  <p className="text-gray-700 text-sm">Bullet points, numbered lists, and clear headings that AI can easily parse.</p>
                </div>
                <div className="bg-white p-4 rounded-lg border-l-4 border-blue-600 hover:shadow-md transition-shadow duration-300">
                  <h4 className="font-semibold text-gray-900 mb-2">FAQ Integration</h4>
                  <p className="text-gray-700 text-sm">Strategic question-and-answer sections that match user search intent.</p>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 animate-fade-in-up">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 w-16 h-16 rounded-2xl flex items-center justify-center hover:scale-110 transition-transform duration-300">
                  <Target className="h-8 w-8 text-white hover:rotate-12 transition-transform duration-300" />
                </div>
                <div>
                  <div className="text-4xl font-bold text-gray-300">02</div>
                  <div className="text-sm text-gray-500">LAYER TWO</div>
                </div>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Architecting for Answers
              </h2>
              <p className="text-xl text-blue-600 font-semibold mb-6">
                Answer Engine Optimization (AEO)
              </p>
              <p className="text-gray-700 leading-relaxed mb-8">
                Google began rewarding direct answers long before AI Overviews existed. Layer 2 is about 
                restructuring your content with the "Answer-First" principle—making your expertise the 
                clearest, most direct response for both users and search engines.
              </p>
              <p className="text-gray-700 leading-relaxed mb-8">
                Based on the diagnostic findings from Layer 1, we surgically restructure your key content. 
                We create scannable lists, strategic FAQs, and direct-response formatting that positions 
                your content as the definitive answer to your audience's most critical questions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Layer 3: AI Trust */}
      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-50 to-transparent opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="animate-fade-in-up">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-gradient-to-r from-purple-600 to-purple-700 w-16 h-16 rounded-2xl flex items-center justify-center hover:scale-110 transition-transform duration-300">
                  <Sparkles className="h-8 w-8 text-white hover:rotate-12 transition-transform duration-300" />
                </div>
                <div>
                  <div className="text-4xl font-bold text-gray-300">03</div>
                  <div className="text-sm text-gray-500">LAYER THREE</div>
                </div>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Building AI-Powered Trust
              </h2>
              <p className="text-xl text-purple-600 font-semibold mb-6">
                Generative Engine Optimization (GEO)
              </p>
              <p className="text-gray-700 leading-relaxed mb-8">
                This is the game-winning layer. Today's AI systems don't just rank pages—they synthesize 
                information from the most trustworthy, "citable" sources. Layer 3 translates your expertise 
                into the unambiguous language of machines.
              </p>
              <p className="text-gray-700 leading-relaxed mb-8">
                We implement an advanced technical framework that transforms your content into a 
                "verifiable source of truth." This allows Large Language Models like Google's Gemini, 
                OpenAI's ChatGPT, Perplexity, and Anthropic's Claude to trust, cite, and feature your content 
                as the authoritative answer.
              </p>
            </div>
            
            <div className="bg-purple-50 rounded-2xl p-8 hover:shadow-xl hover:scale-105 transition-all duration-500 animate-fade-in-up animation-delay-400">
              <h3 className="text-xl font-bold text-gray-900 mb-6">AI Trust Signals</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 hover:bg-white p-3 rounded-lg transition-colors duration-300 group">
                  <CheckCircle className="h-5 w-5 text-purple-600 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Advanced Schema Markup</h4>
                    <p className="text-gray-700 text-sm">Structured data that clearly identifies expertise and authority</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 hover:bg-white p-3 rounded-lg transition-colors duration-300 group">
                  <CheckCircle className="h-5 w-5 text-purple-600 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Verifiable Citations</h4>
                    <p className="text-gray-700 text-sm">Authoritative references and source attribution</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 hover:bg-white p-3 rounded-lg transition-colors duration-300 group">
                  <CheckCircle className="h-5 w-5 text-purple-600 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">E-E-A-T Optimization</h4>
                    <p className="text-gray-700 text-sm">Experience, Expertise, Authoritativeness, and Trustworthiness signals</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 hover:bg-white p-3 rounded-lg transition-colors duration-300 group">
                  <CheckCircle className="h-5 w-5 text-purple-600 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">AI-Readable Formatting</h4>
                    <p className="text-gray-700 text-sm">Content structure optimized for machine understanding</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Magnet Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 animate-gradient-x"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob"></div>
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-2000"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 animate-fade-in-up relative z-10">
            Get the Complete Diagnostic Checklist
          </h2>
          <p className="text-xl text-blue-100 mb-8 animate-fade-in-up animation-delay-200 relative z-10">
            Download my proprietary 7-Pillar "Gatekeeper" Diagnostic Checklist—the same framework 
            I use to assess every client's strategic potential.
          </p>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 mb-8 animate-fade-in-up animation-delay-400 relative z-10">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <Download className="h-8 w-8 text-white animate-bounce" />
              <span className="text-white font-semibold text-lg">Free Strategic Resource</span>
            </div>
            <p className="text-blue-100 mb-6">
              A beautifully designed, one-page PDF that gives you the complete diagnostic framework 
              to assess your content's foundational health and identify strategic opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center space-x-2 bg-white px-6 py-3 rounded-lg">
                <Mail className="h-5 w-5 text-gray-600" />
                <input 
                  type="email" 
                  placeholder="Enter your email address"
                  className="bg-transparent text-gray-900 placeholder-gray-500 outline-none flex-1 min-w-0"
                />
              </div>
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 hover:scale-105 transition-all duration-300 whitespace-nowrap">
                Download Checklist
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-100 to-transparent opacity-50"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 animate-fade-in-up relative z-10">
            Ready to Implement the Blueprint?
          </h2>
          <p className="text-xl text-gray-600 mb-8 animate-fade-in-up animation-delay-200 relative z-10">
            The framework is clear. The methodology is proven. Now it's time to see how these strategic 
            layers can transform your specific business challenges into competitive advantages.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400 relative z-10">
            <Link 
              to="/services"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-700 hover:scale-105 hover:shadow-lg transition-all duration-300 flex items-center justify-center group transform hover:-translate-y-1"
            >
              See My Services
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
            <button className="border border-gray-300 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 hover:border-blue-300 hover:shadow-md hover:scale-105 transition-all duration-300 transform hover:-translate-y-1">
              Book Diagnostic Call
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlueprintPage;