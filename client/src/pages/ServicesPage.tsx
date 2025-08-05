import React from 'react';
import { ArrowRight, AlertTriangle, Target, TrendingUp, Code, CheckCircle, Sparkles } from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      icon: AlertTriangle,
      title: "Diagnose Your Sudden Google Traffic Drop",
      subtitle: "Emergency Traffic Recovery & AI Overview Disruption Analysis",
      whoFor: "Established websites experiencing unexplained traffic drops of 30% or more",
      description: "When AI Overviews launched, many businesses lost significant organic traffic overnight. My forensic analysis identifies exactly why your traffic dropped and provides a clear recovery roadmap.",
      deliverables: [
        "Comprehensive traffic drop forensic analysis",
        "AI Overview impact assessment and competitor analysis",
        "Priority-ranked recovery action plan with timelines",
        "Schema markup audit and rich results optimization",
        "Emergency content strategy for immediate visibility recovery"
      ],
      ctaText: "Get Emergency Analysis",
      accentColor: "red"
    },
    {
      icon: Target,
      title: "Secure Your #1 Spot in AI Overviews",
      subtitle: "Generative Engine Optimization for AI Overview Dominance",
      whoFor: "B2B SaaS and tech companies ready to lead in AI-powered search results",
      description: "Transform your existing expert content into AI Overview magnets. My GEO methodology ensures your business becomes the primary source for AI-generated answers in your industry.",
      deliverables: [
        "Comprehensive GEO content audit and optimization strategy",
        "AI Overview keyword research and content mapping",
        "Expert content restructuring for maximum AI visibility",
        "Authority signals implementation and E-A-T enhancement",
        "Ongoing monitoring and optimization recommendations"
      ],
      ctaText: "Dominate AI Overviews",
      accentColor: "blue"
    },
    {
      icon: TrendingUp,
      title: "Develop Your Market-Leading SEO & GEO Roadmap",
      subtitle: "Strategic Intelligence for Market Leadership",
      whoFor: "Growth-focused companies seeking competitive advantages in search",
      description: "Uncover hidden opportunities where your competitors are vulnerable. I identify untapped content gaps and create a strategic roadmap to capture market-leading search positions.",
      deliverables: [
        "In-depth competitor content and technical SEO analysis",
        "Market opportunity mapping and keyword gap identification",
        "Strategic content calendar with high-impact topic priorities",
        "Technical SEO roadmap with implementation timelines",
        "AI Overview competitive positioning strategy"
      ],
      ctaText: "Outrank Competitors",
      accentColor: "green"
    },
    {
      icon: Code,
      title: "Maximize Visibility with Advanced Schema Markup",
      subtitle: "Technical Precision for Enhanced Search Visibility",
      whoFor: "Technical teams and agencies wanting to maximize SERP real estate",
      description: "Strategic schema implementation that goes beyond basic markup. I create comprehensive structured data strategies that enhance your content's visibility across all search result types.",
      deliverables: [
        "Custom schema markup strategy and implementation plan",
        "Rich results optimization for enhanced SERP presence",
        "FAQ, How-to, and Expert schema implementation",
        "Local business and organization markup (when applicable)",
        "Schema testing, validation, and performance monitoring setup"
      ],
      ctaText: "Enhance Rich Results",
      accentColor: "purple"
    }
  ];

  const getAccentColor = (color: string) => {
    const colors = {
      red: "text-red-600 bg-red-50 border-red-200",
      blue: "text-blue-600 bg-blue-50 border-blue-200",
      green: "text-green-600 bg-green-50 border-green-200",
      purple: "text-purple-600 bg-purple-50 border-purple-200"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const getButtonColor = (color: string) => {
    const colors = {
      red: "bg-red-600 hover:bg-red-700",
      blue: "bg-blue-600 hover:bg-blue-700",
      green: "bg-green-600 hover:bg-green-700",
      purple: "bg-purple-600 hover:bg-purple-700"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 animate-fade-in-up relative z-10">
            Strategic Engagements & Diagnostics
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed animate-fade-in-up animation-delay-200 relative z-10">
            My engagements are designed as focused solutions to specific, high-stakes business problems. 
            Each strategic partnership delivers measurable results through systematic implementation of 
            the 3-Layer Authority Framework.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-50 to-transparent opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16 relative z-10">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-8 lg:p-12 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-500 interactive-card animate-fade-in-up"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Service Header */}
                  <div className="lg:col-span-1">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl mb-6 hover:scale-110 transition-transform duration-300 ${getAccentColor(service.accentColor)}`}>
                      <service.icon className="h-8 w-8 hover:rotate-12 transition-transform duration-300" />
                    </div>
                    <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors duration-300">
                      {service.title}
                    </h2>
                    <p className="text-lg text-gray-600 mb-6">
                      {service.subtitle}
                    </p>
                    <button className={`w-full lg:w-auto px-8 py-3 rounded-lg text-white font-semibold transition-all duration-300 flex items-center justify-center group hover:scale-105 hover:shadow-lg transform hover:-translate-y-1 ${getButtonColor(service.accentColor)}`}>
                      Book Diagnostic Call
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                      <Sparkles className="ml-1 h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </button>
                  </div>

                  {/* Service Details */}
                  <div className="lg:col-span-2 space-y-8">
                    {/* Who is this for */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Who is this for?</h3>
                      <p className="text-gray-700 bg-gray-50 p-4 rounded-lg border-l-4 border-gray-300 hover:bg-gray-100 transition-colors duration-300">
                        {service.whoFor}
                      </p>
                    </div>

                    {/* Description */}
                    <div>
                      <p className="text-gray-700 leading-relaxed mb-6">
                        {service.description}
                      </p>
                    </div>

                    {/* Deliverables */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">What you'll receive:</h3>
                      <ul className="space-y-3">
                        {service.deliverables.map((deliverable, idx) => (
                          <li key={idx} className="flex items-start space-x-3 hover:bg-gray-50 p-2 rounded-lg transition-colors duration-300 group">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                            <span className="text-gray-700">{deliverable}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-blue-900 animate-gradient-x"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl opacity-5 animate-blob"></div>
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-5 animate-blob animation-delay-2000"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 animate-fade-in-up relative z-10">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-xl text-gray-300 mb-8 animate-fade-in-up animation-delay-200 relative z-10">
            Book a free discovery call to discuss your specific challenges and get personalized recommendations.
          </p>
          <button className="bg-blue-600 text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 hover:scale-110 hover:shadow-2xl transition-all duration-300 shadow-lg animate-fade-in-up animation-delay-400 relative z-10 group transform hover:-translate-y-1">
            Schedule Free Consultation
            <Sparkles className="inline-block ml-2 h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
          <p className="text-gray-400 mt-4 text-sm animate-fade-in-up animation-delay-600 relative z-10">
            30-minute strategy session • No sales pitch • Actionable insights guaranteed
          </p>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;