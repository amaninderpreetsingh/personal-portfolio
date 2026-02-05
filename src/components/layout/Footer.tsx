import { Github, Linkedin, Mail } from 'lucide-react'
import { Container } from '@/components/common'
import { socialLinks, siteConfig } from '@/config'

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
  twitter: Mail, // fallback
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-(--color-border) py-8">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-(--color-muted-foreground) text-sm">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.platform]
              return (
                <a
                  key={link.platform}
                  href={link.url}
                  target={link.platform !== 'email' ? '_blank' : undefined}
                  rel={link.platform !== 'email' ? 'noopener noreferrer' : undefined}
                  className="text-(--color-muted-foreground) hover:text-(--color-foreground) transition-colors"
                  aria-label={link.label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              )
            })}
          </div>
        </div>
      </Container>
    </footer>
  )
}
