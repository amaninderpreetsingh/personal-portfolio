import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Hero, About, Skills, Contact } from '@/components/sections'
import { PageTransition } from '@/components/animations'

export function HomePage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash)
      if (element) {
        // Small timeout to allow potential layout shifts or mounting
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      }
    }
  }, [hash])

  return (
    <PageTransition>
      <Hero />
      <About />
      <Skills />
      <Contact />
    </PageTransition>
  )
}
