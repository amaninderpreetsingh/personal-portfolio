import { Container, SectionHeading } from '@/components/common'
import { FadeIn } from '@/components/animations'
import { siteConfig } from '@/config'
import { Briefcase, GraduationCap, Code2, Building2 } from 'lucide-react'

const stats = [
  {
    icon: Briefcase,
    value: siteConfig.stats.yearsExperience,
    label: 'Years Experience',
  },
  {
    icon: Code2,
    value: siteConfig.stats.projectsDelivered,
    label: 'Projects Delivered',
  },
  {
    icon: Building2,
    value: siteConfig.stats.currentCompany,
    label: 'Current Company',
  },
  {
    icon: GraduationCap,
    value: siteConfig.stats.education,
    label: 'Education',
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-32">
      <Container>
        <FadeIn>
          <SectionHeading
            title="About Me"
            subtitle="Software Engineer passionate about building scalable solutions"
          />
        </FadeIn>

        <div className="max-w-4xl mx-auto">
          {/* Bio */}
          <FadeIn delay={0.1}>
            <div className="space-y-4 mb-12">
              {siteConfig.about.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-lg text-(--color-muted-foreground) leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </FadeIn>

          {/* Stats Grid */}
          <FadeIn delay={0.2}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <div
                    key={stat.label}
                    className="text-center p-6 rounded-xl bg-(--color-foreground)/5 border border-(--color-border) hover:border-(--color-primary)/50 transition-colors"
                  >
                    <Icon className="w-6 h-6 mx-auto mb-3 text-(--color-primary)" />
                    <div className="text-2xl font-bold text-(--color-foreground) mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-(--color-muted-foreground)">{stat.label}</div>
                  </div>
                )
              })}
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
