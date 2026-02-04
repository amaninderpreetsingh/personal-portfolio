import { useEffect, useRef, useMemo, useCallback } from 'react'
import { useMousePosition } from '@/hooks/useMousePosition'
import { useWindowSize } from '@/hooks/useWindowSize'
import { useTheme } from '@/context/ThemeContext'

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
}

interface FloatingParticlesProps {
  className?: string
}

export function FloatingParticles({ className }: FloatingParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const animationRef = useRef<number>()
  const scrollRef = useRef(0)

  const { normalizedX, normalizedY } = useMousePosition()
  const { width, height } = useWindowSize()
  const { theme } = useTheme()

  // Adjust particle count based on screen size
  const particleCount = useMemo(() => {
    if (width < 768) return 20
    if (width < 1024) return 35
    return 50
  }, [width])

  // Initialize particles
  useEffect(() => {
    const particles: Particle[] = []
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1,
      })
    }
    particlesRef.current = particles
  }, [particleCount, width, height])

  // Handle scroll for parallax effect
  useEffect(() => {
    const handleScroll = () => {
      scrollRef.current = window.scrollY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Animation loop
  const animate = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Clear canvas
    ctx.clearRect(0, 0, width, height)

    // Set particle color based on theme
    const particleColor = theme === 'dark'
      ? 'rgba(255, 255, 255,'
      : 'rgba(0, 0, 0,'

    // Mouse influence strength
    const mouseInfluence = 30

    // Scroll parallax factor
    const scrollFactor = scrollRef.current * 0.1

    particlesRef.current.forEach((particle) => {
      // Update position with drift
      particle.x += particle.speedX
      particle.y += particle.speedY

      // Apply mouse parallax (larger particles move more)
      const mouseOffsetX = normalizedX * mouseInfluence * (particle.size / 3)
      const mouseOffsetY = normalizedY * mouseInfluence * (particle.size / 3)

      // Apply scroll parallax (creates depth effect)
      const scrollOffsetY = scrollFactor * (particle.size / 2)

      // Wrap around edges
      let drawX = (particle.x + mouseOffsetX + width) % width
      let drawY = (particle.y + mouseOffsetY - scrollOffsetY + height * 2) % height

      // Draw particle
      ctx.beginPath()
      ctx.arc(drawX, drawY, particle.size, 0, Math.PI * 2)
      ctx.fillStyle = `${particleColor}${particle.opacity})`
      ctx.fill()
    })

    animationRef.current = requestAnimationFrame(animate)
  }, [width, height, normalizedX, normalizedY, theme])

  // Start animation
  useEffect(() => {
    const canvas = canvasRef.current
    if (canvas) {
      canvas.width = width
      canvas.height = height
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [animate, width, height])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: -1,
      }}
    />
  )
}
