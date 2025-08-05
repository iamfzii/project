'use client'

import React from 'react'
import Link from 'next/link'
import { Target, Mail, Linkedin, Twitter } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Target className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">Strategic Architect</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Architecting the comprehensive strategy that makes you the definitive source in AI-powered search results.
            </p>
            <div className="flex space-x-4">
              <a href="mailto:contact@strategic-architect-seo.com" className="text-gray-400 hover:text-white transition-colors" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com/in/muhammad-babar-seo" className="text-gray-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://twitter.com/strategicarchitect" className="text-gray-400 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Strategic Engagements</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/services" className="hover:text-white transition-colors">Diagnostic Analysis</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">3-Layer Implementation</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Competitor Gap Analysis</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Schema Markup</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Get Started</h3>
            <ul className="space-y-2 text-gray-300">
              <li><button className="hover:text-white transition-colors">Book Diagnostic Call</button></li>
              <li><Link href="/case-studies" className="hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Me</Link></li>
              <li><Link href="/blueprint" className="hover:text-white transition-colors">The Blueprint</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Muhammad Babar - Strategic Architect of Modern Search. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer