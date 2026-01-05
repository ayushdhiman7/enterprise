'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import Header from '@/components/Shared/Header'
import Footer from '@/components/Shared/Footer'
import PartnersScroll from '@/components/PartnersScroll'
import TestimonialsScroll from '@/components/TestimonialsScroll'
import { Shield, Zap, Code, BarChart3, Check, ArrowRight, Lock, TrendingUp, X, HelpCircle, Clock, CheckCircle2, Plus, Minus, Search, GitCompare } from 'lucide-react'

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll()
  
  const heroY = useTransform(scrollYProgress, [0, 0.6], [0, -150])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])
  
  // FAQ Accordion state
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)

  // Typing animation for the last word
  const words = ['scales', 'grows', 'performs', 'succeeds', 'thrives']
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const word = words[currentWordIndex]
    
    if (!isDeleting && currentText === word) {
      // Word is complete, wait then start deleting
      const pauseTimeout = setTimeout(() => setIsDeleting(true), 2000)
      return () => clearTimeout(pauseTimeout)
    }

    if (isDeleting && currentText === '') {
      // Word is deleted, move to next word
      setIsDeleting(false)
      setCurrentWordIndex((prev) => (prev + 1) % words.length)
      return
    }

    const timeout = setTimeout(() => {
      if (isDeleting) {
        setCurrentText((prev) => prev.slice(0, -1))
      } else {
        setCurrentText(word.slice(0, currentText.length + 1))
      }
    }, isDeleting ? 50 : 100)

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentWordIndex, words])

  return (
    <div className="bg-[#fffbf5] mb-0 pb-0 relative">
      {/* Background Video - Full Page */}
      <div className="fixed inset-0 w-full h-full z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/assets/hero-background.mp4" type="video/mp4" />
        </video>
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#fffbf5]/80 via-[#fffbf5]/60 to-[#54F7C8]/20"></div>
      </div>
      
      <div className="relative z-10">
      <Header />

      {/* Hero Section - Enhanced Design */}
      <section id="home" ref={heroRef} className="min-h-screen flex flex-col justify-center relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-5">
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#687aff]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#54F7C8]/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="w-full relative z-10 mt-20 md:mt-24">
          {/* Main Hero Content */}
          <motion.div
            style={{ y: heroY, opacity: heroOpacity }}
            className="w-full"
          >
            <div className="max-w-7xl mx-auto p-6 md:p-8 lg:p-12 pt-12 md:pt-16">
              {/* Hero Content - Centered */}
              <div className="max-w-4xl mx-auto">
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex justify-center mb-6"
                >
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#687aff]/10 to-[#54F7C8]/10 rounded-full px-4 py-2 border border-[#687aff]/20">
                    <Zap className="w-4 h-4 text-[#687aff]" />
                    <span className="text-sm font-medium text-gray-700">Enterprise-Grade Platform</span>
                  </div>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight text-gray-900 text-center mb-6 md:mb-8"
                >
                  Sweepstakes infrastructure that{' '}
                  <span className="inline-block min-w-[200px] md:min-w-[250px] whitespace-nowrap">
                    <span className="bg-gradient-to-r from-[#687aff] to-[#54F7C8] bg-clip-text text-transparent px-2 py-1 rounded-md">
                      {currentText || '\u00A0'}
                      <span className="animate-pulse text-[#687aff]">|</span>
                    </span>
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-lg md:text-xl lg:text-2xl text-gray-600 leading-relaxed max-w-3xl mx-auto text-center mb-8 md:mb-10"
                >
                  Enterprise-grade platform for social sweepstakes and gaming infrastructure. 
                  Trusted by leading brands for compliance, reliability, and scale.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 mb-8"
                >
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(84, 247, 200, 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#54F7C8] to-[#45e0b5] text-gray-900 rounded-xl font-semibold text-base md:text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Sign up for free
                    <ArrowRight className="inline-block ml-2 w-5 h-5" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05, backgroundColor: "#f9fafb" }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold text-base md:text-lg border-2 border-gray-200 hover:border-gray-300 shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    Is GammaSweep for me?
                  </motion.button>
                </motion.div>

                {/* Trust indicators */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="flex items-center justify-center gap-6 pt-4 text-sm text-gray-500"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#54F7C8]" />
                    <span>No credit card required</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-[#687aff]" />
                    <span>Enterprise security</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Logos - Scrolling like Liftoff */}
      <section id="partners">
        <PartnersScroll />
      </section>

      {/* Comparison Section - Traditional vs GammaSweep */}
      <section id="learn" className="py-16 md:py-24 px-4 md:px-6 bg-[#fffbf5]">
        <div className="max-w-7xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-6"
          >
            <div className="inline-flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2">
              <GitCompare className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">Comparison</span>
            </div>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gray-900">
              The Traditional Path is Broken
            </h2>
            <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
              Building a compliant sweepstakes casino from scratch is time-consuming, expensive, and fraught with regulatory risks.
            </p>
          </motion.div>

          {/* Comparison Cards */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {/* Traditional Development Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-[#fffbf5] rounded-2xl md:rounded-3xl p-6 md:p-8 border border-gray-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                  <HelpCircle className="w-5 h-5 text-gray-400" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">Traditional Development</h3>
              </div>

              <div className="mb-6">
                <div className="text-sm text-gray-600 mb-2">Development Timeline</div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                  <span className="text-red-500 font-semibold text-sm md:text-base whitespace-nowrap">12-18 Months</span>
                </div>
              </div>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">$500K-$2M upfront investment required</span>
                </li>
                <li className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">6-12 months for compliance certification</span>
                </li>
                <li className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Manual game integration and licensing</span>
                </li>
                <li className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Ongoing development team maintenance</span>
                </li>
              </ul>
            </motion.div>

            {/* GammaSweep Solution Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-[#fffbf5] rounded-2xl md:rounded-3xl p-6 md:p-8 border-2 border-[#687aff]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#687aff]/20 flex items-center justify-center">
                  <HelpCircle className="w-5 h-5 text-[#687aff]" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">GammaSweep Solution</h3>
              </div>

              <div className="mb-6">
                <div className="text-sm text-gray-600 mb-2">Launch Timeline</div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#687aff] rounded-full" style={{ width: '20%' }}></div>
                  </div>
                  <span className="text-[#687aff] font-semibold text-sm md:text-base whitespace-nowrap">4-6 Weeks</span>
                </div>
              </div>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#687aff] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Revenue share model - no upfront costs</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#687aff] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Pre-certified compliance framework</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#687aff] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">3000+ games ready to deploy instantly</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#687aff] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Fully managed platform and support</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section - Outseta style */}
      <section id="pricing" className="py-0 px-4 md:px-6 bg-[#fffbf5]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full"
        >
          <div className="bg-gray-900 rounded-2xl md:rounded-3xl relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-14 lg:py-16">
              <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
                {/* Left Side - Text and Button */}
                <div className="text-white relative z-10 text-center lg:text-left">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
                    Get started with <br className="hidden sm:block" />GammaSweep today
                  </h2>
                  <p className="text-base md:text-lg lg:text-xl text-gray-300 mb-6 md:mb-8 leading-relaxed">
                    Try GammaSweep free for 7 days—you'll have access to every feature. Cancel any time.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-[#54F7C8] text-gray-900 rounded-lg font-semibold text-base md:text-lg hover:bg-[#45e0b5] transition-colors"
                  >
                    Start your free trial
                  </motion.button>
                </div>

                {/* Right Side - Dashboard Screenshot with Logo - Hidden on mobile */}
                <div className="relative hidden lg:block">
                  {/* Background logo - subtle */}
                  <div className="absolute -right-20 -top-40 opacity-50 pointer-events-none">
                    <Image
                      src="/assets/gammasweep-logo.png"
                      alt="GammaSweep Logo"
                      width={600}
                      height={600}
                      className="object-contain rounded-3xl"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials">
        <TestimonialsScroll />
      </section>

      {/* FAQ Section */}
      <section id="support" className="py-16 md:py-24 px-4 md:px-6 bg-[#fffbf5]">
        <div className="max-w-7xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-6"
          >
            <div className="inline-flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2">
              <HelpCircle className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">FAQ</span>
            </div>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gray-900">
              Frequently Asked Questions
            </h2>
            <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
              Answers to common questions before you get started!
            </p>
          </motion.div>

          {/* FAQ Grid */}
          <div className="grid md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {/* Left Column */}
            <div className="space-y-4">
              {[
                {
                  question: 'Can I try GammaSweep before paying?',
                  answer: 'Yes! We offer a free 7-day trial with full access to all features. No credit card required to get started.',
                },
                {
                  question: 'Do you offer solutions for large organizations?',
                  answer: 'Absolutely! GammaSweep is designed to scale with organizations of all sizes. We offer enterprise plans with custom pricing and dedicated support.',
                },
                {
                  question: 'Can I migrate data from another tool into GammaSweep?',
                  answer: 'Yes, we provide migration assistance to help you seamlessly transfer your data from other platforms. Our team will guide you through the process.',
                },
               
                {
                  question: 'Does GammaSweep work offline?',
                  answer: 'GammaSweep is a cloud-based platform that requires an internet connection for real-time synchronization and updates.',
                },
                {
                  question: 'What payment methods do you accept?',
                  answer: 'We accept all major credit cards, bank transfers, and offer flexible payment terms for enterprise customers. All transactions are secure and encrypted.',
                },
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-[#fffbf5] rounded-xl border border-gray-200 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
                  >
                    <span className="text-gray-900 font-medium pr-4">{faq.question}</span>
                    <motion.div
                      animate={{ rotate: openFAQ === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {openFAQ === index ? (
                        <Minus className="w-5 h-5 text-gray-600 flex-shrink-0" />
                      ) : (
                        <Plus className="w-5 h-5 text-gray-600 flex-shrink-0" />
                      )}
                    </motion.div>
                  </button>
                  <motion.div
                    initial={false}
                    animate={{
                      height: openFAQ === index ? 'auto' : 0,
                      opacity: openFAQ === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4 text-gray-700">
                      {faq.answer}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              {[
                {
                  question: 'Is my team\'s data secure?',
                  answer: 'Yes, security is our top priority. We use enterprise-grade encryption, regular security audits, and comply with industry standards to protect your data.',
                },
                {
                  question: 'Is there a limit to how many members I can invite?',
                  answer: 'No hard limits! GammaSweep scales with your team. Higher-tier plans offer more features and support for larger teams.',
                },
                {
                  question: 'Can I customize GammaSweep with my own branding?',
                  answer: 'Yes! Our enterprise plans include white-label options and custom branding to match your organization\'s identity.',
                },
                {
                  question: 'Is GammaSweep GDPR compliant?',
                  answer: 'Yes, GammaSweep is fully GDPR compliant. We handle data according to EU regulations and provide tools to help you maintain compliance.',
                },
                {
                  question: 'Can\'t find what you\'re looking for?',
                  answer: null, // Special case - shows Contact Us button
                },
              ].map((faq, index) => {
                const actualIndex = index + 5 // Continue numbering from left column
                if (faq.answer === null) {
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: (index + 5) * 0.1 }}
                      className="bg-[#fffbf5] rounded-xl border border-gray-200 overflow-hidden"
                    >
                      <div style={{ padding: '0.6rem' }} className="px-6  flex items-center justify-between hover:bg-gray-50 transition-colors">
                        <span className="text-gray-900 font-medium pr-4">{faq.question}</span>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium\ hover:bg-gray-800 transition-colors flex-shrink-0"
                        >
                          Contact Us
                        </motion.button>
                      </div>
                    </motion.div>
                  )
                }
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (index + 5) * 0.1 }}
                    className="bg-[#fffbf5] rounded-xl border border-gray-200 overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFAQ(openFAQ === actualIndex ? null : actualIndex)}
                      className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
                    >
                      <span className="text-gray-900 font-medium pr-4">{faq.question}</span>
                      <motion.div
                        animate={{ rotate: openFAQ === actualIndex ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {openFAQ === actualIndex ? (
                          <Minus className="w-5 h-5 text-gray-600 flex-shrink-0" />
                        ) : (
                          <Plus className="w-5 h-5 text-gray-600 flex-shrink-0" />
                        )}
                      </motion.div>
                    </button>
                    <motion.div
                      initial={false}
                      animate={{
                        height: openFAQ === actualIndex ? 'auto' : 0,
                        opacity: openFAQ === actualIndex ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-4 text-gray-700">
                        {faq.answer}
                      </div>
                    </motion.div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      </div>
    </div>
  )
}