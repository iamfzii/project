import React from 'react';
import { TrendingUp, Target, AlertTriangle, BarChart3, Search, Users, Zap, Shield, Award, Globe } from 'lucide-react';

const CaseStudiesPage: React.FC = () => {
  const caseStudies = [
    {
      id: 1,
      primaryMetric: "+156%",
      primaryLabel: "Traffic Recovery",
      primaryColor: "bg-blue-500",
      title: "Reclaiming AI Overview Traffic for a B2B SaaS Leader",
      description: "A major B2B SaaS company lost 40% of organic traffic when AI Overviews launched. Through strategic GEO implementation and content restructuring, we achieved 156% traffic recovery and secured positioning in 85% of relevant AI Overview results.",
      secondaryMetrics: [
        { value: "85%", label: "AI Overview Features", color: "text-blue-600" },
        { value: "3x", label: "Authority Score", color: "text-blue-600" }
      ],
      tags: ["GEO", "Traffic Recovery", "AI Overviews"],
      icon: TrendingUp,
      timeline: "8 Week Timeline"
    },
    {
      id: 2,
      primaryMetric: "+240%",
      primaryLabel: "Topical Authority",
      primaryColor: "bg-green-500",
      title: "Resolving Keyword Cannibalization for a Tech Publication",
      description: "A leading tech publication faced severe keyword cannibalization issues affecting their search authority. My strategic content audit and restructuring strategy eliminated conflicts and boosted topical authority by 240%.",
      secondaryMetrics: [
        { value: "67%", label: "Cannibalization Resolved", color: "text-green-600" },
        { value: "4.2x", label: "Page Authority", color: "text-green-600" }
      ],
      tags: ["Content Strategy", "E-A-T Audit", "Technical SEO"],
      icon: Target,
      timeline: "12 Week Timeline"
    },
    {
      id: 3,
      primaryMetric: "95%",
      primaryLabel: "Traffic Recovery",
      primaryColor: "bg-red-500",
      title: "Diagnosing a 50% Traffic Drop for an E-commerce Site",
      description: "An established e-commerce platform experienced a mysterious 50% traffic drop overnight. My forensic analysis identified AI Overview disruption patterns and implemented a recovery strategy that restored visibility within 8 weeks.",
      secondaryMetrics: [
        { value: "Week 2", label: "25% Recovery", color: "text-red-600" },
        { value: "Week 8", label: "100% Recovery", color: "text-green-600" }
      ],
      tags: ["Traffic Diagnosis", "Emergency Recovery", "Schema Optimization"],
      icon: AlertTriangle,
      timeline: "Full Traffic Recovery in 8 Weeks",
      hasProgressBar: true,
      progressSteps: [
        { week: "Week 2", progress: 25, color: "bg-red-500" },
        { week: "Week 4", progress: 50, color: "bg-yellow-500" },
        { week: "Week 8", progress: 100, color: "bg-green-500" }
      ]
    },
    {
      id: 4,
      primaryMetric: "+320%",
      primaryLabel: "Featured Snippets",
      primaryColor: "bg-purple-500",
      title: "Dominating Voice Search for a Healthcare Provider",
      description: "A regional healthcare provider wanted to capture voice search queries. Through strategic FAQ implementation and answer-first content restructuring, we secured 320% more featured snippets and dominated local health queries.",
      secondaryMetrics: [
        { value: "78%", label: "Voice Query Capture", color: "text-purple-600" },
        { value: "5.1x", label: "Local Authority", color: "text-purple-600" }
      ],
      tags: ["Voice Search", "Local SEO", "Healthcare"],
      icon: BarChart3,
      timeline: "6 Week Timeline"
    },
    {
      id: 5,
      primaryMetric: "+180%",
      primaryLabel: "Organic Visibility",
      primaryColor: "bg-indigo-500",
      title: "Technical SEO Overhaul for a SaaS Startup",
      description: "A fast-growing SaaS startup had fundamental technical issues preventing growth. Complete technical audit and implementation of Core Web Vitals optimization resulted in 180% organic visibility increase.",
      secondaryMetrics: [
        { value: "92%", label: "Core Web Vitals Pass", color: "text-indigo-600" },
        { value: "2.8x", label: "Crawl Efficiency", color: "text-indigo-600" }
      ],
      tags: ["Technical SEO", "Core Web Vitals", "SaaS"],
      icon: Search,
      timeline: "10 Week Timeline"
    },
    {
      id: 6,
      primaryMetric: "+275%",
      primaryLabel: "Brand Mentions",
      primaryColor: "bg-teal-500",
      title: "Building E-A-T Authority for a Financial Services Firm",
      description: "A financial advisory firm needed to establish expertise signals for YMYL content. Strategic E-A-T implementation and authority building campaigns resulted in 275% increase in brand mentions and citations.",
      secondaryMetrics: [
        { value: "89%", label: "Expert Citations", color: "text-teal-600" },
        { value: "4.7x", label: "Trust Signals", color: "text-teal-600" }
      ],
      tags: ["E-A-T", "YMYL", "Authority Building"],
      icon: Users,
      timeline: "14 Week Timeline"
    },
    {
      id: 7,
      primaryMetric: "+195%",
      primaryLabel: "AI Overview Appearances",
      primaryColor: "bg-orange-500",
      title: "GEO Implementation for a B2B Manufacturing Company",
      description: "A manufacturing company was invisible in AI-powered search results. Complete GEO strategy implementation with structured data optimization led to 195% increase in AI Overview appearances.",
      secondaryMetrics: [
        { value: "73%", label: "Industry Queries Captured", color: "text-orange-600" },
        { value: "3.4x", label: "Technical Authority", color: "text-orange-600" }
      ],
      tags: ["GEO", "Manufacturing", "B2B"],
      icon: Zap,
      timeline: "12 Week Timeline"
    },
    {
      id: 8,
      primaryMetric: "+225%",
      primaryLabel: "International Traffic",
      primaryColor: "bg-pink-500",
      title: "Global SEO Strategy for an E-learning Platform",
      description: "An e-learning platform needed international expansion. Comprehensive hreflang implementation and localized content strategy resulted in 225% international organic traffic growth across 12 markets.",
      secondaryMetrics: [
        { value: "12", label: "Markets Optimized", color: "text-pink-600" },
        { value: "6.2x", label: "Global Visibility", color: "text-pink-600" }
      ],
      tags: ["International SEO", "Hreflang", "E-learning"],
      icon: Globe,
      timeline: "16 Week Timeline"
    },
    {
      id: 9,
      primaryMetric: "+165%",
      primaryLabel: "Conversion Rate",
      primaryColor: "bg-cyan-500",
      title: "Content Strategy Optimization for a Legal Firm",
      description: "A law firm's content wasn't converting visitors to leads. Strategic content restructuring with clear CTAs and trust signals improved conversion rates by 165% while maintaining SEO performance.",
      secondaryMetrics: [
        { value: "84%", label: "Content Engagement", color: "text-cyan-600" },
        { value: "2.9x", label: "Lead Quality", color: "text-cyan-600" }
      ],
      tags: ["Content Strategy", "Conversion Optimization", "Legal"],
      icon: Shield,
      timeline: "8 Week Timeline"
    },
    {
      id: 10,
      primaryMetric: "+290%",
      primaryLabel: "Schema Rich Results",
      primaryColor: "bg-emerald-500",
      title: "Advanced Schema Implementation for a Recipe Platform",
      description: "A recipe platform wanted to dominate food-related searches. Advanced schema markup implementation with recipe, review, and FAQ schemas resulted in 290% increase in rich results appearances.",
      secondaryMetrics: [
        { value: "91%", label: "Recipe Rich Results", color: "text-emerald-600" },
        { value: "5.8x", label: "SERP Real Estate", color: "text-emerald-600" }
      ],
      tags: ["Schema Markup", "Rich Results", "Food & Recipe"],
      icon: Award,
      timeline: "6 Week Timeline"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 animate-fade-in-up">
            Proven Results in the New Era of Search
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed animate-fade-in-up animation-delay-200">
            My data-driven approach consistently delivers measurable outcomes for businesses 
            navigating the complexities of AI-powered search. Each case study represents a strategic 
            victory in the evolving digital landscape.
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((study, index) => {
              const Icon = study.icon;
              return (
                <div
                  key={study.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group hover:scale-105 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Header with Primary Metric */}
                  <div className={`${study.primaryColor} p-6 text-white relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                    <div className="flex items-center justify-between relative z-10">
                      <div>
                        <div className="text-3xl lg:text-4xl font-bold mb-1 group-hover:scale-110 transition-transform duration-300">
                          {study.primaryMetric}
                        </div>
                        <div className="text-lg font-medium opacity-90">
                          {study.primaryLabel}
                        </div>
                        <div className="text-sm opacity-75 mt-1">
                          Primary Metric
                        </div>
                      </div>
                      <div className="bg-white/20 p-3 rounded-xl group-hover:rotate-12 transition-transform duration-300">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                      {study.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {study.description}
                    </p>

                    {/* Secondary Metrics */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {study.secondaryMetrics.map((metric, idx) => (
                        <div key={idx} className="text-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300">
                          <div className={`text-2xl font-bold ${metric.color} group-hover:scale-110 transition-transform duration-300`}>
                            {metric.value}
                          </div>
                          <div className="text-sm text-gray-600 font-medium">
                            {metric.label}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {idx === 0 ? "Secondary Impact" : "Additional Gain"}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Progress Bar for Traffic Recovery Case */}
                    {study.hasProgressBar && study.progressSteps && (
                      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-3">Recovery Timeline</h4>
                        <div className="space-y-3">
                          {study.progressSteps.map((step, idx) => (
                            <div key={idx} className="flex items-center space-x-3">
                              <span className="text-sm font-medium text-gray-600 w-16">
                                {step.week}
                              </span>
                              <div className="flex-1 bg-gray-200 rounded-full h-2">
                                <div 
                                  className={`${step.color} h-2 rounded-full transition-all duration-1000 animate-progress-bar`}
                                  style={{ width: `${step.progress}%` }}
                                ></div>
                              </div>
                              <span className="text-sm font-bold text-gray-700 w-12">
                                {step.progress}%
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {study.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-3 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-full hover:bg-blue-100 transition-colors duration-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Timeline */}
                    <div className="text-sm text-gray-500 mb-4 font-medium">
                      {study.timeline}
                    </div>

                    {/* CTA Button */}
                    <button className="w-full bg-gray-900 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-600 transition-all duration-300 group-hover:scale-105">
                      Read Full Case Study →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 animate-gradient-x"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob"></div>
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-2000"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 animate-fade-in-up">
            Ready to Write Your Success Story?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed animate-fade-in-up animation-delay-200">
            Every case study started with a strategic discovery call. Let's discuss how these proven 
            methodologies can transform your search performance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-bold hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-lg">
              Book Strategy Session
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 hover:scale-105 transition-all duration-300">
              View All Services
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesPage;