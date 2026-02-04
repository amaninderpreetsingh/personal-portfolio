import { Container, SectionHeading } from '@/components/common'
import { ProjectRow } from './ProjectRow'
import { Project } from '@/types'

interface ProjectTableProps {
  projects: Project[]
  selectedId?: string
  onSelect: (project: Project) => void
}

export function ProjectTable({ projects, selectedId, onSelect }: ProjectTableProps) {
  return (
    <section className="py-16">
      <Container>
        <SectionHeading
          title="All Projects"
          subtitle="Click on a project to see more details"
        />

        <div className="space-y-4 max-w-4xl mx-auto">
          {projects.map((project, index) => (
            <ProjectRow
              key={project.id}
              project={project}
              isSelected={project.id === selectedId}
              onClick={() => onSelect(project)}
              delay={index * 0.05}
            />
          ))}
        </div>

        {projects.length === 0 && (
          <p className="text-center text-(--color-muted) py-12">
            No projects yet. Check back soon!
          </p>
        )}
      </Container>
    </section>
  )
}
