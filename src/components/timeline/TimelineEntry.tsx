import { motion } from 'framer-motion'
import { GraduationCap, Briefcase, Rocket } from 'lucide-react'
import { TimelineEntry as TimelineEntryType } from '@/types'
import { TimelineSkillBadge } from './TimelineSkillBadge'

interface TimelineEntryProps {
  entry: TimelineEntryType
  index: number
  isLast: boolean
}

const iconMap = {
  education: GraduationCap,
  work: Briefcase,
  project: Rocket,
}

const colorMap = {
  education: 'bg-(--color-accent)',
  work: 'bg-(--color-primary)',
  project: 'bg-emerald-500',
}

export function TimelineEntryComponent({ entry, index, isLast }: TimelineEntryProps) {
  const Icon = iconMap[entry.type]
  const iconBgColor = colorMap[entry.type]
  const isEven = index % 2 === 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative flex flex-col md:flex-row md:items-start gap-4 md:gap-8"
    >
      {/* Timeline connector line - Mobile */}
      <div className="absolute left-5 top-12 bottom-0 w-0.5 bg-(--color-border) md:hidden">
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="absolute inset-0 bg-gradient-to-b from-(--color-primary) to-(--color-accent) origin-top"
          />
        )}
      </div>

      {/* Icon */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        className={`relative z-10 flex-shrink-0 w-10 h-10 rounded-full ${iconBgColor} flex items-center justify-center text-white shadow-lg`}
      >
        <Icon className="w-5 h-5" />
      </motion.div>

      {/* Content */}
      <motion.div
        whileHover={{ x: 4 }}
        transition={{ duration: 0.2 }}
        className={`flex-1 pb-8 md:pb-12 ${isEven ? '' : 'md:text-left'}`}
      >
        {/* Year badge */}
        <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-(--color-foreground)/10 text-(--color-muted) mb-2">
          {entry.year}
        </span>

        {/* Title & Subtitle */}
        <h3 className="text-xl font-bold text-(--color-foreground) mb-1">
          {entry.title}
        </h3>
        {entry.subtitle && (
          <p className="text-sm font-medium text-(--color-primary) mb-2">
            {entry.subtitle}
          </p>
        )}

        {/* Description */}
        <p className="text-(--color-muted) text-sm leading-relaxed mb-4 max-w-md">
          {entry.description}
        </p>

        {/* Skills */}
        {entry.skills && entry.skills.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {entry.skills.map((skill, skillIndex) => (
              <TimelineSkillBadge
                key={skill}
                skill={skill}
                delay={skillIndex * 0.05}
              />
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
