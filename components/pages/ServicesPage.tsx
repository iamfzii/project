'use client'

import React from 'react';
import { AlertTriangle, Target, BarChart, Settings, CheckCircle, ArrowRight } from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      id: 1,
      icon: AlertTriangle,
      title: "Traffic Drop Emergency Diagnosis",
      subtitle: "Immediate Analysis & Recovery",
      description: "Rapid diagnosis and strategic recovery plan for sudden Google traffic drops, algorithm impacts, or ranking losses.",
      features: [
        "48-hour comprehensive site audit",
        "Algorithm impact assessment", 
        "Technical issue identification",
        "Immediate recovery roadmap",
        "Priority action items"
      ],
      timeline: "48-72 hours",
      deliverable: "Emergency Recovery Blueprint"
    },
    {
      id: 2,
      icon: Target,
      title: "AI Overview Optimization Implementation",
      subtitle: "GEO Strategy Development",
      description: "Complete GEO implementation to dominate AI Overview positions and become the cited authority in your industry.",
      features: [
        "AI Overview gap analysis",
        "GEO content restructuring",
        "Advanced schema markup",
        "Authority signal optimization",
        "Performance tracking setup"
      ],
      timeline: "4-6 weeks",
      deliverable: "GEO Implementation Guide"
    },
    {
      id: 3,
      title: "Complete 3-Layer Authority Development",
      subtitle: "Strategic Roadmap & Implementation",
      description: "Full implementation of the 3-Layer Authority Framework for long-term search dominance across all contexts.",
      features: [
        "Layer 1: Core SEO excellence audit",
        "Layer 2: AEO content optimization", 
        "Layer 3: GEO authority establishment",
        "Competitive advantage analysis",
        "6-month strategic roadmap"
      ],
      timeline: "8-12 weeks",
      deliverable: "Complete Authority Framework"
    },
    {
      id: 4,
      icon: BarChart,
      title: "Advanced Schema & Technical Precision",
      subtitle: "Technical SEO Excellence",
      description: "Advanced technical implementation for enhanced AI understanding and search engine comprehension.",
      features: [
        "Custom schema markup development",
        "Technical performance optimization",
        "Core Web Vitals enhancement",
        "Mobile-first optimization",
        "International SEO setup"
      ],
      timeline: "3-4 weeks", 
      deliverable: "Technical Excellence Report"
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Strategic SEO Services
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Comprehensive SEO solutions designed to establish your authority and dominance 
            in AI-powered search results through proven methodologies.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <div className="flex items-center space-x-4 mb-6">
                  {service.icon && <service.icon className="h-12 w-12 text-blue-600" />}
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                    <p className="text-blue-600 font-semibold">{service.subtitle}</p>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-6">{service.description}</p>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">What's Included:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex justify-between items-center text-sm text-gray-600 mb-6">
                  <span><strong>Timeline:</strong> {service.timeline}</span>
                  <span><strong>Deliverable:</strong> {service.deliverable}</span>
                </div>
                
                <button className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 hover:scale-105 transition-all duration-300 flex items-center justify-center group">
                  Discuss This Service
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Dominate AI-Powered Search?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Let's discuss which strategic approach is the right fit for your business goals.
          </p>
          <button className="bg-blue-600 text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 hover:scale-105 transition-all duration-300">
            Book Your Strategic Consultation
          </button>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;