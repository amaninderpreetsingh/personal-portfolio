import { Suspense, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { Preload } from '@react-three/drei'
import { useTheme } from '@/context/ThemeContext'
import { useWindowSize } from '@/hooks'
import { Scene3DContent } from './Scene3DContent'

export function Scene3DCanvas() {
  const { theme } = useTheme()
  const { width } = useWindowSize()

  // Adjust particle count based on screen size for performance
  const particleCount = useMemo(() => {
    if (width < 768) return 100 // Mobile
    if (width < 1024) return 150 // Tablet
    return 200 // Desktop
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
        camera={{ position: [0, 0, 10], fov: width < 768 ? 60 : 50 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <Scene3DContent theme={theme} particleCount={particleCount} />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  )
}
