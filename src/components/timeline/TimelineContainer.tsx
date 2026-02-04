import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { TimelineEntry } from '@/types'
import { TimelineEntryComponent } from './TimelineEntry'

interface TimelineContainerProps {
  entries: TimelineEntry[]
}

export function TimelineContainer({ entries }: TimelineContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <div ref={containerRef} className="relative">
      {/* Desktop: Central timeline line */}
      <div className="hidden md:block absolute left-5 top-0 bottom-0 w-1">
        {/* Background line */}
        <div className="absolute inset-0 bg-(--color-border) rounded-full" />

        {/* Animated progress line */}
        <motion.div
          style={{ scaleY: smoothProgress }}
          className="absolute inset-0 bg-gradient-to-b from-(--color-primary) via-(--color-accent) to-(--color-primary) rounded-full origin-top"
        />
      </div>

      {/* Timeline entries */}
      <div className="relative space-y-0">
        {entries.map((entry, index) => (
          <TimelineEntryComponent
            key={entry.id}
            entry={entry}
            index={index}
            isLast={index === entries.length - 1}
          />
        ))}
      </div>

      {/* End marker */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative z-10 w-4 h-4 rounded-full bg-gradient-to-r from-(--color-primary) to-(--color-accent) ml-3 md:ml-3 shadow-lg"
      />
    </div>
  )
}
