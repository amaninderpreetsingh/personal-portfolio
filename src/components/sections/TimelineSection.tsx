import { Container, SectionHeading } from '@/components/common'
import { TimelineContainer } from '@/components/timeline'
import { FadeIn } from '@/components/animations'
import { timelineEntries } from '@/config'

export function TimelineSection() {
  return (
    <section id="journey" className="py-20 lg:py-32">
      <Container>
        <FadeIn>
          <SectionHeading
            title="My Journey"
            subtitle="A timeline of my education, work experience, and key projects"
          />
        </FadeIn>

        <div className="max-w-3xl mx-auto mt-12">
          <TimelineContainer entries={timelineEntries} />
        </div>
      </Container>
    </section>
  )
}
