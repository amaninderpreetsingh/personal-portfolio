import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Fragment } from 'react'

export interface NavItem {
  label: string
  href: string
  isRoute?: boolean
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/', isRoute: true },
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Projects', href: '/projects', isRoute: true },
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
      {navItems.map((item) => {
        const isProjects = item.label === 'Projects'

        return (
          <Fragment key={item.href}>
            {isProjects && (
              <div className="h-6 w-px bg-(--color-foreground)" />
            )}
            {item.isRoute ? (
              <NavLink
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'transition-colors font-medium text-sm',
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
                href={item.href}
                onClick={(e) => handleHashClick(e, item.href)}
                className="text-sm font-medium text-(--color-muted-foreground) hover:text-(--color-foreground) transition-colors"
              >
                {item.label}
              </a>
            )}
          </Fragment>
        )
      })}
    </nav>
  )
}

export { navItems }
