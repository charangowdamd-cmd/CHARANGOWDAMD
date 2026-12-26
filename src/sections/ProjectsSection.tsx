import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ExternalLink, Github } from 'lucide-react'
import { PROJECTS, type ProjectItem } from '../data/portfolio'
import { scrollState } from '../scroll/scrollState'
import SpotlightCard from '../components/react-bits/SpotlightCard'

gsap.registerPlugin(ScrollTrigger)

interface ProjectsSectionProps {
  reducedMotion: boolean
  isMobile: boolean
  isTouch: boolean
}

function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  if (type === 'salamander') {
    return (
      <div className="relative h-64 md:h-72 bg-[#111316] border border-[#2A2F34] p-4 overflow-hidden flex flex-col justify-between">
        {/* Layered editor pane */}
        <div className="flex items-center justify-between border-b border-[#2A2F34] pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3DF58A]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#B8BEC4]/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#2A2F34]" />
          </div>
          <span className="font-mono text-[11px] text-[#929AA3]">solve.py — Monaco</span>
        </div>
        <pre className="font-mono text-xs leading-relaxed text-[#B8BEC4] overflow-hidden my-3">
          <code>
            <span className="text-[#3DF58A]">def</span> two_sum(nums, target):{'\n'}
            {'  '}seen = {'{}'}{'\n'}
            {'  '}<span className="text-[#3DF58A]">for</span> i, n <span className="text-[#3DF58A]">in</span> enumerate(nums):{'\n'}
            {'    '}if target - n in seen:{'\n'}
            {'      '}<span className="text-[#3DF58A]">return</span> [seen[target - n], i]
          </code>
        </pre>
        {/* Layered AI Socratic Hint pane */}
        <div className="bg-[#171A1D] border border-[#3DF58A]/40 p-3 shadow-lg">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#3DF58A] mb-1">
            Socratic Hint
          </p>
          <p className="text-xs text-[#F2F4F5]">
            What data structure gives O(1) lookup for the complement you already visited?
          </p>
        </div>
      </div>
    )
  }

  if (type === 'brakdown') {
    const bars = [42, 68, 54, 86, 74, 92]
    return (
      <div className="relative h-64 md:h-72 bg-[#111316] border border-[#2A2F34] p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#929AA3]">
            Retained Code &amp; PR Telemetry
          </span>
          <span className="font-mono text-[11px] text-[#3DF58A]">+28% ROI</span>
        </div>
        <div className="grid grid-cols-6 gap-2.5 items-end h-32 pt-4">
          {bars.map((h, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5 h-full justify-end">
              <div
                className="w-full bg-gradient-to-t from-[#2A2F34] to-[#3DF58A]/80 border-t border-[#3DF58A]"
                style={{ height: `${h}%` }}
              />
              <span className="font-mono text-[10px] text-[#929AA3]">W{i + 1}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between font-mono text-[11px] text-[#929AA3] border-t border-[#2A2F34] pt-2.5">
          <span>Reviews: 94% pass</span>
          <span>Churn: -18%</span>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-64 md:h-72 bg-[#111316] border border-[#2A2F34] p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#929AA3]">
          DFA Rule Engine
        </span>
        <span className="font-mono text-[11px] text-[#3DF58A]">STATE: MATCH</span>
      </div>
      {/* Automata state nodes */}
      <div className="flex items-center justify-between gap-2 my-4">
        {['S0', 'S1', 'S2', 'ALERT'].map((state, idx) => (
          <div key={state} className="flex items-center flex-1 last:flex-none">
            <div
              className={`w-12 h-12 rounded-full border flex items-center justify-center font-mono text-xs ${
                idx === 3
                  ? 'border-[#3DF58A] bg-[#3DF58A]/15 text-[#3DF58A]'
                  : 'border-[#B8BEC4]/50 bg-[#171A1D] text-[#F2F4F5]'
              }`}
            >
              {state}
            </div>
            {idx < 3 && <div className="h-px flex-1 bg-[#3DF58A]/50 mx-1.5" />}
          </div>
        ))}
      </div>
      <div className="font-mono text-[11px] text-[#929AA3] bg-[#171A1D] border border-[#2A2F34] p-2.5 truncate">
        [AUTH_FAIL] -&gt; [PORT_SCAN] -&gt; [RULE_04_TRIGGERED]
      </div>
    </div>
  )
}

function ProjectCard({
  project,
  index,
  allowTilt,
}: {
  project: ProjectItem
  index: number
  allowTilt: boolean
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!allowTilt || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -ny * 5, ry: nx * 5 })
  }

  const onLeave = () => setTilt({ rx: 0, ry: 0 })

  return (
    <SpotlightCard
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      spotlightColor="rgba(61, 245, 138, 0.14)"
      borderGlow={0.35}
      spotlightSize={360}
      data-cursor-label={project.liveUrl ? 'View project' : 'Details'}
      style={{
        transform: allowTilt
          ? `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
          : undefined,
      }}
      className="w-full lg:w-[min(78vw,960px)] shrink-0 !rounded-none !bg-[#171A1D]/95 !border-[#2A2F34] p-6 md:p-10 transition-transform duration-200 ease-out"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-[#3DF58A]">0{index + 1}</span>
            {project.status && (
              <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 border border-[#2A2F34] bg-[#0E1012] text-[#B8BEC4]">
                {project.status}
              </span>
            )}
          </div>

          <div>
            <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#F2F4F5]">
              {project.title}
            </h3>
            <p className="font-mono text-xs text-[#929AA3] mt-1">{project.tagline}</p>
          </div>

          <p className="text-base text-[#B8BEC4] leading-relaxed">{project.summary}</p>

          <ul className="space-y-2">
            {project.features.map((feat) => (
              <li key={feat} className="text-sm text-[#929AA3] flex gap-2.5">
                <span className="text-[#3DF58A] font-mono" aria-hidden="true">
                  +
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 pt-1">
            {project.tech.map((t) => (
              <span
                key={t}
                className="font-mono text-[11px] px-2.5 py-1 bg-[#0E1012] border border-[#2A2F34] text-[#B8BEC4]"
              >
                {t}
              </span>
            ))}
          </div>

          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap gap-4 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#3DF58A] hover:underline"
                >
                  Live Demo
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#B8BEC4] hover:text-[#F2F4F5]"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  GitHub
                </a>
              )}
            </div>
          )}
        </div>

        <div className="lg:col-span-6">
          <ProjectVisual type={project.visualType} />
        </div>
      </div>
    </SpotlightCard>
  )
}

export function ProjectsSection({ reducedMotion, isMobile, isTouch }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  const useHorizontalPin = !reducedMotion && !isMobile

  useEffect(() => {
    if (!useHorizontalPin || !sectionRef.current || !trackRef.current) return

    const ctx = gsap.context(() => {
      const track = trackRef.current!
      const getDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 120)

      gsap.to(track, {
        x: () => -getDist(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 0.6,
          start: 'top top',
          end: () => `+=${Math.min(getDist(), 1800)}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollState.projectFocus = self.progress * (PROJECTS.length - 1)
          },
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [useHorizontalPin])

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-28 px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto mb-12">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#3DF58A] mb-3">
          03 // Projects
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#F2F4F5]">
          Selected engineering work.
        </h2>
      </div>

      <div
        ref={trackRef}
        className={
          useHorizontalPin
            ? 'flex gap-8 items-stretch pl-0 md:pl-[max(2.5rem,calc((100vw-80rem)/2))]'
            : 'max-w-7xl mx-auto flex flex-col gap-8'
        }
      >
        {PROJECTS.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={idx}
            allowTilt={!isTouch && !reducedMotion}
          />
        ))}
      </div>
    </section>
  )
}
