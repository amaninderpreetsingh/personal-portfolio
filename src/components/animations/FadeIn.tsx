import { ReactNode } from 'react'
import { motion } from 'framer-motion'

type Direction = 'up' | 'down' | 'left' | 'right'

interface FadeInProps {
    children: ReactNode
    direction?: Direction
    delay?: number
    duration?: number
    className?: string
}

const directionOffset = {
    up: { y: 40 },
    down: { y: -40 },
    left: { x: 40 },
    right: { x: -40 },
}

export function FadeIn({
    children,
    direction = 'up',
    delay = 0,
    duration = 0.5,
    className,
}: FadeInProps) {
    return (
        <motion.div
            initial={{ opacity: 0, ...directionOffset[direction] }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration, delay, ease: 'easeOut' }}
            className={className}
        >
            {children}
        </motion.div>
    )
}
