import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ScrollRevealProps {
    children: React.ReactNode
    className?: string
    delay?: number
    duration?: number
    threshold?: number
    once?: boolean
    direction?: 'up' | 'down' | 'left' | 'right'
    distance?: number
}

export function ScrollReveal({
    children,
    className,
    delay = 0,
    duration = 0.5,
    threshold = 0.2,
    once = true,
    direction = 'up',
    distance = 30
}: ScrollRevealProps) {
    const ref = useRef(null)
    const isInView = useInView(ref, { amount: threshold, once })

    const getDirectionOffset = () => {
        switch (direction) {
            case 'up': return { y: distance }
            case 'down': return { y: -distance }
            case 'left': return { x: distance }
            case 'right': return { x: -distance }
            default: return { y: distance }
        }
    }

    const initial = {
        opacity: 0,
        ...getDirectionOffset()
    }

    const animate = isInView ? {
        opacity: 1,
        x: 0,
        y: 0
    } : initial

    return (
        <motion.div
            ref={ref}
            initial={initial}
            animate={animate}
            transition={{
                duration,
                delay,
                ease: [0.21, 0.47, 0.32, 0.98] // Smooth custom bezier
            }}
            className={cn(className)}
        >
            {children}
        </motion.div>
    )
}
