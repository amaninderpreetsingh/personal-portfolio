import { FileText } from 'lucide-react'
import { Container, SectionHeading, Button } from '@/components/common'
import { FadeIn } from '@/components/animations'
import { siteConfig } from '@/config'

export function About() {
  return (
    <section id="about" className="py-20 lg:py-32">
      <Container>
        <FadeIn>
          <SectionHeading
            title="About Me"
            subtitle="Get to know my background and experience"
          />
        </FadeIn>

        <div className="max-w-3xl mx-auto">
          <FadeIn delay={0.1}>
            <div className="space-y-6 text-lg text-(--color-muted) leading-relaxed">
              {siteConfig.about.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="mt-10 flex justify-center">
              <Button
                size="lg"
                leftIcon={<FileText className="w-5 h-5" />}
                onClick={() => window.open(siteConfig.resumePath, '_blank')}
              >
                Download Resume
              </Button>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
