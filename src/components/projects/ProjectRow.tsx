import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import { Project } from '@/types'
import { cn } from '@/lib/utils'
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/HoverCard'

interface ProjectRowProps {
  project: Project
  isSelected: boolean
  onClick: () => void
  delay?: number
}

export function ProjectRow({ project, isSelected, onClick, delay = 0 }: ProjectRowProps) {
  return (
    <HoverCard openDelay={300} closeDelay={100}>
      <HoverCardTrigger asChild>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay }}
          whileHover={{
            x: 8,
            transition: { duration: 0.2 }
          }}
          onClick={onClick}
          className={cn(
            'group p-6 rounded-xl border cursor-pointer transition-all duration-300',
            isSelected
              ? 'border-(--color-primary) bg-(--color-primary)/5 shadow-lg shadow-(--color-primary)/10'
              : 'border-(--color-border) hover:border-(--color-primary)/50 hover:bg-(--color-foreground)/5'
          )}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <h3 className={cn(
                  'text-xl font-semibold transition-colors',
                  isSelected ? 'text-(--color-primary)' : 'group-hover:text-(--color-primary)'
                )}>
                  {project.title}
                </h3>
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: isSelected ? 1 : 0, x: isSelected ? 0 : -10 }}
                  className="text-xs px-2 py-0.5 rounded-full bg-(--color-primary) text-white"
                >
                  Selected
                </motion.span>
              </div>
              <p className="text-(--color-muted) text-sm mb-4 line-clamp-2">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2 py-1 rounded-md bg-(--color-foreground)/10 text-(--color-foreground)/70"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 4 && (
                  <span className="text-xs px-2 py-1 rounded-md bg-(--color-foreground)/10 text-(--color-muted)">
                    +{project.technologies.length - 4} more
                  </span>
                )}
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.1 }}
              className={cn(
                'p-2 rounded-full transition-colors',
                isSelected
                  ? 'bg-(--color-primary) text-white'
                  : 'bg-(--color-foreground)/10 group-hover:bg-(--color-primary)/20 group-hover:text-(--color-primary)'
              )}
            >
              <ArrowUpRight className="w-5 h-5" />
            </motion.div>
          </div>
        </motion.div>
      </HoverCardTrigger>
      <HoverCardContent
        side="right"
        align="start"
        className="w-80 bg-(--color-background) border-(--color-border)"
      >
        <div className="space-y-3">
          {/* Project Image Preview */}
          {project.image && (
            <div className="rounded-lg overflow-hidden border border-(--color-border)">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-32 object-cover"
              />
            </div>
          )}

          {/* Project Info */}
          <div>
            <h4 className="font-semibold text-(--color-foreground) mb-1">
              {project.title}
            </h4>
            <p className="text-sm text-(--color-muted) line-clamp-3">
              {project.longDescription || project.description}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex gap-2 pt-2 border-t border-(--color-border)">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 text-xs text-(--color-muted) hover:text-(--color-primary) transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                {project.githubPrivate ? 'Source (private)' : 'Source'}
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 text-xs text-(--color-muted) hover:text-(--color-primary) transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live Demo
              </a>
            )}
          </div>

          {/* Click hint */}
          <p className="text-xs text-(--color-muted)/60 italic">
            Click to view details
          </p>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
