export type SectionId =
  | 'hero'
  | 'about'
  | 'experience'
  | 'projects'
  | 'open-source'
  | 'skills'
  | 'contact'

export const SECTION_ORDER: SectionId[] = [
  'hero',
  'about',
  'experience',
  'projects',
  'open-source',
  'skills',
  'contact',
]

export interface CoreKeyframe {
  corePos: [number, number, number]
  coreRot: [number, number, number]
  coreScale: number
  shellSpread: number
  ringAlignment: number
  filamentOpacity: number
  orbitalNetwork: number
  cameraPos: [number, number, number]
  cameraTarget: [number, number, number]
  idleSpeed: number
}

// 7 keyframes corresponding to SECTION_ORDER (0..6)
export const KEYFRAMES: CoreKeyframe[] = [
  // 0: Hero — large, centred, assembled, front camera
  {
    corePos: [0.85, 0.05, 0],
    coreRot: [0.18, -0.35, 0.08],
    coreScale: 1.12,
    shellSpread: 0.0,
    ringAlignment: 0.15,
    filamentOpacity: 0.0,
    orbitalNetwork: 0.0,
    cameraPos: [0, 0.15, 6.4],
    cameraTarget: [0, 0, 0],
    idleSpeed: 1.0,
  },
  // 1: About — moves aside, tilts, shell opens to show internals; closer, slight orbit
  {
    corePos: [-1.75, 0.05, 0.2],
    coreRot: [0.42, 0.75, -0.22],
    coreScale: 1.18,
    shellSpread: 0.85,
    ringAlignment: 0.25,
    filamentOpacity: 0.15,
    orbitalNetwork: 0.1,
    cameraPos: [0.7, 0.45, 5.1],
    cameraTarget: [-0.65, 0, 0],
    idleSpeed: 0.85,
  },
  // 2: Experience — filaments & particles add complexity; higher camera angle
  {
    corePos: [1.45, -0.1, 0],
    coreRot: [0.65, 1.55, 0.25],
    coreScale: 1.02,
    shellSpread: 0.48,
    ringAlignment: 0.45,
    filamentOpacity: 0.95,
    orbitalNetwork: 0.35,
    cameraPos: [0.4, 2.35, 5.8],
    cameraTarget: [0.35, -0.1, 0],
    idleSpeed: 0.9,
  },
  // 3: Projects — parts separate, then link up per project; camera pulls back
  {
    corePos: [0, 0.2, -0.4],
    coreRot: [0.3, 2.6, -0.15],
    coreScale: 0.96,
    shellSpread: 1.15,
    ringAlignment: 0.55,
    filamentOpacity: 0.85,
    orbitalNetwork: 0.55,
    cameraPos: [0, 0.3, 7.6],
    cameraTarget: [0, 0.1, 0],
    idleSpeed: 0.75,
  },
  // 4: Open Source — ordered orbits and nodes; near top-down camera
  {
    corePos: [0, 0, 0],
    coreRot: [1.15, 3.4, 0],
    coreScale: 1.05,
    shellSpread: 0.35,
    ringAlignment: 0.85,
    filamentOpacity: 1.0,
    orbitalNetwork: 1.0,
    cameraPos: [0, 5.2, 3.1],
    cameraTarget: [0, 0, 0],
    idleSpeed: 0.65,
  },
  // 5: Skills & Education — compact, calm, slightly scaled down; settles
  {
    corePos: [-1.5, 0, 0],
    coreRot: [0.22, 4.4, 0.1],
    coreScale: 0.82,
    shellSpread: 0.12,
    ringAlignment: 0.9,
    filamentOpacity: 0.45,
    orbitalNetwork: 0.4,
    cameraPos: [-0.2, 0.35, 6.2],
    cameraTarget: [-0.45, 0, 0],
    idleSpeed: 0.45,
  },
  // 6: Contact — rings align, motion slows to a final composition; front, level
  {
    corePos: [0, 0.15, 0],
    coreRot: [0, Math.PI * 2, 0],
    coreScale: 0.94,
    shellSpread: 0.0,
    ringAlignment: 1.0,
    filamentOpacity: 0.6,
    orbitalNetwork: 0.25,
    cameraPos: [0, 0.1, 6.0],
    cameraTarget: [0, 0, 0],
    idleSpeed: 0.2,
  },
]

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t))
  return c * c * (3 - 2 * c)
}

function lerpVec3(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
  out: [number, number, number],
): void {
  out[0] = lerp(a[0], b[0], t)
  out[1] = lerp(a[1], b[1], t)
  out[2] = lerp(a[2], b[2], t)
}

export function sampleKeyframe(progress: number, out: CoreKeyframe): void {
  const maxIdx = KEYFRAMES.length - 1
  const clamped = Math.max(0, Math.min(maxIdx, progress))
  const i = Math.min(Math.floor(clamped), maxIdx - 1)
  const t = smoothstep(clamped - i)
  const a = KEYFRAMES[i]
  const b = KEYFRAMES[i + 1]

  lerpVec3(a.corePos, b.corePos, t, out.corePos)
  lerpVec3(a.coreRot, b.coreRot, t, out.coreRot)
  out.coreScale = lerp(a.coreScale, b.coreScale, t)
  out.shellSpread = lerp(a.shellSpread, b.shellSpread, t)
  out.ringAlignment = lerp(a.ringAlignment, b.ringAlignment, t)
  out.filamentOpacity = lerp(a.filamentOpacity, b.filamentOpacity, t)
  out.orbitalNetwork = lerp(a.orbitalNetwork, b.orbitalNetwork, t)
  lerpVec3(a.cameraPos, b.cameraPos, t, out.cameraPos)
  lerpVec3(a.cameraTarget, b.cameraTarget, t, out.cameraTarget)
  out.idleSpeed = lerp(a.idleSpeed, b.idleSpeed, t)
}
