import { EDUCATION_DATA, SKILL_GROUPS } from '../data/portfolio'
import SpotlightCard from '../components/react-bits/SpotlightCard'

export function SkillsEducationSection() {
  return (
    <section id="skills" className="relative py-28 px-6 md:px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />

        <div className="lg:col-span-8 bg-[#0E1012]/80 backdrop-blur-xs border border-[#2A2F34] p-7 md:p-11 space-y-12">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#3DF58A] mb-3">
              05 // Skills &amp; Education
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#F2F4F5] mb-8">
              Technical stack &amp; foundation.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SKILL_GROUPS.map((group) => (
                <SpotlightCard
                  key={group.category}
                  spotlightColor="rgba(61, 245, 138, 0.14)"
                  borderGlow={0.3}
                  spotlightSize={260}
                  className="!rounded-none !bg-[#171A1D]/90 !border-[#2A2F34] p-5"
                >
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#929AA3] mb-4">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-xs md:text-sm px-3 py-1.5 bg-[#0E1012] border border-[#2A2F34] text-[#F2F4F5] hover:border-[#3DF58A] hover:text-[#3DF58A] transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>

          <div className="border-t border-[#2A2F34] pt-8">
            <p className="font-mono text-xs uppercase tracking-wider text-[#3DF58A] mb-2">
              Education
            </p>
            <h3 className="font-display text-xl md:text-2xl font-semibold text-[#F2F4F5]">
              {EDUCATION_DATA.degree}
            </h3>
            <p className="text-base text-[#B8BEC4] mt-1">{EDUCATION_DATA.institution}</p>
            <div className="flex flex-wrap gap-4 font-mono text-xs text-[#929AA3] mt-3">
              <span>{EDUCATION_DATA.graduation}</span>
              <span className="text-[#3DF58A]">{EDUCATION_DATA.cgpa}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
