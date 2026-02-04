import { Hero, BentoSection, Contact } from '@/components/sections'
import { PageTransition } from '@/components/animations'

export function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <BentoSection />
      <Contact />
    </PageTransition>
  )
}
