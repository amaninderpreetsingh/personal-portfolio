import { ScrollControls, Scroll, Stars } from '@react-three/drei'
import { SceneLighting } from './SceneLighting'
import { CubeNode } from './CubeNode'
import { ParticleGrid } from './ParticleGrid'
import { CameraController } from './CameraController'

interface Scene3DContentProps {
  theme: 'light' | 'dark'
  particleCount?: number
}

export function Scene3DContent({ theme, particleCount = 200 }: Scene3DContentProps) {
  return (
    <ScrollControls pages={4} damping={0.1}>
      <Scroll>
        {/* Lighting */}
        <SceneLighting theme={theme} />

        {/* Background stars for dark mode */}
        {theme === 'dark' && (
          <Stars
            radius={100}
            depth={50}
            count={1000}
            factor={4}
            saturation={0}
            fade
            speed={0.5}
          />
        )}

        {/* Main 3D elements */}
        <CubeNode theme={theme} />
        <ParticleGrid theme={theme} count={particleCount} />

        {/* Camera movement */}
        <CameraController />
      </Scroll>
    </ScrollControls>
  )
}
