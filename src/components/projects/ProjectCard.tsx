import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'
import { Project } from '@/types'
import { cn } from '@/lib/utils'
import { projectCategories } from '@/config'

interface ProjectCardProps {
  project: Project
  isSelected: boolean
  onClick: () => void
}

export function ProjectCard({ project, isSelected, onClick }: ProjectCardProps) {
  const categoryLabel = projectCategories.find((c) => c.value === project.category)?.label || 'Other'

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onClick}
      className={cn(
        'group relative flex flex-col p-5 rounded-xl border cursor-pointer transition-all duration-300 h-full bg-card/50 backdrop-blur-sm',
        isSelected
          ? 'border-(--color-primary) bg-(--color-primary)/5 shadow-lg shadow-(--color-primary)/10'
          : 'border-(--color-border) hover:border-(--color-primary)/50 hover:shadow-md'
      )}
    >
      {/* Category Badge */}
      <span className="absolute top-4 right-4 px-2 py-0.5 text-xs font-medium rounded-full bg-(--color-foreground)/10 text-(--color-muted-foreground)">
        {categoryLabel}
      </span>



      {/* Project Image (if exists) */}
      {project.image && (
        <div className="mb-4 rounded-lg overflow-hidden border border-(--color-border) -mx-1">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      {/* Title */}
      <h3
        className={cn(
          'text-lg font-semibold mb-2 pr-20 transition-colors',
          isSelected ? 'text-(--color-primary)' : 'group-hover:text-(--color-primary)'
        )}
      >
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-(--color-muted-foreground) line-clamp-2 mb-4 flex-grow">
        {project.description}
      </p>

      {/* Technologies */}
      <div className="flex flex-wrap gap-1.5 mb-2">
        {project.technologies.slice(0, 3).map((tech) => (
          <span
            key={tech}
            className="text-xs px-2 py-0.5 rounded-full bg-(--color-primary)/10 text-(--color-primary)"
          >
            {tech}
          </span>
        ))}
        {project.technologies.length > 3 && (
          <span className="text-xs px-2 py-0.5 rounded-full bg-(--color-foreground)/10 text-(--color-muted-foreground)">
            +{project.technologies.length - 3}
          </span>
        )}
      </div>

      {/* Backend & Hosting Info */}
      <div className="flex flex-wrap gap-2 text-xs text-(--color-muted-foreground) mb-4">
        {project.backend && project.backend.length > 0 && (
          <span className="flex items-center gap-1">
            <span className="font-semibold">Backend:</span> {project.backend.join(', ')}
          </span>
        )}
        {project.hosting && project.hosting.length > 0 && (
          <span className="flex items-center gap-1">
            <span className="font-semibold">Hosted:</span> {project.hosting.join(', ')}
          </span>
        )}
      </div>

      {/* Action Links */}
      <div className="flex items-center gap-3 pt-3 border-t border-(--color-border)">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 text-xs text-(--color-muted-foreground) hover:text-(--color-primary) transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            {project.githubPrivate ? 'Code (private)' : 'Code'}
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 text-xs text-(--color-muted-foreground) hover:text-(--color-primary) transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Demo
          </a>
        )}

        {/* View Details Arrow */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          className={cn(
            'ml-auto p-1.5 rounded-full transition-colors',
            isSelected
              ? 'bg-(--color-primary) text-white'
              : 'bg-(--color-foreground)/10 group-hover:bg-(--color-primary)/20 group-hover:text-(--color-primary)'
          )}
        >
          <ArrowUpRight className="w-4 h-4" />
        </motion.div>
      </div>
    </motion.div>
  )
}
