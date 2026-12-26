import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { KEYFRAMES, sampleKeyframe, type CoreKeyframe } from '../scroll/keyframes'
import { scrollState } from '../scroll/scrollState'

interface EngineeringCoreProps {
  reducedMotion: boolean
  isMobile: boolean
}

const PLATE_DIRS: [number, number, number][] = [
  [1, 0.55, 0.55],
  [-1, 0.55, 0.55],
  [1, -0.55, 0.55],
  [-1, -0.55, 0.55],
  [0.55, 0.55, -1],
  [-0.55, 0.55, -1],
  [0.55, -0.55, -1],
  [-0.55, -0.55, -1],
]

const ORBITAL_ANGLES = [0, 1, 2, 3, 4, 5].map((i) => (i / 6) * Math.PI * 2)

export function EngineeringCore({ reducedMotion, isMobile }: EngineeringCoreProps) {
  const rootRef = useRef<THREE.Group>(null)
  const nucleusMatRef = useRef<THREE.MeshStandardMaterial>(null)
  const nucleusEdgesMatRef = useRef<THREE.LineBasicMaterial>(null)
  const ring1Ref = useRef<THREE.Group>(null)
  const ring2Ref = useRef<THREE.Group>(null)
  const ring3Ref = useRef<THREE.Group>(null)
  const ring4Ref = useRef<THREE.Group>(null)
  const mechRef = useRef<THREE.Group>(null)
  const plateRefs = useRef<(THREE.Group | null)[]>([])
  const orbitalGroupRef = useRef<THREE.Group>(null)
  const orbitalNodeRefs = useRef<(THREE.Group | null)[]>([])
  const filamentMatRef = useRef<THREE.LineBasicMaterial>(null)
  const filamentBeadRefs = useRef<(THREE.Mesh | null)[]>([])

  const { camera } = useThree()

  // Reusable scratch objects (zero per-frame allocations)
  const sampled = useMemo<CoreKeyframe>(
    () => ({
      corePos: [...KEYFRAMES[0].corePos],
      coreRot: [...KEYFRAMES[0].coreRot],
      coreScale: KEYFRAMES[0].coreScale,
      shellSpread: KEYFRAMES[0].shellSpread,
      ringAlignment: KEYFRAMES[0].ringAlignment,
      filamentOpacity: KEYFRAMES[0].filamentOpacity,
      orbitalNetwork: KEYFRAMES[0].orbitalNetwork,
      cameraPos: [...KEYFRAMES[0].cameraPos],
      cameraTarget: [...KEYFRAMES[0].cameraTarget],
      idleSpeed: KEYFRAMES[0].idleSpeed,
    }),
    [],
  )
  const lookTarget = useMemo(() => new THREE.Vector3(), [])
  const camTargetVec = useMemo(() => new THREE.Vector3(), [])

  // Geometries
  const nucleusGeo = useMemo(() => new THREE.IcosahedronGeometry(0.56, 0), [])
  const nucleusEdgesGeo = useMemo(() => new THREE.EdgesGeometry(nucleusGeo), [nucleusGeo])

  const plateNormals = useMemo(
    () => PLATE_DIRS.map((d) => new THREE.Vector3(d[0], d[1], d[2]).normalize()),
    [],
  )

  // Filament curves connecting nucleus to orbitals
  const { filamentGeo, filamentPaths } = useMemo(() => {
    const paths = ORBITAL_ANGLES.map((angle, idx) => {
      const r = 1.95 + (idx % 2) * 0.25
      const y = (idx % 2 === 0 ? 1 : -1) * 0.55
      const p0 = new THREE.Vector3(0, 0, 0)
      const p1 = new THREE.Vector3(Math.cos(angle) * r * 0.5, y * 0.7, Math.sin(angle) * r * 0.5)
      const p2 = new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r)
      return new THREE.QuadraticBezierCurve3(p0, p1, p2)
    })

    const positions: number[] = []
    paths.forEach((curve) => {
      const pts = curve.getPoints(16)
      for (let i = 0; i < pts.length - 1; i++) {
        positions.push(pts[i].x, pts[i].y, pts[i].z, pts[i + 1].x, pts[i + 1].y, pts[i + 1].z)
      }
    })
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    return { filamentGeo: geo, filamentPaths: paths }
  }, [])

  // Segmented ring arc angles
  const ringSegments = useMemo(() => [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5], [])
  const gearTeeth = useMemo(() => Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2), [])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const elapsed = state.clock.elapsedTime

    sampleKeyframe(scrollState.sectionProgress, sampled)

    const dampFactor = reducedMotion ? 1 : 1 - Math.exp(-6.5 * dt)

    // Camera interpolation
    camTargetVec.set(sampled.cameraPos[0], sampled.cameraPos[1], sampled.cameraPos[2])
    camera.position.lerp(camTargetVec, dampFactor)
    lookTarget.lerp(
      camTargetVec.set(sampled.cameraTarget[0], sampled.cameraTarget[1], sampled.cameraTarget[2]),
      dampFactor,
    )
    camera.lookAt(lookTarget)

    const root = rootRef.current
    if (!root) return

    // Mobile scales slightly smaller so it stays framed cleanly
    const mobileScale = isMobile ? 0.78 : 1
    const targetX = isMobile ? sampled.corePos[0] * 0.35 : sampled.corePos[0]
    const targetY = sampled.corePos[1]
    const targetZ = sampled.corePos[2]

    root.position.x = THREE.MathUtils.lerp(root.position.x, targetX, dampFactor)
    root.position.y = THREE.MathUtils.lerp(root.position.y, targetY, dampFactor)
    root.position.z = THREE.MathUtils.lerp(root.position.z, targetZ, dampFactor)

    const targetScale = sampled.coreScale * mobileScale
    root.scale.setScalar(THREE.MathUtils.lerp(root.scale.x, targetScale, dampFactor))

    // Cursor tilt (max ~8 deg = 0.14 rad) + idle rotation offset
    const maxTilt = reducedMotion ? 0 : 0.14
    const tiltX = -scrollState.pointerY * maxTilt
    const tiltY = scrollState.pointerX * maxTilt
    const idleOffset = reducedMotion ? 0 : elapsed * 0.14 * sampled.idleSpeed

    root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, sampled.coreRot[0] + tiltX, dampFactor)
    root.rotation.y = THREE.MathUtils.lerp(
      root.rotation.y,
      sampled.coreRot[1] + tiltY + idleOffset,
      dampFactor,
    )
    root.rotation.z = THREE.MathUtils.lerp(root.rotation.z, sampled.coreRot[2], dampFactor)

    // Nucleus slow emissive pulse
    const pulse = reducedMotion ? 0.85 : 0.7 + 0.35 * Math.sin(elapsed * 1.8)
    if (nucleusMatRef.current) {
      nucleusMatRef.current.emissiveIntensity = pulse * 0.55
    }
    if (nucleusEdgesMatRef.current) {
      nucleusEdgesMatRef.current.opacity = 0.75 + pulse * 0.25
    }

    // Gimbal rings — independent speeds that align as ringAlignment -> 1
    const align = sampled.ringAlignment
    const spin = reducedMotion ? 0 : elapsed * sampled.idleSpeed
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = THREE.MathUtils.lerp(0.65 + spin * 0.22, 0, align)
      ring1Ref.current.rotation.y = THREE.MathUtils.lerp(spin * 0.31, scrollState.sectionProgress * 0.3, align)
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = THREE.MathUtils.lerp(-0.85 - spin * 0.28, 0, align)
      ring2Ref.current.rotation.z = THREE.MathUtils.lerp(0.45 + spin * 0.18, 0, align)
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = THREE.MathUtils.lerp(-0.52 + spin * 0.16, Math.PI * 0.5, align)
      ring3Ref.current.rotation.z = THREE.MathUtils.lerp(-spin * 0.24, 0, align)
    }
    if (ring4Ref.current) {
      ring4Ref.current.rotation.x = THREE.MathUtils.lerp(1.1 - spin * 0.14, 0, align)
      ring4Ref.current.rotation.y = THREE.MathUtils.lerp(0.5 + spin * 0.2, 0, align)
    }

    // Mechanisms rotate directly with scroll
    if (mechRef.current) {
      const targetMechRot = scrollState.sectionProgress * Math.PI * 1.25
      mechRef.current.rotation.z = THREE.MathUtils.lerp(mechRef.current.rotation.z, targetMechRot, dampFactor)
    }

    // Armature plates separate radially on shellSpread
    const spreadDist = sampled.shellSpread * 0.72
    plateNormals.forEach((normal, idx) => {
      const plate = plateRefs.current[idx]
      if (!plate) return
      const baseDist = 0.92
      const dist = baseDist + spreadDist
      plate.position.set(normal.x * dist, normal.y * dist, normal.z * dist)
      plate.lookAt(normal.x * 4, normal.y * 4, normal.z * 4)
      plate.rotateZ(sampled.shellSpread * 0.28 * (idx % 2 === 0 ? 1 : -1))
    })

    // Orbitals expand and organize in Open Source
    if (orbitalGroupRef.current) {
      const net = sampled.orbitalNetwork
      const orbScale = 0.72 + net * 0.42
      orbitalGroupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(orbitalGroupRef.current.scale.x, orbScale, dampFactor),
      )
      orbitalGroupRef.current.rotation.y = reducedMotion ? 0 : elapsed * 0.18 * (0.4 + net * 0.6)

      orbitalNodeRefs.current.forEach((node, idx) => {
        if (!node) return
        const angle = ORBITAL_ANGLES[idx]
        const radius = 1.95 + (idx % 2) * (1 - net) * 0.25
        const y = (idx % 2 === 0 ? 1 : -1) * 0.55 * (1 - net * 0.75)
        node.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius)
        const s = 0.4 + net * 0.85
        node.scale.setScalar(s)
      })
    }

    // Filaments + travelling light beads
    if (filamentMatRef.current) {
      filamentMatRef.current.opacity = THREE.MathUtils.lerp(
        filamentMatRef.current.opacity,
        sampled.filamentOpacity * 0.55,
        dampFactor,
      )
    }
    filamentBeadRefs.current.forEach((bead, idx) => {
      if (!bead) return
      const curve = filamentPaths[idx]
      const t = reducedMotion ? 0.5 : (elapsed * 0.45 + idx * 0.17) % 1
      curve.getPoint(t, bead.position)
      bead.visible = sampled.filamentOpacity > 0.05
      bead.scale.setScalar(0.5 + sampled.filamentOpacity * 0.6)
    })
  })

  return (
    <group ref={rootRef}>
      {/* 1. Nucleus: Faceted geometric crystal with green emissive edges */}
      <group>
        <mesh geometry={nucleusGeo}>
          <meshStandardMaterial
            ref={nucleusMatRef}
            color="#11161A"
            emissive="#3DF58A"
            emissiveIntensity={0.45}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
        <lineSegments geometry={nucleusEdgesGeo}>
          <lineBasicMaterial ref={nucleusEdgesMatRef} color="#3DF58A" transparent opacity={0.95} />
        </lineSegments>
      </group>

      {/* 2. Mechanisms: Fine toothed disc, pins and struts */}
      <group ref={mechRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.82, 0.022, 8, 48]} />
          <meshStandardMaterial color="#B8BEC4" metalness={0.92} roughness={0.22} />
        </mesh>
        {gearTeeth.map((angle, i) => (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.85, Math.sin(angle) * 0.85, 0]}
            rotation={[0, 0, angle]}
          >
            <boxGeometry args={[0.07, 0.022, 0.035]} />
            <meshStandardMaterial color="#B8BEC4" metalness={0.9} roughness={0.25} />
          </mesh>
        ))}
        {/* Precision struts */}
        {[0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].map((a, i) => (
          <mesh key={`strut-${i}`} position={[Math.cos(a) * 0.68, Math.sin(a) * 0.68, 0]} rotation={[0, 0, a]}>
            <boxGeometry args={[0.26, 0.018, 0.018]} />
            <meshStandardMaterial color="#3DF58A" emissive="#3DF58A" emissiveIntensity={0.4} metalness={0.6} roughness={0.3} />
          </mesh>
        ))}
      </group>

      {/* 3. Gimbal rings: 4 segmented metal rings on different axes */}
      <group ref={ring1Ref}>
        {ringSegments.map((rot, i) => (
          <mesh key={i} rotation={[0, 0, rot]}>
            <torusGeometry args={[1.18, 0.026, 10, 28, Math.PI * 0.41]} />
            <meshStandardMaterial color="#B8BEC4" metalness={0.92} roughness={0.2} />
          </mesh>
        ))}
      </group>
      <group ref={ring2Ref}>
        {ringSegments.map((rot, i) => (
          <mesh key={i} rotation={[0, 0, rot]}>
            <torusGeometry args={[1.42, 0.022, 10, 28, Math.PI * 0.39]} />
            <meshStandardMaterial color="#6D7680" metalness={0.88} roughness={0.28} />
          </mesh>
        ))}
      </group>
      <group ref={ring3Ref}>
        {ringSegments.map((rot, i) => (
          <mesh key={i} rotation={[0, 0, rot]}>
            <torusGeometry args={[1.66, 0.018, 8, 28, Math.PI * 0.42]} />
            <meshStandardMaterial color="#B8BEC4" metalness={0.9} roughness={0.22} />
          </mesh>
        ))}
      </group>
      <group ref={ring4Ref}>
        {ringSegments.map((rot, i) => (
          <mesh key={i} rotation={[0, 0, rot]}>
            <torusGeometry args={[1.88, 0.014, 8, 28, Math.PI * 0.36]} />
            <meshStandardMaterial color="#2A2F34" metalness={0.85} roughness={0.35} />
          </mesh>
        ))}
      </group>

      {/* 4. Armature plates: Graphite architectural shell segments */}
      {PLATE_DIRS.map((_, idx) => (
        <group
          key={idx}
          ref={(el) => {
            plateRefs.current[idx] = el
          }}
        >
          <mesh>
            <boxGeometry args={[0.46, 0.32, 0.045]} />
            <meshStandardMaterial color="#22262B" metalness={0.78} roughness={0.36} />
          </mesh>
          <mesh position={[0, 0.13, 0.025]}>
            <boxGeometry args={[0.28, 0.018, 0.015]} />
            <meshStandardMaterial color="#B8BEC4" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* 5. Orbitals: Small nodes on thin tracks */}
      <group ref={orbitalGroupRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.95, 0.006, 6, 72]} />
          <meshBasicMaterial color="#929AA3" transparent opacity={0.35} />
        </mesh>
        {ORBITAL_ANGLES.map((_, idx) => (
          <group
            key={idx}
            ref={(el) => {
              orbitalNodeRefs.current[idx] = el
            }}
          >
            <mesh>
              <octahedronGeometry args={[0.075, 0]} />
              <meshStandardMaterial
                color="#B8BEC4"
                emissive="#3DF58A"
                emissiveIntensity={0.65}
                metalness={0.85}
                roughness={0.2}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* 6. Filaments: Fine connecting lines with travelling light */}
      <lineSegments geometry={filamentGeo}>
        <lineBasicMaterial ref={filamentMatRef} color="#3DF58A" transparent opacity={0} />
      </lineSegments>
      {filamentPaths.map((_, idx) => (
        <mesh
          key={`bead-${idx}`}
          ref={(el) => {
            filamentBeadRefs.current[idx] = el
          }}
        >
          <sphereGeometry args={[0.026, 8, 8]} />
          <meshBasicMaterial color="#3DF58A" />
        </mesh>
      ))}
    </group>
  )
}
