import { lazy, Suspense } from 'react'
import { CustomCursor } from './cursor/CustomCursor'
import { useEnvironment } from './hooks/useEnvironment'
import { StaticCoreFallback } from './scene/StaticCoreFallback'
import { useScrollChoreography } from './scroll/useScrollChoreography'
import { AboutSection } from './sections/AboutSection'
import { ContactSection } from './sections/ContactSection'
import { ExperienceSection } from './sections/ExperienceSection'
import { HeroSection } from './sections/HeroSection'
import { Navbar } from './sections/Navbar'
import { OpenSourceSection } from './sections/OpenSourceSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { SkillsEducationSection } from './sections/SkillsEducationSection'

const SceneCanvas = lazy(() => import('./scene/SceneCanvas'))

export function App() {
  const env = useEnvironment()
  const { scrollToSection } = useScrollChoreography(env.reducedMotion)

  const cursorEnabled = !env.isTouch && !env.reducedMotion

  return (
    <div className="relative min-h-screen bg-[#0E1012] text-[#F2F4F5]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Suspense fallback={<StaticCoreFallback />}>
        <SceneCanvas env={env} />
      </Suspense>

      <CustomCursor enabled={cursorEnabled} />
      <Navbar onNavigate={scrollToSection} magneticEnabled={cursorEnabled} />

      <main id="main-content" className="relative z-10">
        <HeroSection
          onExplore={() => scrollToSection('projects')}
          reducedMotion={env.reducedMotion}
          magneticEnabled={cursorEnabled}
        />
        <AboutSection reducedMotion={env.reducedMotion} />
        <ExperienceSection reducedMotion={env.reducedMotion} />
        <ProjectsSection
          reducedMotion={env.reducedMotion}
          isMobile={env.isMobile}
          isTouch={env.isTouch}
        />
        <OpenSourceSection reducedMotion={env.reducedMotion} />
        <SkillsEducationSection />
        <ContactSection
          reducedMotion={env.reducedMotion}
          magneticEnabled={cursorEnabled}
        />
      </main>
    </div>
  )
}

export default App
