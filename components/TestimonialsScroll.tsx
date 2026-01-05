'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const testimonials = [
  {
    quote: "GammaSweep replaced three different tools we were juggling. Now our sweepstakes, compliance, and analytics actually live in one place, my team loves it.",
    name: "Jaden Kings",
    role: "Founder, Kingsly",
    avatar: "https://i.pravatar.cc/150?img=1"
  },
  {
    quote: "Onboarding was effortless. I invited my team and within minutes we were running compliant campaigns like we'd been using it for months.",
    name: "John Doe",
    role: "Project Manager, Triqa",
    avatar: "https://i.pravatar.cc/150?img=2"
  },
  {
    quote: "The API integrations are a game changer. We didn't have to change our workflow GammaSweep just made it flow better for the team.",
    name: "Leila Mall",
    role: "Marketing Director, Bank",
    avatar: "https://i.pravatar.cc/150?img=3"
  },
  {
    quote: "Our productivity jumped because GammaSweep brings all our tools into one place. No more hopping around tabs.",
    name: "Omar Stefan",
    role: "Project Manager, Triqa",
    avatar: "https://i.pravatar.cc/150?img=4"
  },
  {
    quote: "Finally, a platform that doesn't overwhelm my team. GammaSweep just works, clean, fast, and reliable.",
    name: "Maya Stone",
    role: "Founder, Triqa",
    avatar: "https://i.pravatar.cc/150?img=5"
  },
  {
    quote: "Before GammaSweep, compliance issues slipped through the cracks. Now every campaign has proper safeguards and nothing gets lost.",
    name: "Drina May",
    role: "Design Lead, Hopkin",
    avatar: "https://i.pravatar.cc/150?img=6"
  },
]

export default function TestimonialsScroll() {
  // Duplicate testimonials multiple times for seamless scrolling
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials]

  // Calculate scroll distance (height of one set of testimonials)
  // Approximate: 6 testimonials / 3 columns = 2 rows, each card ~250px height + gap
  const scrollDistance = (testimonials.length / 3) * 280

  return (
    <section className="py-24 px-6 bg-[#fffbf5]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full mb-6">
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="text-sm font-medium text-gray-700">Success Stories</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Why Teams Love Working <br className="hidden md:block" />With GammaSweep
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real feedback from teams who simplified their workflow with GammaSweep.
          </p>
        </motion.div>

        {/* Auto-scrolling testimonials grid */}
        <div className="relative overflow-hidden h-[600px]">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            animate={{
              y: [0, -scrollDistance],
            }}
            transition={{
              y: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25,
                ease: "linear",
              },
            }}
          >
            {duplicatedTestimonials.map((testimonial, index) => (
              <div
                key={`${testimonial.name}-${index}`}
                className="bg-white rounded-2xl p-6 border border-gray-200"
              >
                <p className="text-gray-700 text-base leading-relaxed mb-6">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
          
          {/* Gradient overlays for fade effect */}
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#fffbf5] to-transparent z-10 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#fffbf5] to-transparent z-10 pointer-events-none" />
        </div>
      </div>
    </section>
  )
}
