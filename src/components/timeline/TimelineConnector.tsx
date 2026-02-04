import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

interface TimelineConnectorProps {
  className?: string
}

export function TimelineConnector({ className = '' }: TimelineConnectorProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  })

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div
      ref={containerRef}
      className={`hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-1 ${className}`}
    >
      {/* Background line */}
      <div className="absolute inset-0 bg-(--color-border) rounded-full" />

      {/* Animated progress line */}
      <motion.div
        style={{ scaleY }}
        className="absolute inset-0 bg-gradient-to-b from-(--color-primary) via-(--color-accent) to-(--color-primary) rounded-full origin-top"
      />

      {/* Glowing effect */}
      <motion.div
        style={{ scaleY }}
        className="absolute inset-0 bg-gradient-to-b from-(--color-primary) to-(--color-accent) rounded-full origin-top blur-sm opacity-50"
      />
    </div>
  )
}
