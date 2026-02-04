interface SceneLightingProps {
  theme: 'light' | 'dark'
}

export function SceneLighting({ theme }: SceneLightingProps) {
  const isDark = theme === 'dark'

  return (
    <>
      {/* Ambient light for base illumination */}
      <ambientLight intensity={isDark ? 0.3 : 0.6} />

      {/* Main point light */}
      <pointLight
        position={[10, 10, 10]}
        intensity={isDark ? 1 : 0.8}
        color={isDark ? '#ffffff' : '#f0f0f0'}
      />

      {/* Secondary fill light */}
      <pointLight
        position={[-10, -10, -10]}
        intensity={isDark ? 0.3 : 0.2}
        color={isDark ? '#3b82f6' : '#6366f1'}
      />

      {/* Accent light for depth */}
      <spotLight
        position={[0, 20, 0]}
        intensity={isDark ? 0.5 : 0.3}
        angle={0.3}
        penumbra={1}
        color={isDark ? '#8b5cf6' : '#a78bfa'}
      />
    </>
  )
}
