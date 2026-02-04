import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'
import * as THREE from 'three'

// Camera positions for each section
const cameraPositions = [
  { position: new THREE.Vector3(0, 0, 10), target: new THREE.Vector3(0, 0, 0) }, // Hero
  { position: new THREE.Vector3(5, 2, 8), target: new THREE.Vector3(0, 0, 0) }, // About
  { position: new THREE.Vector3(-2, 0, 6), target: new THREE.Vector3(0, 0, -2) }, // Skills
  { position: new THREE.Vector3(-3, 1, 8), target: new THREE.Vector3(0, 0, 0) }, // Contact
]

export function CameraController() {
  const { camera } = useThree()
  const scroll = useScroll()
  const targetPosition = useRef(new THREE.Vector3())
  const targetLookAt = useRef(new THREE.Vector3())

  useFrame(() => {
    const progress = scroll.offset
    const sectionCount = cameraPositions.length - 1

    // Calculate which section we're in
    const sectionProgress = progress * sectionCount
    const currentSection = Math.floor(sectionProgress)
    const nextSection = Math.min(currentSection + 1, sectionCount)
    const t = sectionProgress - currentSection

    // Smooth easing
    const easedT = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2

    // Interpolate camera position
    targetPosition.current.lerpVectors(
      cameraPositions[currentSection].position,
      cameraPositions[nextSection].position,
      easedT
    )

    // Interpolate look-at target
    targetLookAt.current.lerpVectors(
      cameraPositions[currentSection].target,
      cameraPositions[nextSection].target,
      easedT
    )

    // Smooth camera movement
    camera.position.lerp(targetPosition.current, 0.05)
    camera.lookAt(targetLookAt.current)
  })

  return null
}
