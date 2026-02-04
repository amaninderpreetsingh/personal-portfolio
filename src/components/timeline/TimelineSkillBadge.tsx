import { motion } from 'framer-motion'

interface TimelineSkillBadgeProps {
  skill: string
  delay?: number
}

export function TimelineSkillBadge({ skill, delay = 0 }: TimelineSkillBadgeProps) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ scale: 1.05 }}
      className="px-2 py-1 text-xs rounded-full bg-(--color-primary)/10 text-(--color-primary) font-medium"
    >
      {skill}
    </motion.span>
  )
}
