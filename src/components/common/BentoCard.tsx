import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

type BentoSize = '1x1' | '2x1' | '1x2' | '2x2'

interface BentoCardProps {
  children: ReactNode
  size?: BentoSize
  className?: string
  delay?: number
}

const sizeClasses: Record<BentoSize, string> = {
  '1x1': 'col-span-1 row-span-1',
  '2x1': 'col-span-1 sm:col-span-2 row-span-1',
  '1x2': 'col-span-1 row-span-2',
  '2x2': 'col-span-1 sm:col-span-2 row-span-2',
}

export function BentoCard({ children, size = '1x1', className, delay = 0 }: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      whileHover={{
        scale: 1.02,
        y: -4,
        transition: { duration: 0.2 }
      }}
      className={cn(
        'rounded-2xl border border-(--color-border) bg-(--color-background)/80 backdrop-blur-sm',
        'p-6 overflow-hidden relative',
        'transition-shadow duration-300',
        'hover:shadow-lg hover:shadow-(--color-primary)/10 hover:border-(--color-primary)/30',
        sizeClasses[size],
        className
      )}
    >
      {children}
    </motion.div>
  )
}
