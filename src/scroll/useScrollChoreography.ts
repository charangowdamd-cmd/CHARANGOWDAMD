import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { SECTION_ORDER } from './keyframes'
import { scrollState } from './scrollState'

gsap.registerPlugin(ScrollTrigger)

export function useScrollChoreography(reducedMotion: boolean) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    // Reduced motion: native scroll, static section poses, no smooth-scroll or GSAP ticker
    if (reducedMotion) {
      const elements = SECTION_ORDER.map((id) => document.getElementById(id)).filter(
        (el): el is HTMLElement => el !== null,
      )
      const onScroll = () => {
        const vh = window.innerHeight || 1
        let activeIdx = 0
        elements.forEach((el, idx) => {
          const rect = el.getBoundingClientRect()
          if (rect.top <= vh * 0.45) {
            activeIdx = idx
          }
        })
        scrollState.sectionProgress = activeIdx
      }
      onScroll()
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => window.removeEventListener('scroll', onScroll)
    }

    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.15,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    const onLenisScroll = ({ progress }: { progress: number }) => {
      scrollState.pageProgress = progress
      ScrollTrigger.update()
    }
    lenis.on('scroll', onLenisScroll)

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tickerFn)
    gsap.ticker.lagSmoothing(0)

    const triggers: ScrollTrigger[] = []

    // Map each section transition [i -> i+1] cleanly so reverse scroll & mid-page refresh stay exact
    SECTION_ORDER.forEach((id, idx) => {
      const el = document.getElementById(id)
      if (!el) return

      const st = ScrollTrigger.create({
        trigger: el,
        start: idx === 0 ? 'top top' : 'top center',
        end: 'bottom center',
        onUpdate: (self) => {
          // Each section spans [idx - 0.5, idx + 0.5] clamped to [0, 6]
          const next = Math.max(0, Math.min(SECTION_ORDER.length - 1, idx + (self.progress - 0.5)))
          scrollState.sectionProgress = next
        },
      })
      triggers.push(st)
    })

    // Sync initial state on mid-page refresh
    ScrollTrigger.refresh()

    return () => {
      triggers.forEach((t) => t.kill())
      gsap.ticker.remove(tickerFn)
      lenis.off('scroll', onLenisScroll)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion])

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(target, { offset: 0 })
    } else {
      target.scrollIntoView({ behavior: 'auto' })
    }
  }

  return { scrollToSection }
}
