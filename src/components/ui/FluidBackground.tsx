import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { cn } from '@/lib/utils'

export function FluidBackground({ className }: { className?: string }) {
    const { scrollY } = useScroll()

    // Parallax effects for the blobs
    const y1 = useTransform(scrollY, [0, 1000], [0, 200])
    const y2 = useTransform(scrollY, [0, 1000], [0, -150])
    const rotate1 = useTransform(scrollY, [0, 1000], [0, 45])
    const rotate2 = useTransform(scrollY, [0, 1000], [0, -45])

    // Smooth out the motion
    const smoothY1 = useSpring(y1, { stiffness: 100, damping: 30 })
    const smoothY2 = useSpring(y2, { stiffness: 100, damping: 30 })

    return (
        <div className={cn("fixed inset-0 z-[-1] overflow-hidden pointer-events-none", className)}>
            {/* Base gradient layer */}
            <div className="absolute inset-0 bg-(--color-background) transition-colors duration-500" />

            {/* Grid Pattern Overlay */}
            <div
                className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
                style={{
                    backgroundImage: `linear-gradient(to right, var(--color-foreground) 1px, transparent 1px),
                           linear-gradient(to bottom, var(--color-foreground) 1px, transparent 1px)`,
                    backgroundSize: '4rem 4rem',
                }}
            />

            {/* Fluid Blobs */}
            <motion.div
                style={{ y: smoothY1, rotate: rotate1 }}
                className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] rounded-full mix-blend-multiply filter blur-[80px] opacity-40 animate-blob bg-purple-300 dark:bg-purple-600/40 dark:mix-blend-screen"
            />

            <motion.div
                style={{ y: smoothY2, rotate: rotate2 }}
                className="absolute top-[20%] -right-[10%] w-[60vw] h-[60vw] rounded-full mix-blend-multiply filter blur-[80px] opacity-40 animate-blob animation-delay-2000 bg-cyan-300 dark:bg-cyan-600/40 dark:mix-blend-screen"
            />

            <div className="absolute -bottom-[20%] left-[20%] w-[50vw] h-[50vw] rounded-full mix-blend-multiply filter blur-[80px] opacity-40 animate-blob animation-delay-4000 bg-indigo-300 dark:bg-indigo-600/40 dark:mix-blend-screen" />

            <div className="absolute bottom-[10%] -right-[10%] w-[40vw] h-[40vw] rounded-full mix-blend-multiply filter blur-[80px] opacity-30 animate-blob animation-delay-4000 bg-pink-300 dark:bg-pink-600/40 dark:mix-blend-screen" />

            {/* Noise texture for texture */}
            <div className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03] pointer-events-none mix-blend-overlay"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
            />
        </div>
    )
}
