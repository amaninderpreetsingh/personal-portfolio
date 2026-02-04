import { FileText, Briefcase, GraduationCap, Code2, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { Container, SectionHeading, Button } from '@/components/common'
import { BentoCard } from '@/components/common/BentoCard'
import { siteConfig, skillCategories } from '@/config'

export function BentoSection() {
  return (
    <section id="about" className="py-20 lg:py-32">
      <Container>
        <SectionHeading
          title="About Me"
          subtitle="A glimpse into who I am and what I do"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[140px] md:auto-rows-[160px]">
          {/* Bio Card - Large */}
          <BentoCard size="2x2" delay={0} className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-(--color-primary)" />
                <span className="text-sm font-medium text-(--color-primary)">About</span>
              </div>
              <p className="text-(--color-muted) text-sm md:text-base leading-relaxed">
                {siteConfig.about[0]}
              </p>
            </div>
          </BentoCard>

          {/* Experience Stat */}
          <BentoCard size="1x1" delay={0.1} className="flex flex-col justify-center items-center text-center">
            <Briefcase className="w-8 h-8 text-(--color-primary) mb-2" />
            <span className="text-3xl font-bold">{siteConfig.stats.yearsExperience}</span>
            <span className="text-sm text-(--color-muted)">Years Experience</span>
          </BentoCard>

          {/* Projects Stat */}
          <BentoCard size="1x1" delay={0.15} className="flex flex-col justify-center items-center text-center">
            <Code2 className="w-8 h-8 text-(--color-accent) mb-2" />
            <span className="text-3xl font-bold">{siteConfig.stats.projectsDelivered}</span>
            <span className="text-sm text-(--color-muted)">Projects Delivered</span>
          </BentoCard>

          {/* Current Company */}
          <BentoCard size="1x1" delay={0.2} className="flex flex-col justify-center items-center text-center bg-gradient-to-br from-(--color-primary)/10 to-transparent">
            <span className="text-xs text-(--color-muted) mb-1">Currently at</span>
            <span className="text-xl font-bold">{siteConfig.stats.currentCompany}</span>
          </BentoCard>

          {/* Education */}
          <BentoCard size="1x1" delay={0.25} className="flex flex-col justify-center items-center text-center">
            <GraduationCap className="w-8 h-8 text-(--color-primary) mb-2" />
            <span className="text-sm font-medium">{siteConfig.stats.education}</span>
            <span className="text-xs text-(--color-muted)">B.S. Computer Engineering</span>
          </BentoCard>

          {/* Skills Cards */}
          {skillCategories.slice(0, 3).map((category, index) => (
            <BentoCard
              key={category.name}
              size={index === 0 ? '2x1' : '1x1'}
              delay={0.3 + index * 0.05}
            >
              <h3 className="text-sm font-semibold mb-3 text-(--color-primary)">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {category.skills.slice(0, index === 0 ? 8 : 4).map((skill) => (
                  <motion.span
                    key={skill.name}
                    whileHover={{ scale: 1.05 }}
                    className="px-2 py-1 text-xs rounded-full bg-(--color-foreground)/10 text-(--color-foreground)/80 hover:bg-(--color-primary)/20 hover:text-(--color-primary) transition-colors cursor-default"
                  >
                    {skill.name}
                  </motion.span>
                ))}
              </div>
            </BentoCard>
          ))}

          {/* More Skills Card */}
          {skillCategories.length > 3 && (
            <BentoCard size="1x1" delay={0.45}>
              <h3 className="text-sm font-semibold mb-3 text-(--color-primary)">
                {skillCategories[3].name}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {skillCategories[3].skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill.name}
                    className="px-2 py-1 text-xs rounded-full bg-(--color-foreground)/10 text-(--color-foreground)/80"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </BentoCard>
          )}

          {/* Resume Download Card */}
          <BentoCard size="2x1" delay={0.5} className="flex items-center justify-between bg-gradient-to-r from-(--color-primary)/10 to-(--color-accent)/10">
            <div>
              <h3 className="font-semibold mb-1">Want to know more?</h3>
              <p className="text-sm text-(--color-muted)">Download my full resume</p>
            </div>
            <Button
              size="sm"
              leftIcon={<FileText className="w-4 h-4" />}
              onClick={() => window.open(siteConfig.resumePath, '_blank')}
            >
              Resume
            </Button>
          </BentoCard>
        </div>
      </Container>
    </section>
  )
}
