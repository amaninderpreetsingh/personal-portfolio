import { motion } from 'framer-motion'
import { Container, SectionHeading } from '@/components/common'
import { FadeIn, StaggerContainer, staggerItem } from '@/components/animations'
import { skillCategories } from '@/config'

export function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-32 bg-(--color-foreground)/5">
      <Container>
        <FadeIn>
          <SectionHeading
            title="Skills"
            subtitle="Technologies and tools I work with"
          />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <FadeIn key={category.name} delay={categoryIndex * 0.1}>
              <div className="bg-(--color-background) rounded-xl border border-(--color-border) p-6">
                <h3 className="text-xl font-semibold mb-4 text-(--color-primary)">
                  {category.name}
                </h3>

                <StaggerContainer className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill.name}
                      variants={staggerItem}
                      className="px-3 py-1.5 text-sm rounded-full bg-(--color-foreground)/10 text-(--color-foreground) hover:bg-(--color-primary)/20 hover:text-(--color-primary) transition-colors cursor-default"
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </StaggerContainer>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  )
}
