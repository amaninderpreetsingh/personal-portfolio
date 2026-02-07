import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-(--color-border) bg-(--color-background) p-6',
        hover && 'transition-all duration-300 hover:border-(--color-primary)/50 hover:shadow-lg hover:shadow-(--color-primary)/5',
        className
      )}
    >
      {children}
    </div>
  )
}
