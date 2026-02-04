import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Preload, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { useTheme } from '@/context/ThemeContext'
import { useWindowSize, useScrollProgress } from '@/hooks'

// Glowing Cube Component
function CubeNode({ theme, scrollProgress }: { theme: 'light' | 'dark'; scrollProgress: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const emissiveColor = theme === 'dark' ? '#3b82f6' : '#6366f1'

  useFrame((state) => {
    if (!meshRef.current) return

    const dissolveStart = 0.05
    const dissolveEnd = 0.3
    const dissolveProgress = Math.max(0, Math.min(1, (scrollProgress - dissolveStart) / (dissolveEnd - dissolveStart)))

    // Scale and visibility
    const scale = Math.max(0.01, 1 - dissolveProgress * 0.9)
    meshRef.current.scale.setScalar(scale)

    // Rotation
    meshRef.current.rotation.x += 0.003
    meshRef.current.rotation.y += 0.005

    // Floating motion
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3

    // Material opacity
    const material = meshRef.current.material as THREE.MeshStandardMaterial
    if (material) {
      material.opacity = Math.max(0.1, 1 - dissolveProgress)
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <boxGeometry args={[2.5, 2.5, 2.5]} />
      <meshStandardMaterial
        color={theme === 'dark' ? '#1a1a2e' : '#e0e0f0'}
        emissive={emissiveColor}
        emissiveIntensity={2}
        metalness={0.9}
        roughness={0.1}
        transparent
        opacity={1}
      />
    </mesh>
  )
}

// Particle Grid Component
function ParticleGrid({ theme, scrollProgress, count = 150 }: { theme: 'light' | 'dark'; scrollProgress: number; count?: number }) {
  const pointsRef = useRef<THREE.Points>(null)

  const { positions, targetPositions } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const targets = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      // Start clustered
      pos[i3] = (Math.random() - 0.5) * 3
      pos[i3 + 1] = (Math.random() - 0.5) * 3
      pos[i3 + 2] = (Math.random() - 0.5) * 3

      // Target: spread into network
      targets[i3] = (Math.random() - 0.5) * 25
      targets[i3 + 1] = (Math.random() - 0.5) * 15
      targets[i3 + 2] = (Math.random() - 0.5) * 20
    }
    return { positions: pos, targetPositions: targets }
  }, [count])

  useFrame((state) => {
    if (!pointsRef.current) return

    const spreadStart = 0.1
    const spreadEnd = 0.5
    const spreadProgress = Math.max(0, Math.min(1, (scrollProgress - spreadStart) / (spreadEnd - spreadStart)))
    const easedProgress = 1 - Math.pow(1 - spreadProgress, 3)

    const posArray = pointsRef.current.geometry.attributes.position.array as Float32Array

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      posArray[i3] = THREE.MathUtils.lerp(positions[i3], targetPositions[i3], easedProgress)
      posArray[i3 + 1] = THREE.MathUtils.lerp(positions[i3 + 1], targetPositions[i3 + 1], easedProgress)
      posArray[i3 + 2] = THREE.MathUtils.lerp(positions[i3 + 2], targetPositions[i3 + 2], easedProgress)

      // Floating animation when spread
      if (easedProgress > 0.3) {
        posArray[i3 + 1] += Math.sin(state.clock.elapsedTime * 0.5 + i * 0.1) * easedProgress * 0.2
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        color={theme === 'dark' ? '#ffffff' : '#3b82f6'}
        transparent
        opacity={theme === 'dark' ? 0.7 : 0.5}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// Camera Controller
function CameraController({ scrollProgress }: { scrollProgress: number }) {
  const cameraPositions = [
    { pos: [0, 0, 8], target: [0, 0, 0] },
    { pos: [4, 2, 7], target: [0, 0, 0] },
    { pos: [-2, 0, 5], target: [0, 0, -2] },
    { pos: [-3, 1, 7], target: [0, 0, 0] },
  ]

  useFrame(({ camera }) => {
    const sectionCount = cameraPositions.length - 1
    const sectionProgress = scrollProgress * sectionCount
    const currentSection = Math.floor(sectionProgress)
    const nextSection = Math.min(currentSection + 1, sectionCount)
    const t = sectionProgress - currentSection
    const easedT = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2

    const current = cameraPositions[currentSection]
    const next = cameraPositions[nextSection]

    camera.position.x = THREE.MathUtils.lerp(current.pos[0], next.pos[0], easedT)
    camera.position.y = THREE.MathUtils.lerp(current.pos[1], next.pos[1], easedT)
    camera.position.z = THREE.MathUtils.lerp(current.pos[2], next.pos[2], easedT)

    const targetX = THREE.MathUtils.lerp(current.target[0], next.target[0], easedT)
    const targetY = THREE.MathUtils.lerp(current.target[1], next.target[1], easedT)
    const targetZ = THREE.MathUtils.lerp(current.target[2], next.target[2], easedT)
    camera.lookAt(targetX, targetY, targetZ)
  })

  return null
}

// Scene Lighting
function SceneLighting({ theme }: { theme: 'light' | 'dark' }) {
  const isDark = theme === 'dark'
  return (
    <>
      <ambientLight intensity={isDark ? 0.4 : 0.7} />
      <pointLight position={[10, 10, 10]} intensity={isDark ? 1.2 : 1} color={isDark ? '#ffffff' : '#f0f0f0'} />
      <pointLight position={[-10, -10, -10]} intensity={isDark ? 0.4 : 0.3} color={isDark ? '#3b82f6' : '#6366f1'} />
    </>
  )
}

// Main Scene
function Scene({ theme, scrollProgress, particleCount }: { theme: 'light' | 'dark'; scrollProgress: number; particleCount: number }) {
  return (
    <>
      <SceneLighting theme={theme} />
      {theme === 'dark' && (
        <Stars radius={100} depth={50} count={800} factor={4} saturation={0} fade speed={0.3} />
      )}
      <CubeNode theme={theme} scrollProgress={scrollProgress} />
      <ParticleGrid theme={theme} scrollProgress={scrollProgress} count={particleCount} />
      <CameraController scrollProgress={scrollProgress} />
    </>
  )
}

// Main Canvas Export
export function Scene3DCanvas() {
  const { theme } = useTheme()
  const { width } = useWindowSize()
  const scrollProgress = useScrollProgress()

  const particleCount = useMemo(() => {
    if (width < 768) return 80
    if (width < 1024) return 120
    return 150
  }, [width])

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        pointerEvents: 'none',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: width < 768 ? 60 : 50 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <Scene theme={theme} scrollProgress={scrollProgress} particleCount={particleCount} />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  )
}
