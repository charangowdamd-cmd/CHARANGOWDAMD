import { motion } from 'framer-motion'
import { ArrowDownRight, Download, Github, Linkedin } from 'lucide-react'
import { HERO_DATA } from '../data/portfolio'
import { Magnetic } from '../cursor/Magnetic'
import SplitText from '../components/react-bits/SplitText'

interface HeroSectionProps {
  onExplore: () => void
  reducedMotion: boolean
  magneticEnabled: boolean
}

export function HeroSection({ onExplore, reducedMotion, magneticEnabled }: HeroSectionProps) {
  const anim = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-6 md:px-10"
    >
      {/* Contrast scrim so hero typography stays readable over the 3D Core */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E1012]/90 via-[#0E1012]/65 to-transparent md:w-3/4"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl">
          <motion.p
            {...anim(0.05)}
            className="font-mono text-xs md:text-sm tracking-[0.18em] uppercase text-[#3DF58A] mb-4"
          >
            {HERO_DATA.name}
          </motion.p>

          <motion.p
            {...anim(0.1)}
            className="font-mono text-xs md:text-sm text-[#B8BEC4] mb-6"
          >
            {HERO_DATA.positioning}
          </motion.p>

          {reducedMotion ? (
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.06] text-[#F2F4F5] mb-6">
              {HERO_DATA.headline}
            </h1>
          ) : (
            <SplitText
              tag="h1"
              text={HERO_DATA.headline}
              splitType="words"
              textAlign="left"
              delay={45}
              duration={0.55}
              trigger="load"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.06] text-[#F2F4F5] mb-6"
            />
          )}

          <motion.p
            {...anim(0.26)}
            className="text-base md:text-lg text-[#B8BEC4] leading-relaxed mb-4"
          >
            {HERO_DATA.description}
          </motion.p>

          <motion.p
            {...anim(0.32)}
            className="font-mono text-xs md:text-sm text-[#929AA3] mb-9"
          >
            {HERO_DATA.location}
          </motion.p>

          <motion.div {...anim(0.38)} className="flex flex-wrap items-center gap-3.5">
            <Magnetic enabled={magneticEnabled}>
              <button
                type="button"
                onClick={onExplore}
                data-cursor-label="Explore"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#3DF58A] text-[#0E1012] font-mono text-xs md:text-sm font-medium tracking-wide uppercase hover:bg-[#5ef79e] transition-colors"
              >
                Explore My Work
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </Magnetic>

            <Magnetic enabled={magneticEnabled}>
              <a
                href={HERO_DATA.resumeUrl}
                download="Charan_Gowda_MD_Resume.pdf"
                data-cursor-label="PDF"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#2A2F34] bg-[#171A1D]/90 text-[#F2F4F5] font-mono text-xs md:text-sm tracking-wide uppercase hover:border-[#B8BEC4] transition-colors"
              >
                <Download className="w-4 h-4 text-[#3DF58A]" aria-hidden="true" />
                Download Resume
              </a>
            </Magnetic>

            <Magnetic enabled={magneticEnabled}>
              <a
                href={HERO_DATA.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 border border-[#2A2F34] bg-[#171A1D]/70 text-[#B8BEC4] font-mono text-xs md:text-sm hover:text-[#F2F4F5] hover:border-[#B8BEC4] transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                GitHub
              </a>
            </Magnetic>

            <Magnetic enabled={magneticEnabled}>
              <a
                href={HERO_DATA.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 border border-[#2A2F34] bg-[#171A1D]/70 text-[#B8BEC4] font-mono text-xs md:text-sm hover:text-[#F2F4F5] hover:border-[#B8BEC4] transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                LinkedIn
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
