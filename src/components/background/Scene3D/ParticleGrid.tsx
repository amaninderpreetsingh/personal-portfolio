import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useScroll, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

interface ParticleGridProps {
  theme: 'light' | 'dark'
  count?: number
}

export function ParticleGrid({ theme, count = 200 }: ParticleGridProps) {
  const pointsRef = useRef<THREE.Points>(null)
  const scroll = useScroll()

  // Generate initial particle positions
  const { positions, targetPositions } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const targets = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3

      // Start clustered around origin (cube position)
      pos[i3] = (Math.random() - 0.5) * 2
      pos[i3 + 1] = (Math.random() - 0.5) * 2
      pos[i3 + 2] = (Math.random() - 0.5) * 2

      // Target: spread into a 3D grid/network
      targets[i3] = (Math.random() - 0.5) * 30
      targets[i3 + 1] = (Math.random() - 0.5) * 20
      targets[i3 + 2] = (Math.random() - 0.5) * 25
    }

    return { positions: pos, targetPositions: targets }
  }, [count])

  useFrame((state) => {
    if (!pointsRef.current) return

    const progress = scroll.offset
    const spreadStart = 0.1
    const spreadEnd = 0.5

    // Calculate spread progress
    const spreadProgress = Math.max(
      0,
      Math.min(1, (progress - spreadStart) / (spreadEnd - spreadStart))
    )

    // Easing function for smooth transition
    const easedProgress = 1 - Math.pow(1 - spreadProgress, 3)

    // Update particle positions
    const posArray = pointsRef.current.geometry.attributes.position
      .array as Float32Array

    for (let i = 0; i < count; i++) {
      const i3 = i * 3

      // Lerp from initial to target position
      posArray[i3] = THREE.MathUtils.lerp(
        positions[i3],
        targetPositions[i3],
        easedProgress
      )
      posArray[i3 + 1] = THREE.MathUtils.lerp(
        positions[i3 + 1],
        targetPositions[i3 + 1],
        easedProgress
      )
      posArray[i3 + 2] = THREE.MathUtils.lerp(
        positions[i3 + 2],
        targetPositions[i3 + 2],
        easedProgress
      )

      // Add subtle floating animation when spread
      if (easedProgress > 0.5) {
        const floatAmount = easedProgress - 0.5
        posArray[i3 + 1] +=
          Math.sin(state.clock.elapsedTime + i * 0.1) * floatAmount * 0.3
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  const particleColor = theme === 'dark' ? '#ffffff' : '#1a1a2e'

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={particleColor}
        size={0.08}
        sizeAttenuation
        depthWrite={false}
        opacity={theme === 'dark' ? 0.6 : 0.4}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  )
}
