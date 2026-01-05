'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const partnerLogos = [
  'alea.webp',
//   'approvely.svg',
  'aws.png',
  'chargebacks911.svg',
//   'customerio.svg',
  'Finix.png',
  'geocomply.png',
  'hacksaw.png',
  'iconic21.svg',
//   'intercom.jpg',
  'justtai.svg',
  'logo-paysafe.svg',
  'optimove.png',
//   'pragmatic play.png',
  'scaleo.svg',
  'seon-full-1.svg',
//   'Shufti pro.webp',
  'signature-payments-logo_main.svg',
  'smartico-logo.webp',
  'sumsub.png',
  'Worldpay_logo_c_rgb.svg',
  'xtremepush-logo-website.svg',
  'zocket.svg',
]

export default function PartnersScroll() {
  // Divide logos into 3 groups for 3 rows
  const logosPerRow = Math.ceil(partnerLogos.length / 3)
  const row1Logos = partnerLogos.slice(0, logosPerRow)
  const row2Logos = partnerLogos.slice(logosPerRow, logosPerRow * 2)
  const row3Logos = partnerLogos.slice(logosPerRow * 2)

  // Duplicate logos for seamless scrolling
  const duplicateLogos = (logos: string[], times: number = 2) => {
    return Array(times).fill(logos).flat()
  }

  // Calculate scroll width (approximate: logo width + gap)
  const scrollWidth = logosPerRow * 176

  return (
    <section className="py-20 bg-[#fffbf5] w-full">
      <div className="w-full px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Exceptional leaders are using <br className="hidden md:block" />GammaSweep to connect.
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Leaders using GammaSweep have built teams at hyper-growth companies and are connecting the best people in their networks.
          </p>
        </motion.div>

        {/* Row 1 - Scrolls Left */}
        <div className="relative overflow-hidden mb-6">
          <motion.div
            className="flex gap-12 items-center"
            animate={{
              x: [0, -scrollWidth],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 50,
                ease: "linear",
              },
            }}
            style={{ width: 'max-content' }}
          >
            {duplicateLogos(row1Logos, 3).map((logo, index) => (
              <div
                key={`row1-${logo}-${index}`}
                className="flex-shrink-0 flex items-center justify-center h-12 w-32"
              >
                <div className="relative w-28 h-10 opacity-100 hover:opacity-80 transition-opacity grayscale">
                  <Image
                    src={`/partners/${logo}`}
                    alt={logo.replace(/\.(webp|svg|png|jpg)$/, '').replace(/\s+/g, ' ')}
                    fill
                    className="object-contain"
                    sizes="112px"
                    unoptimized={logo.endsWith('.svg')}
                  />
                </div>
              </div>
            ))}
          </motion.div>
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#fffbf5] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#fffbf5] to-transparent z-10 pointer-events-none" />
        </div>

        {/* Row 2 - Scrolls Right */}
        <div className="relative overflow-hidden mb-6">
          <motion.div
            className="flex gap-12 items-center"
            animate={{
              x: [-scrollWidth, 0],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 50,
                ease: "linear",
              },
            }}
            style={{ width: 'max-content' }}
          >
            {duplicateLogos(row2Logos, 3).map((logo, index) => (
              <div
                key={`row2-${logo}-${index}`}
                className="flex-shrink-0 flex items-center justify-center h-12 w-32"
              >
                <div className="relative w-28 h-10 opacity-100 hover:opacity-80 transition-opacity grayscale">
                  <Image
                    src={`/partners/${logo}`}
                    alt={logo.replace(/\.(webp|svg|png|jpg)$/, '').replace(/\s+/g, ' ')}
                    fill
                    className="object-contain"
                    sizes="112px"
                    unoptimized={logo.endsWith('.svg')}
                  />
                </div>
              </div>
            ))}
          </motion.div>
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#fffbf5] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#fffbf5] to-transparent z-10 pointer-events-none" />
        </div>

        {/* Row 3 - Scrolls Left */}
        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-12 items-center"
            animate={{
              x: [0, -scrollWidth],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 50,
                ease: "linear",
              },
            }}
            style={{ width: 'max-content' }}
          >
            {duplicateLogos(row3Logos, 3).map((logo, index) => (
              <div
                key={`row3-${logo}-${index}`}
                className="flex-shrink-0 flex items-center justify-center h-12 w-32"
              >
                <div className="relative w-28 h-10 opacity-100 hover:opacity-80 transition-opacity grayscale">
                  <Image
                    src={`/partners/${logo}`}
                    alt={logo.replace(/\.(webp|svg|png|jpg)$/, '').replace(/\s+/g, ' ')}
                    fill
                    className="object-contain"
                    sizes="112px"
                    unoptimized={logo.endsWith('.svg')}
                  />
                </div>
              </div>
            ))}
          </motion.div>
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#fffbf5] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#fffbf5] to-transparent z-10 pointer-events-none" />
        </div>
      </div>
    </section>
  )
}