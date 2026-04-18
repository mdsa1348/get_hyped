"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Mail, Flame } from "lucide-react"

export function CTASection() {
  return (
    <section id="contact" className="py-24 md:py-32 px-4 md:px-8 lg:px-12 relative">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          className="text-[clamp(2.5rem,8vw,6rem)] font-bold leading-[1.05] tracking-tight text-[#0A0A0A]"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {"Let's Get Hyped!"}
        </motion.h2>

        <motion.div
          className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Link
            href="mailto:info@gethyped.nl"
            className="inline-flex items-center gap-2 bg-white border border-[#E0DCD7] text-[#0A0A0A] px-6 py-4 rounded-full font-semibold text-base hover:shadow-md transition-all"
          >
            Mail ons direct
            <Mail className="w-5 h-5" />
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 bg-[#FF6B9D] text-white px-6 py-4 rounded-full font-semibold text-base hover:bg-[#FF5A8D] transition-colors"
          >
            Get Results
            <Flame className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>

      {/* Rotating Badge */}
      <motion.div
        className="absolute right-8 bottom-8 md:right-16 md:bottom-16"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
      >
        <div className="relative w-24 h-24 md:w-32 md:h-32">
          {/* Rotating Text */}
          <svg 
            viewBox="0 0 100 100" 
            className="w-full h-full animate-spin-slow"
          >
            <defs>
              <path
                id="circlePath"
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
              />
            </defs>
            <circle cx="50" cy="50" r="48" fill="#FF9FD6" />
            <text fill="#0A0A0A" fontSize="8" fontWeight="700" letterSpacing="3">
              <textPath href="#circlePath">
                GET HYPED • GET NOTICED • GET RESULTS •
              </textPath>
            </text>
          </svg>
          {/* Center Logo */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl md:text-3xl font-black text-[#0A0A0A]">GH</span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
