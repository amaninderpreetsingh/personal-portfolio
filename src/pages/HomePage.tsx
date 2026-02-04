import { Hero, TimelineSection, Contact } from '@/components/sections'
import { PageTransition } from '@/components/animations'

export function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <TimelineSection />
      <Contact />
    </PageTransition>
  )
}
