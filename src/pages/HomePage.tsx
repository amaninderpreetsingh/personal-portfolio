import { Hero, AboutSection, SkillsSection, Contact } from '@/components/sections'
import { PageTransition } from '@/components/animations'

export function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <AboutSection />
      <SkillsSection />
      <Contact />
    </PageTransition>
  )
}
