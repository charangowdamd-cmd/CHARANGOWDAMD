import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EXPERIENCE_DATA } from '../data/portfolio'

gsap.registerPlugin(ScrollTrigger)

interface ExperienceSectionProps {
  reducedMotion: boolean
}

export function ExperienceSection({ reducedMotion }: ExperienceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !lineRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 65%',
            scrub: true,
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative min-h-screen flex items-center py-28 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 bg-[#0E1012]/80 backdrop-blur-xs border border-[#2A2F34] p-7 md:p-11">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#3DF58A] mb-3">
            02 // Experience
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#F2F4F5] mb-10">
            Applied systems engineering.
          </h2>

          <div className="relative pl-7 md:pl-9">
            {/* Background track + scroll-drawn timeline line */}
            <div className="absolute left-0 top-1.5 bottom-1.5 w-px bg-[#2A2F34]" aria-hidden="true" />
            <div
              ref={lineRef}
              className="absolute left-0 top-1.5 bottom-1.5 w-px bg-[#3DF58A] origin-top"
              style={{ transform: reducedMotion ? 'scaleY(1)' : undefined }}
              aria-hidden="true"
            />
            <span
              className="absolute -left-[4.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#3DF58A]"
              aria-hidden="true"
            />

            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <h3 className="font-display text-xl md:text-2xl font-semibold text-[#F2F4F5]">
                {EXPERIENCE_DATA.role}
              </h3>
              <span className="font-mono text-xs text-[#3DF58A]">{EXPERIENCE_DATA.period}</span>
            </div>

            <p className="text-base text-[#B8BEC4] font-medium mb-1">
              {EXPERIENCE_DATA.organization} · {EXPERIENCE_DATA.location}
            </p>
            <p className="font-mono text-xs uppercase tracking-wider text-[#929AA3] mb-6">
              Project: {EXPERIENCE_DATA.project}
            </p>

            <ul className="space-y-3 mb-8">
              {EXPERIENCE_DATA.bullets.map((bullet, idx) => (
                <li key={idx} className="text-base text-[#B8BEC4] leading-relaxed flex gap-3">
                  <span className="font-mono text-[#3DF58A] select-none" aria-hidden="true">
                    —
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {EXPERIENCE_DATA.tech.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-3 py-1.5 bg-[#171A1D] border border-[#2A2F34] text-[#B8BEC4]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />
      </div>
    </section>
  )
}
