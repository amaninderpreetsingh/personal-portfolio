import { Hero, About, Skills, Contact } from '@/components/sections'
import { PageTransition } from '@/components/animations'

export function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <About />
      <Skills />
      <Contact />
    </PageTransition>
  )
}
