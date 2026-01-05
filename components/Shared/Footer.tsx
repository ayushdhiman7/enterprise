'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Twitter, Instagram, Linkedin, Facebook, Mail } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="bg-[#fffbf5] border-t border-gray-200 relative overflow-hidden pt-10">
      {/* Background GAMMASWEEP text - Coming out of bottom, clipped at screen */}
      <div className="absolute bottom-0 left-0 right-0 hidden md:flex items-end justify-center pointer-events-none" style={{ 
        maskImage: 'linear-gradient(to bottom, black 0%, black 85%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 85%, transparent 100%)'
      }}>
        <span className="w-full text-center text-[120px] md:text-[180px] lg:text-[260px] font-bold select-none leading-none opacity-55 translate-y-[15%]">
          <span className="text-[#687aff]">GAMMA</span>
          <span className="text-[#54F7C8]">SWEEP</span>
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 lg:py-24 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 md:gap-12 mb-12">
          {/* Left Column - Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Image
                src="/logos/Primary-logo-color.png"
                alt="GammaSweep"
                width={140}
                height={40}
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-base text-gray-700 leading-relaxed mb-6 max-w-sm">
              Enterprise-grade platform for social sweepstakes and gaming infrastructure. Trusted by leading brands for compliance, reliability, and scale.
            </p>
            
            {/* Social Media */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4 text-sm">Follow Us</h4>
              <div className="flex items-center gap-3">
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 text-gray-600 hover:bg-[#687aff] hover:text-white transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 text-gray-600 hover:bg-[#687aff] hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 text-gray-600 hover:bg-[#687aff] hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 text-gray-600 hover:bg-[#687aff] hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </motion.a>
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-6 text-base">Product</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  Integrations
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  Demo
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  API Documentation
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-6 text-base">Company</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  Customers
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  Partners
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-6 text-base">Resources</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  Community
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  Support
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  Status
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-6 text-base">Legal</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#687aff] transition-colors">
                  Compliance
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-sm text-gray-600">
              © {new Date().getFullYear()} GammaSweep. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-600">
              <Link href="#" className="hover:text-[#687aff] transition-colors">
                Security
              </Link>
              <Link href="#" className="hover:text-[#687aff] transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}