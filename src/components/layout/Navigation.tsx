import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  href: string
  isRoute?: boolean
  children?: NavItem[]
}

const navItems: NavItem[] = [
  {
    label: 'Home',
    href: '/',
    isRoute: true,
    children: [
      { label: 'About', href: '/#about' },
      { label: 'Skills', href: '/#skills' },
      { label: 'Contact', href: '/#contact' },
    ]
  },
  { label: 'Projects', href: '/projects', isRoute: true },
]

interface NavigationProps {
  className?: string
}

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export function Navigation({ className }: NavigationProps) {
  const location = useLocation()
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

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
      {navItems.map((item, index) => (
        <div
          key={item.href}
          className="relative"
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {item.isRoute ? (
            <NavLink
              to={item.href}
              className={({ isActive }) =>
                cn(
                  'transition-colors font-medium flex items-center gap-1',
                  isActive
                    ? 'text-(--color-primary)'
                    : 'text-(--color-muted-foreground) hover:text-(--color-foreground)'
                )
              }
            >
              {item.label}
              {item.children && <ChevronDown className="w-4 h-4" />}
            </NavLink>
          ) : (
            <a
              href={item.href}
              onClick={(e) => handleHashClick(e, item.href)}
              className="text-(--color-muted-foreground) hover:text-(--color-foreground) transition-colors font-medium flex items-center gap-1"
            >
              {item.label}
              {item.children && <ChevronDown className="w-4 h-4" />}
            </a>
          )}

          <AnimatePresence>
            {item.children && hoveredIndex === index && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="absolute top-full left-0 mt-2 w-48 py-2 bg-card/80 backdrop-blur-xl border border-white/10 rounded-xl shadow-xl z-50"
              >
                {item.children.map((child) => (
                  <a
                    key={child.href}
                    href={child.href}
                    onClick={(e) => handleHashClick(e, child.href)}
                    className="block px-4 py-2 text-sm text-(--color-muted-foreground) hover:text-(--color-foreground) hover:bg-white/5 transition-colors"
                  >
                    {child.label}
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </nav>
  )
}

export { navItems }
