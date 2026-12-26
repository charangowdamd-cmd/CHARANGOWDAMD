import { useEffect, useState } from 'react'

export interface EnvironmentState {
  reducedMotion: boolean
  isTouch: boolean
  isMobile: boolean
  webglSupported: boolean
  dpr: [number, number]
  particleCount: number
}

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return true
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl')),
    )
  } catch {
    return false
  }
}

export function useEnvironment(): EnvironmentState {
  const [state, setState] = useState<EnvironmentState>(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const touch =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches
    const mobile = typeof window !== 'undefined' && window.innerWidth < 768
    return {
      reducedMotion: reduced,
      isTouch: touch,
      isMobile: mobile,
      webglSupported: detectWebGL(),
      dpr: mobile ? [1, 1.5] : [1, 2],
      particleCount: mobile ? 45 : 110,
    }
  })

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const touchQuery = window.matchMedia('(pointer: coarse)')

    const update = () => {
      const mobile = window.innerWidth < 768
      setState((prev) => ({
        ...prev,
        reducedMotion: motionQuery.matches,
        isTouch: touchQuery.matches,
        isMobile: mobile,
        dpr: mobile ? [1, 1.5] : [1, 2],
        particleCount: mobile ? 45 : 110,
      }))
    }

    motionQuery.addEventListener('change', update)
    touchQuery.addEventListener('change', update)
    window.addEventListener('resize', update)
    return () => {
      motionQuery.removeEventListener('change', update)
      touchQuery.removeEventListener('change', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return state
}
