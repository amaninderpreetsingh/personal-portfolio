import { motion } from 'framer-motion'
import { Container, SectionHeading } from '@/components/common'
import { FadeIn } from '@/components/animations'
import { skillCategories } from '@/config'

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 lg:py-32 bg-(--color-foreground)/5">
      <Container>
        <FadeIn>
          <SectionHeading
            title="Skills & Technologies"
            subtitle="Tools and technologies I work with"
          />
        </FadeIn>

        <div className="max-w-5xl mx-auto">
          <div className="grid gap-8 md:gap-12">
            {skillCategories.map((category, categoryIndex) => (
              <FadeIn key={category.name} delay={categoryIndex * 0.1}>
                <div>
                  {/* Category Title */}
                  <h3 className="text-lg font-semibold text-(--color-foreground) mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-(--color-primary)" />
                    {category.name}
                  </h3>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skill.name}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.3,
                          delay: skillIndex * 0.03,
                        }}
                        whileHover={{
                          scale: 1.05,
                          backgroundColor: 'var(--color-primary)',
                          color: 'white',
                        }}
                        className="px-4 py-2 rounded-full bg-(--color-background) border border-(--color-border) text-sm text-(--color-foreground) cursor-default transition-colors hover:border-(--color-primary)"
                      >
                        {skill.name}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
