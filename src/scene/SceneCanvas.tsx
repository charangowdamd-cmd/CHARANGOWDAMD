import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import type { EnvironmentState } from '../hooks/useEnvironment'
import { scrollState } from '../scroll/scrollState'
import { EngineeringCore } from './EngineeringCore'
import { CoreParticles } from './CoreParticles'
import { StaticCoreFallback } from './StaticCoreFallback'

interface SceneCanvasProps {
  env: EnvironmentState
}

export default function SceneCanvas({ env }: SceneCanvasProps) {
  const [contextLost, setContextLost] = useState(false)
  const [tabVisible, setTabVisible] = useState(true)

  useEffect(() => {
    const onVisibility = () => {
      const visible = !document.hidden
      scrollState.isTabVisible = visible
      setTabVisible(visible)
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  if (!env.webglSupported || contextLost) {
    return <StaticCoreFallback />
  }

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={env.dpr}
        camera={{ position: [0, 0.15, 6.4], fov: 40, near: 0.1, far: 50 }}
        frameloop={tabVisible ? 'always' : 'demand'}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement
          const onLost = (e: Event) => {
            e.preventDefault()
            setContextLost(true)
          }
          canvas.addEventListener('webglcontextlost', onLost, false)
        }}
      >
        <ambientLight intensity={0.28} />
        <directionalLight position={[5, 6, 5]} intensity={1.8} color="#F2F4F5" />
        <directionalLight position={[-5, 2, -4]} intensity={1.1} color="#B8BEC4" />
        <pointLight position={[0, -3.5, 2]} intensity={0.85} color="#3DF58A" distance={10} />

        {/* Procedural studio environment for crisp PBR metal reflections */}
        <Environment resolution={128}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer form="rect" intensity={2.2} position={[0, 5, -5]} scale={[8, 2, 1]} color="#F2F4F5" />
            <Lightformer form="rect" intensity={1.2} position={[-5, 1, 2]} scale={[5, 1.5, 1]} color="#B8BEC4" />
            <Lightformer form="rect" intensity={0.9} position={[5, -2, 3]} scale={[4, 1, 1]} color="#3DF58A" />
          </group>
        </Environment>

        <EngineeringCore reducedMotion={env.reducedMotion} isMobile={env.isMobile} />
        <CoreParticles count={env.particleCount} reducedMotion={env.reducedMotion} />

        {!env.isMobile && (
          <ContactShadows
            position={[0, -2.35, 0]}
            opacity={0.38}
            scale={10}
            blur={2.4}
            far={4.5}
            color="#000000"
          />
        )}
      </Canvas>
    </div>
  )
}
