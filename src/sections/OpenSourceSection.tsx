import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ExternalLink, GitPullRequest } from 'lucide-react'
import { OPEN_SOURCE_DATA } from '../data/portfolio'
import CountUp from '../components/react-bits/CountUp'

gsap.registerPlugin(ScrollTrigger)

interface OpenSourceSectionProps {
  reducedMotion: boolean
}

export function OpenSourceSection({ reducedMotion }: OpenSourceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const indicatorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !indicatorRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        indicatorRef.current,
        { top: '0%' },
        {
          top: '92%',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 55%',
            end: 'bottom 55%',
            scrub: true,
          },
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="open-source"
      ref={sectionRef}
      className="relative min-h-screen py-28 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="max-w-3xl bg-[#0E1012]/80 backdrop-blur-xs border border-[#2A2F34] p-7 md:p-10 mb-10">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#3DF58A] mb-3">
            04 // Open Source
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#F2F4F5]">
              {OPEN_SOURCE_DATA.ecosystem}
            </h2>
            <a
              href={OPEN_SOURCE_DATA.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#3DF58A] hover:underline"
            >
              GitHub Profile
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
          <p className="text-base md:text-lg text-[#B8BEC4] leading-relaxed mb-8">
            {OPEN_SOURCE_DATA.summary}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {OPEN_SOURCE_DATA.stats.map((stat) => (
              <div key={stat.label} className="bg-[#171A1D] border border-[#2A2F34] p-4">
                <div className="font-display text-2xl md:text-3xl font-semibold text-[#F2F4F5] tabular-nums">
                  {reducedMotion ? (
                    stat.value
                  ) : (
                    <CountUp to={Number(stat.value)} duration={1.1} trigger="view" />
                  )}
                </div>
                <div className="font-mono text-xs text-[#929AA3] mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Contribution line with moving scroll indicator */}
        <div className="relative pl-8 md:pl-10 max-w-4xl">
          <div className="absolute left-2 top-0 bottom-0 w-px bg-[#2A2F34]" aria-hidden="true" />
          {!reducedMotion && (
            <div
              ref={indicatorRef}
              className="absolute left-[3px] w-2.5 h-2.5 rounded-full bg-[#3DF58A] shadow-[0_0_12px_#3DF58A]"
              aria-hidden="true"
            />
          )}

          <div className="space-y-4">
            {OPEN_SOURCE_DATA.pullRequests.map((pr, idx) => (
              <a
                key={pr.id}
                href={pr.url}
                target="_blank"
                rel="noreferrer"
                data-cursor-label="View PR"
                className="group block bg-[#171A1D]/90 border border-[#2A2F34] hover:border-[#3DF58A]/60 p-5 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2.5">
                    <GitPullRequest className="w-4 h-4 text-[#3DF58A]" aria-hidden="true" />
                    <span className="font-mono text-xs text-[#929AA3]">PR #{idx + 1}</span>
                    <span className="font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 bg-[#0E1012] border border-[#2A2F34] text-[#B8BEC4]">
                      {pr.category}
                    </span>
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-[#929AA3] group-hover:text-[#3DF58A] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-lg font-medium text-[#F2F4F5] group-hover:text-[#3DF58A] transition-colors">
                  {pr.title}
                </h3>
                <p className="text-sm md:text-base text-[#929AA3] mt-1">{pr.summary}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
