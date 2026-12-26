import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { CONTACT_DATA } from '../data/portfolio'
import { Magnetic } from '../cursor/Magnetic'

interface ContactSectionProps {
  reducedMotion: boolean
  magneticEnabled: boolean
}

export function ContactSection({ reducedMotion, magneticEnabled }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative min-h-[85vh] flex flex-col justify-between py-28 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto w-full my-auto">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center bg-[#0E1012]/80 backdrop-blur-xs border border-[#2A2F34] p-8 md:p-14"
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#3DF58A] mb-4">
            06 // Contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#F2F4F5] mb-8">
            {CONTACT_DATA.heading}
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Magnetic enabled={magneticEnabled}>
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                data-cursor-label="Email"
                className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#3DF58A] text-[#0E1012] font-mono text-xs md:text-sm font-medium uppercase tracking-wider hover:bg-[#5ef79e] transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                {CONTACT_DATA.email}
              </a>
            </Magnetic>

            <Magnetic enabled={magneticEnabled}>
              <a
                href={CONTACT_DATA.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#2A2F34] bg-[#171A1D] text-[#F2F4F5] font-mono text-xs md:text-sm uppercase tracking-wider hover:border-[#B8BEC4] transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                GitHub
                <ArrowUpRight className="w-3.5 h-3.5 text-[#929AA3]" aria-hidden="true" />
              </a>
            </Magnetic>

            <Magnetic enabled={magneticEnabled}>
              <a
                href={CONTACT_DATA.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#2A2F34] bg-[#171A1D] text-[#F2F4F5] font-mono text-xs md:text-sm uppercase tracking-wider hover:border-[#B8BEC4] transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                LinkedIn
                <ArrowUpRight className="w-3.5 h-3.5 text-[#929AA3]" aria-hidden="true" />
              </a>
            </Magnetic>
          </div>
        </motion.div>
      </div>

      <footer className="max-w-7xl mx-auto w-full pt-16 border-t border-[#2A2F34]/70 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#929AA3]">
        <span>© {new Date().getFullYear()} Charan Gowda M D</span>
        <span>Bengaluru, India</span>
      </footer>
    </section>
  )
}
