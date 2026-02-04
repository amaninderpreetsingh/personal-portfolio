import { cn } from '@/utils/cn'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

interface NavigationProps {
  className?: string
}

export function Navigation({ className }: NavigationProps) {
  return (
    <nav className={cn('hidden md:flex items-center gap-8', className)}>
      {navItems.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="text-(--color-muted) hover:text-(--color-foreground) transition-colors font-medium"
        >
          {item.label}
        </a>
      ))}
    </nav>
  )
}

export { navItems }
