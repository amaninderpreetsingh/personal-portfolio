import { Mail, Github, Linkedin } from 'lucide-react'
import { Container, SectionHeading, Button } from '@/components/common'
import { FadeIn } from '@/components/animations'
import { siteConfig, socialLinks } from '@/config'

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
  twitter: Mail,
}

export function Contact() {
  const emailLink = socialLinks.find((link) => link.platform === 'email')

  return (
    <section id="contact" className="py-20 lg:py-32 bg-(--color-foreground)/5">
      <Container>
        <FadeIn>
          <SectionHeading
            title="Get In Touch"
            subtitle="I'm currently open to new opportunities"
          />
        </FadeIn>

        <div className="max-w-2xl mx-auto text-center">
          <FadeIn delay={0.1}>
            <p className="text-lg text-(--color-muted) mb-8">
              Whether you have a question, want to discuss a project, or just want to say hi,
              feel free to reach out. I'll do my best to get back to you!
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <Button
              size="lg"
              leftIcon={<Mail className="w-5 h-5" />}
              onClick={() => window.open(`mailto:${siteConfig.email}`, '_blank')}
            >
              Say Hello
            </Button>
          </FadeIn>

          {/* Social Links */}
          <FadeIn delay={0.3}>
            <div className="mt-12 flex justify-center gap-6">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.platform]
                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target={link.platform !== 'email' ? '_blank' : undefined}
                    rel={link.platform !== 'email' ? 'noopener noreferrer' : undefined}
                    className="p-3 rounded-full border border-(--color-border) text-(--color-muted) hover:text-(--color-primary) hover:border-(--color-primary) transition-colors"
                    aria-label={link.label}
                  >
                    <Icon className="w-6 h-6" />
                  </a>
                )
              })}
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <p className="mt-8 text-sm text-(--color-muted)">
              {siteConfig.email}
            </p>
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
