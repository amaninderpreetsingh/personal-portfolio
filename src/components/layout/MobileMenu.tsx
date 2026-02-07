import { motion, AnimatePresence } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { navItems } from './Navigation'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const location = useLocation()
  const navigate = useNavigate()

  const handleClick = (href: string, isRoute?: boolean) => {
    if (isRoute) {
      navigate(href)
    } else {
      const hash = href.replace('/', '')
      if (location.pathname === '/') {
        const element = document.querySelector(hash)
        element?.scrollIntoView({ behavior: 'smooth' })
      } else {
        navigate(href)
      }
    }
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
          />

          {/* Menu panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-0 right-0 h-full w-64 bg-(--color-background) border-l border-(--color-border) z-50 md:hidden"
          >
            <div className="flex justify-end p-4">
              <button
                onClick={onClose}
                className="p-2 hover:bg-(--color-border) rounded-lg transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col px-6 gap-2">
              {navItems.map((item) => (
                <div key={item.href} className="flex flex-col">
                  <button
                    onClick={() => handleClick(item.href, item.isRoute)}
                    className="py-3 text-lg font-medium text-(--color-muted-foreground) hover:text-(--color-foreground) transition-colors text-left"
                  >
                    {item.label}
                  </button>

                  {item.children && (
                    <div className="flex flex-col pl-4 gap-2 border-l border-white/10 ml-2">
                      {item.children.map((child) => (
                        <button
                          key={child.href}
                          onClick={() => handleClick(child.href, child.isRoute)}
                          className="py-2 text-base font-medium text-(--color-muted-foreground) hover:text-(--color-foreground) transition-colors text-left"
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
