import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '@/utils/cn'

interface NavItem {
  label: string
  href: string
  isRoute?: boolean
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/', isRoute: true },
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/projects', isRoute: true },
  { label: 'Contact', href: '/#contact' },
]

interface NavigationProps {
  className?: string
}

export function Navigation({ className }: NavigationProps) {
  const location = useLocation()

  const handleHashClick = (e: React.MouseEvent, href: string) => {
    const hash = href.replace('/', '')
    if (location.pathname === '/') {
      e.preventDefault()
      const element = document.querySelector(hash)
      element?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className={cn('hidden md:flex items-center gap-8', className)}>
      {navItems.map((item) =>
        item.isRoute ? (
          <NavLink
            key={item.href}
            to={item.href}
            className={({ isActive }) =>
              cn(
                'transition-colors font-medium',
                isActive
                  ? 'text-(--color-primary)'
                  : 'text-(--color-muted-foreground) hover:text-(--color-foreground)'
              )
            }
          >
            {item.label}
          </NavLink>
        ) : (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => handleHashClick(e, item.href)}
            className="text-(--color-muted-foreground) hover:text-(--color-foreground) transition-colors font-medium"
          >
            {item.label}
          </a>
        )
      )}
    </nav>
  )
}

export { navItems }
