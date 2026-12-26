import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState } from '../scroll/scrollState'

interface CoreParticlesProps {
  count: number
  reducedMotion: boolean
}

interface ParticleSeed {
  x: number
  y: number
  z: number
  speed: number
  size: number
  phase: number
}

export function CoreParticles({ count, reducedMotion }: CoreParticlesProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const seeds = useMemo<ParticleSeed[]>(() => {
    const arr: ParticleSeed[] = []
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution in a spherical shell
      const u = ((i * 73) % 100) / 100
      const v = ((i * 137) % 100) / 100
      const theta = u * Math.PI * 2
      const phi = Math.acos(2 * v - 1)
      const r = 2.2 + ((i * 41) % 30) / 10
      arr.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta) * 0.75,
        z: r * Math.cos(phi) * 0.65,
        speed: 0.15 + ((i * 19) % 20) * 0.01,
        size: 0.014 + ((i * 13) % 10) * 0.002,
        phase: (i * 0.71) % (Math.PI * 2),
      })
    }
    return arr
  }, [count])

  const offsets = useMemo(() => new Float32Array(count * 3), [count])

  useFrame((state, delta) => {
    const mesh = meshRef.current
    if (!mesh) return
    const dt = Math.min(delta, 0.05)
    const elapsed = state.clock.elapsedTime
    const damp = 1 - Math.exp(-5 * dt)

    // Pointer projected roughly into scene space
    const px = scrollState.pointerX * 3.2
    const py = scrollState.pointerY * 2.2

    for (let i = 0; i < count; i++) {
      const s = seeds[i]
      const drift = reducedMotion ? 0 : elapsed * s.speed
      const bx = s.x + Math.sin(drift + s.phase) * 0.12
      const by = s.y + Math.cos(drift * 0.8 + s.phase) * 0.12
      const bz = s.z

      // Cursor repulsion
      let targetOx = 0
      let targetOy = 0
      if (!reducedMotion) {
        const dx = bx - px
        const dy = by - py
        const distSq = dx * dx + dy * dy
        if (distSq < 2.2 && distSq > 0.0001) {
          const dist = Math.sqrt(distSq)
          const force = (1.5 - dist) * 0.38
          targetOx = (dx / dist) * force
          targetOy = (dy / dist) * force
        }
      }

      const idx = i * 3
      offsets[idx] = THREE.MathUtils.lerp(offsets[idx], targetOx, damp)
      offsets[idx + 1] = THREE.MathUtils.lerp(offsets[idx + 1], targetOy, damp)

      dummy.position.set(bx + offsets[idx], by + offsets[idx + 1], bz)
      dummy.scale.setScalar(s.size)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }

    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color="#929AA3" transparent opacity={0.55} />
    </instancedMesh>
  )
}
