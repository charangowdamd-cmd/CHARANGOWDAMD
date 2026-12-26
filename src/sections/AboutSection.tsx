import { motion } from 'framer-motion'
import { ABOUT_PARAGRAPHS } from '../data/portfolio'

interface AboutSectionProps {
  reducedMotion: boolean
}

export function AboutSection({ reducedMotion }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center py-28 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left column intentionally open for the opened Engineering Core */}
        <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />

        <div className="lg:col-span-7 bg-[#0E1012]/75 md:bg-[#0E1012]/65 backdrop-blur-xs border border-[#2A2F34]/80 p-7 md:p-11">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#3DF58A] mb-3">
            01 // About
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#F2F4F5] mb-8">
            Under the hood.
          </h2>

          <div className="space-y-6">
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="text-base md:text-lg text-[#B8BEC4] leading-relaxed"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
