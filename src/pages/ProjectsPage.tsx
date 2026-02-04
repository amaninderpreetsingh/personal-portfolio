import { useState, useEffect } from 'react'
import { PageTransition } from '@/components/animations'
import { ProjectHero, ProjectGrid } from '@/components/projects'
import { projects } from '@/config/projects'
import { Project } from '@/types'

export function ProjectsPage() {
  // Default to the first featured project, or just the first project
  const [selectedProject, setSelectedProject] = useState<Project | null>(() => {
    const featured = projects.find((p) => p.featured)
    return featured || projects[0] || null
  })

  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Scroll to top when a new project is selected
  const handleSelect = (project: Project) => {
    setSelectedProject(project)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <PageTransition>
      {/* Hero section with selected project */}
      <ProjectHero project={selectedProject} />

      {/* Grid of all projects with filters */}
      <ProjectGrid
        projects={projects}
        selectedId={selectedProject?.id}
        onSelect={handleSelect}
      />
    </PageTransition>
  )
}
