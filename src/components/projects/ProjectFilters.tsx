import { motion } from 'framer-motion'
import { Filter, X } from 'lucide-react'
import { ProjectCategory } from '@/types'
import { projectCategories } from '@/config'

interface ProjectFiltersProps {
  categoryFilter: ProjectCategory | 'all'
  techFilter: string | 'all'
  onCategoryChange: (category: ProjectCategory | 'all') => void
  onTechChange: (tech: string | 'all') => void
  availableTechs: string[]
}

export function ProjectFilters({
  categoryFilter,
  techFilter,
  onCategoryChange,
  onTechChange,
  availableTechs,
}: ProjectFiltersProps) {
  const hasActiveFilters = categoryFilter !== 'all' || techFilter !== 'all'

  const handleClearFilters = () => {
    onCategoryChange('all')
    onTechChange('all')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col sm:flex-row gap-3 sm:items-center mb-8"
    >
      <div className="flex items-center gap-2 text-(--color-muted)">
        <Filter className="w-4 h-4" />
        <span className="text-sm font-medium">Filters:</span>
      </div>

      <div className="flex flex-wrap gap-3">
        {/* Category Filter */}
        <select
          value={categoryFilter}
          onChange={(e) => onCategoryChange(e.target.value as ProjectCategory | 'all')}
          className="px-3 py-2 text-sm rounded-lg border border-(--color-border) bg-(--color-background) text-(--color-foreground) focus:outline-none focus:ring-2 focus:ring-(--color-primary)/50 focus:border-(--color-primary) transition-colors cursor-pointer"
        >
          {projectCategories.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>

        {/* Technology Filter */}
        <select
          value={techFilter}
          onChange={(e) => onTechChange(e.target.value)}
          className="px-3 py-2 text-sm rounded-lg border border-(--color-border) bg-(--color-background) text-(--color-foreground) focus:outline-none focus:ring-2 focus:ring-(--color-primary)/50 focus:border-(--color-primary) transition-colors cursor-pointer"
        >
          <option value="all">All Technologies</option>
          {availableTechs.map((tech) => (
            <option key={tech} value={tech}>
              {tech}
            </option>
          ))}
        </select>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={handleClearFilters}
            className="flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg border border-(--color-border) bg-(--color-foreground)/5 text-(--color-muted) hover:text-(--color-foreground) hover:border-(--color-primary)/50 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            Clear
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}
