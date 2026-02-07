import { motion } from 'framer-motion'
import { Code2, Cloud, Layout, Database, Wrench } from 'lucide-react'
import { Container, SectionHeading } from '@/components/common'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SkillTooltip } from '@/components/ui/SkillTooltip'
import { skillCategories } from '@/config'

const iconMap = {
  'Languages': Code2,
  'AWS Services': Cloud,
  'Frontend': Layout,
  'Data & APIs': Database,
  'Tools & Practices': Wrench,
}

export function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-(--color-primary)/20 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-(--color-accent)/20 rounded-full blur-[100px] -z-10" />

      <Container>
        <ScrollReveal>
          <SectionHeading
            title="Skills & Technologies"
            subtitle="The tools and technologies I use to build scalable solutions"
            className="mb-16"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.name as keyof typeof iconMap] || Code2

            return (
              <ScrollReveal
                key={category.name}
                delay={index * 0.1}
                className="h-full"
              >
                <motion.div
                  whileHover={{ y: -5 }}
                  className="h-full p-6 rounded-2xl bg-card/30 backdrop-blur-md border border-white/10 hover:border-(--color-primary)/30 transition-all duration-300 group"
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2.5 rounded-lg bg-(--color-primary)/10 text-(--color-primary) group-hover:bg-(--color-primary) group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-(--color-foreground) to-(--color-muted-foreground)">
                      {category.name}
                    </h3>
                  </div>

                  {/* Skills Grid */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <SkillTooltip key={skill.name} skill={skill}>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: (index * 0.1) + (skillIndex * 0.05) }}
                          whileHover={{ scale: 1.05 }}
                          className="relative group/badge"
                        >
                          <div className="absolute inset-0 bg-(--color-primary) rounded-full blur opacity-0 group-hover/badge:opacity-40 transition-opacity duration-300" />
                          <span className="relative z-10 block px-3.5 py-1.5 text-sm font-medium rounded-full bg-(--color-background)/50 border border-white/10 text-(--color-foreground) group-hover/badge:border-(--color-primary)/50 group-hover/badge:text-(--color-primary) transition-all duration-300 backdrop-blur-sm cursor-help">
                            {skill.name}
                          </span>
                        </motion.div>
                      </SkillTooltip>
                    ))}
                  </div>
                </motion.div>
              </ScrollReveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
