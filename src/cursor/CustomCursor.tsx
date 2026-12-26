import { useEffect, useRef, useState } from 'react'
import { scrollState } from '../scroll/scrollState'

interface CustomCursorProps {
  enabled: boolean
}

export function CustomCursor({ enabled }: CustomCursorProps) {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string>('')
  const [expanded, setExpanded] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor')
      return
    }
    document.documentElement.classList.add('has-custom-cursor')

    let targetX = -100
    let targetY = -100
    let ringX = -100
    let ringY = -100
    let rafId = 0

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      targetX = e.clientX
      targetY = e.clientY
      setVisible(true)

      // Update normalized pointer for 3D Core tilt & particles
      scrollState.pointerX = (e.clientX / window.innerWidth) * 2 - 1
      scrollState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1)

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor], a, button')
      if (target) {
        const customLabel = target.getAttribute('data-cursor-label') || ''
        setLabel(customLabel)
        setExpanded(true)
      } else {
        setLabel('')
        setExpanded(false)
      }
    }

    const onLeave = () => setVisible(false)

    const tick = () => {
      ringX += (targetX - ringX) * 0.18
      ringY += (targetY - ringY) * 0.18

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    rafId = requestAnimationFrame(tick)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(rafId)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      className={`fixed inset-0 z-50 pointer-events-none transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#3DF58A]"
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border transition-[width,height,border-color,background-color] duration-200 flex items-center justify-center ${
          expanded
            ? label
              ? 'w-24 h-24 border-[#3DF58A]/80 bg-[#0E1012]/80 backdrop-blur-xs'
              : 'w-10 h-10 border-[#3DF58A]/70 bg-[#3DF58A]/10'
            : 'w-7 h-7 border-[#B8BEC4]/45'
        }`}
      >
        {label && (
          <span className="font-mono text-[10px] tracking-wider uppercase text-[#F2F4F5] text-center px-2 leading-tight">
            {label}
          </span>
        )}
      </div>
    </div>
  )
}
