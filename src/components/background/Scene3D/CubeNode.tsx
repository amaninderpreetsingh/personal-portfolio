import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'
import * as THREE from 'three'

interface CubeNodeProps {
  theme: 'light' | 'dark'
}

export function CubeNode({ theme }: CubeNodeProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const scroll = useScroll()

  const emissiveColor = useMemo(
    () => (theme === 'dark' ? '#3b82f6' : '#6366f1'),
    [theme]
  )

  useFrame((state) => {
    if (!meshRef.current) return

    const progress = scroll.offset
    const dissolveStart = 0.1
    const dissolveEnd = 0.35

    // Calculate dissolve progress (0 to 1)
    const dissolveProgress = Math.max(
      0,
      Math.min(1, (progress - dissolveStart) / (dissolveEnd - dissolveStart))
    )

    // Scale down as it dissolves
    const scale = Math.max(0, 1 - dissolveProgress)
    meshRef.current.scale.setScalar(scale)

    // Rotation animation
    meshRef.current.rotation.x += 0.005
    meshRef.current.rotation.y += 0.008

    // Subtle floating motion
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2

    // Opacity fade
    const material = meshRef.current.material as THREE.MeshStandardMaterial
    if (material) {
      material.opacity = 1 - dissolveProgress * 0.5
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial
        color={theme === 'dark' ? '#1a1a2e' : '#f0f0f5'}
        emissive={emissiveColor}
        emissiveIntensity={1.5}
        metalness={0.8}
        roughness={0.2}
        transparent
        opacity={1}
      />
    </mesh>
  )
}
