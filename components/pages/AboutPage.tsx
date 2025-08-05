'use client'

import React from 'react';
import { User, Award, BookOpen, Target, TrendingUp, Users } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Muhammad Babar
          </h1>
          <p className="text-xl text-blue-600 font-semibold mb-8">Strategic Architect of Modern Search</p>
          <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
            5+ years of experience architecting SEO strategies that position businesses as the definitive answer 
            in AI-powered search results through the proven 3-Layer Authority Framework.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">The Journey to Modern Search Mastery</h2>
            <p className="text-gray-700 mb-6">
              I've spent the last five years obsessing over one question: How do you become the definitive answer 
              in an AI-powered search landscape? The traditional SEO playbook wasn't designed for a world where 
              ChatGPT, Google's Gemini, and AI Overviews determine what users see.
            </p>
            <p className="text-gray-700 mb-6">
              Through working with B2B SaaS companies, tech startups, and established enterprises, I discovered 
              that the businesses winning in this new era aren't just ranking—they're being cited, referenced, 
              and positioned as the authoritative source across all search contexts.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Expertise & Specializations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Generative Engine Optimization",
                description: "Advanced GEO strategies for AI citation and featuring in ChatGPT, Claude, and Perplexity results"
              },
              {
                icon: BookOpen,
                title: "Answer Engine Optimization",
                description: "AEO methodologies for dominating featured snippets and AI Overview positions"
              },
              {
                icon: TrendingUp,
                title: "Strategic SEO Architecture",
                description: "Core SEO excellence with technical precision and performance optimization"
              }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                <item.icon className="h-12 w-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-700">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">My Philosophy</h2>
          <div className="bg-blue-50 border-l-4 border-blue-600 p-8 rounded-lg">
            <blockquote className="text-xl text-gray-800 italic mb-4">
              "The future belongs to those who position their expertise as the definitive answer—not those chasing algorithm updates."
            </blockquote>
            <p className="text-gray-700">
              I believe in building sustainable, future-proof search strategies that work regardless of how 
              AI systems evolve. My approach focuses on establishing genuine authority and expertise that 
              both humans and machines recognize as trustworthy.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;