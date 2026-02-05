import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Container, SectionHeading } from '@/components/common'
import { Project, ProjectCategory } from '@/types'
import { projectCategories } from '@/config'
import { ProjectFilters } from './ProjectFilters'
import { ProjectCard } from './ProjectCard'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

interface ProjectGridProps {
  projects: Project[]
  selectedId?: string
  onSelect: (project: Project) => void
}

export function ProjectGrid({ projects, selectedId, onSelect }: ProjectGridProps) {
  const [categoryFilter, setCategoryFilter] = useState<ProjectCategory | 'all'>('all')
  const [techFilter, setTechFilter] = useState<string | 'all'>('all')

  // Get all unique categories from projects
  const availableCategories = useMemo(() => {
    const categories = new Set<string>()
    projects.forEach((project) => categories.add(project.category))

    const options = [{ value: 'all', label: 'All Categories' }]

    categories.forEach((cat) => {
      const match = projectCategories.find((c) => c.value === cat)
      options.push({
        value: cat,
        label: match ? match.label : cat.charAt(0).toUpperCase() + cat.slice(1),
      })
    })

    return options
  }, [projects])

  // Get all unique technologies from projects
  const availableTechs = useMemo(() => {
    const techs = new Set<string>()
    projects.forEach((project) => {
      project.technologies.forEach((tech) => techs.add(tech))
    })
    return Array.from(techs).sort()
  }, [projects])

  // Filter projects based on current filters
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        categoryFilter === 'all' || project.category === categoryFilter
      const matchesTech =
        techFilter === 'all' || project.technologies.includes(techFilter)
      return matchesCategory && matchesTech
    })
  }, [projects, categoryFilter, techFilter])

  return (
    <section className="py-12">
      <Container>
        <SectionHeading
          title="All Projects"
          subtitle="Browse my personal projects by category or technology"
        />

        <div className="mt-8">
          <ProjectFilters
            categoryFilter={categoryFilter}
            techFilter={techFilter}
            onCategoryChange={setCategoryFilter}
            onTechChange={setTechFilter}
            availableCategories={availableCategories}
            availableTechs={availableTechs}
          />

          {/* Project Grid */}
          <AnimatePresence mode="wait">
            {filteredProjects.length > 0 ? (
              <motion.div
                key={`${categoryFilter}-${techFilter}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
              >
                {filteredProjects.map((project, index) => (
                  <ScrollReveal key={project.id} delay={index * 0.05} distance={20}>
                    <ProjectCard
                      project={project}
                      isSelected={project.id === selectedId}
                      onClick={() => onSelect(project)}
                    />
                  </ScrollReveal>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <p className="text-(--color-muted-foreground) text-lg mb-2">
                  No projects match your filters
                </p>
                <button
                  onClick={() => {
                    setCategoryFilter('all')
                    setTechFilter('all')
                  }}
                  className="text-(--color-primary) hover:underline text-sm"
                >
                  Clear filters to see all projects
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results count */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-(--color-muted-foreground) text-sm mt-6"
          >
            Showing {filteredProjects.length} of {projects.length} projects
          </motion.p>
        </div>
      </Container>
    </section>
  )
}
