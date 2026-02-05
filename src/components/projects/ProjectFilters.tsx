import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { ProjectCategory } from '@/types'
import { Dropdown } from '@/components/ui/Dropdown'

interface ProjectFiltersProps {
  categoryFilter: ProjectCategory | 'all'
  techFilter: string | 'all'
  onCategoryChange: (category: ProjectCategory | 'all') => void
  onTechChange: (tech: string | 'all') => void
  availableCategories: { value: string; label: string }[]
  availableTechs: string[]
}

export function ProjectFilters({
  categoryFilter,
  techFilter,
  onCategoryChange,
  onTechChange,
  availableCategories,
  availableTechs,
}: ProjectFiltersProps) {
  const hasActiveFilters = categoryFilter !== 'all' || techFilter !== 'all'

  const handleClearFilters = () => {
    onCategoryChange('all')
    onTechChange('all')
  }

  // Convert techs to dropdown options
  const techOptions = [
    { value: 'all', label: 'All Technologies' },
    ...availableTechs.map(tech => ({ value: tech, label: tech }))
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col sm:flex-row gap-4 mb-8"
    >
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Category Filter */}
        <Dropdown
          options={availableCategories}
          value={categoryFilter}
          onChange={(val) => onCategoryChange(val as ProjectCategory | 'all')}
          placeholder="Select Category"
          className="w-full"
        />

        {/* Technology Filter */}
        <Dropdown
          options={techOptions}
          value={techFilter}
          onChange={(val) => onTechChange(val)}
          placeholder="Select Technology"
          className="w-full"
        />
      </div>

      {/* Clear Filters Button */}
      {hasActiveFilters && (
        <div className="flex items-start pt-[1px]">
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleClearFilters}
            className="h-[42px] px-4 flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 text-(--color-muted-foreground) hover:text-(--color-foreground) hover:bg-white/10 hover:border-white/20 transition-all font-medium text-sm whitespace-nowrap"
          >
            <X className="w-4 h-4" />
            Clear Filters
          </motion.button>
        </div>
      )}
    </motion.div>
  )
}
