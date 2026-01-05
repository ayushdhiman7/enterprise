'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const headerHeight = 100 // Account for fixed header
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
    setIsMenuOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-4 left-0 right-0 z-50 flex justify-center"
    >
      <div className="w-full max-w-7xl px-4">
        <nav className="bg-white/70 backdrop-blur-xl backdrop-saturate-150 rounded-2xl shadow-lg border border-white/20 px-6 py-4 flex items-center">
          {/* Logo */}
          <button 
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2 flex-shrink-0"
          >
            <Image
              src="/assets/short-logo-color.png"
              alt="GammaSweep"
              width={40}
              height={40}
              className="w-full"
              priority
            />
          </button>

          {/* Navigation Links - Centered - Desktop Only */}
          <div className="hidden md:flex items-center gap-6 mx-auto">
            <button 
              onClick={() => scrollToSection('learn')}
              className="flex items-center gap-1 text-gray-700 hover:text-gray-900 transition-colors text-sm font-medium"
            >
              Learn
              <ChevronDown className="w-4 h-4" />
            </button>
            <button 
              onClick={() => scrollToSection('home')}
              className="flex items-center gap-1 text-gray-700 hover:text-gray-900 transition-colors text-sm font-medium"
            >
              Product
              <ChevronDown className="w-4 h-4" />
            </button>
            <button 
              onClick={() => scrollToSection('pricing')}
              className="text-gray-700 hover:text-gray-900 transition-colors text-sm font-medium"
            >
              Pricing
            </button>
            <button 
              onClick={() => scrollToSection('support')}
              className="flex items-center gap-1 text-gray-700 hover:text-gray-900 transition-colors text-sm font-medium"
            >
              Support
              <ChevronDown className="w-4 h-4" />
            </button>
            <button 
              onClick={() => scrollToSection('partners')}
              className="text-gray-700 hover:text-gray-900 transition-colors text-sm font-medium"
            >
              Partners
            </button>
            <button 
              onClick={() => scrollToSection('testimonials')}
              className="text-gray-700 hover:text-gray-900 transition-colors text-sm font-medium"
            >
              Testimonials
            </button>
          </div>

          {/* Action Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-3 flex-shrink-0 ml-auto">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-4 py-2 bg-[#f5f1e8] text-gray-900 rounded-lg text-sm font-medium hover:bg-[#ebe6d9] transition-colors"
            >
              Log in
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-4 py-2 bg-[#54F7C8] text-black rounded-lg text-sm font-medium hover:bg-[#45e0b5] transition-colors"
            >
              Sign up
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden ml-auto p-2 text-gray-700 hover:text-gray-900 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Offcanvas Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMenuOpen(false)}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
              />
              
              {/* Menu Panel */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.3 }}
                className="fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-50 md:hidden overflow-y-auto"
              >
                <div className="p-6">
                  {/* Close Button */}
                  <div className="flex justify-between items-center mb-8">
                    <Image
                      src="/assets/short-logo-color.png"
                      alt="GammaSweep"
                      width={40}
                      height={40}
                      className="w-14 h-7"
                    />
                    <button
                      onClick={() => setIsMenuOpen(false)}
                      className="p-2 text-gray-700 hover:text-gray-900 transition-colors"
                      aria-label="Close menu"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Mobile Navigation Links */}
                  <div className="flex flex-col gap-4 mb-8">
                    <button
                      onClick={() => scrollToSection('learn')}
                      className="flex items-center justify-between text-gray-700 hover:text-gray-900 transition-colors text-base font-medium py-2 text-left"
                    >
                      <span>Learn</span>
                      <ChevronDown className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => scrollToSection('home')}
                      className="flex items-center justify-between text-gray-700 hover:text-gray-900 transition-colors text-base font-medium py-2 text-left"
                    >
                      <span>Product</span>
                      <ChevronDown className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => scrollToSection('pricing')}
                      className="text-gray-700 hover:text-gray-900 transition-colors text-base font-medium py-2 text-left"
                    >
                      Pricing
                    </button>
                    <button
                      onClick={() => scrollToSection('support')}
                      className="flex items-center justify-between text-gray-700 hover:text-gray-900 transition-colors text-base font-medium py-2 text-left"
                    >
                      <span>Support</span>
                      <ChevronDown className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => scrollToSection('partners')}
                      className="text-gray-700 hover:text-gray-900 transition-colors text-base font-medium py-2 text-left"
                    >
                      Partners
                    </button>
                    <button
                      onClick={() => scrollToSection('testimonials')}
                      className="text-gray-700 hover:text-gray-900 transition-colors text-base font-medium py-2 text-left"
                    >
                      Testimonials
                    </button>
                  </div>

                  {/* Mobile Action Buttons */}
                  <div className="flex flex-col gap-3 pt-4 border-t border-gray-200">
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full px-4 py-3 bg-[#f5f1e8] text-gray-900 rounded-lg text-sm font-medium hover:bg-[#ebe6d9] transition-colors"
                    >
                      Log in
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full px-4 py-3 bg-[#54F7C8] text-black rounded-lg text-sm font-medium hover:bg-[#45e0b5] transition-colors"
                    >
                      Sign up
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
