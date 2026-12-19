import { ExternalLink, Github } from 'lucide-react'
import { Container, SectionHeading } from '@/components/common'
import { Card, Button } from '@/components/ui'
import { FadeIn } from '@/components/animations'
import { projects } from '@/config'

export function Projects() {
  const featuredProjects = projects.filter((p) => p.featured)

  return (
    <section id="projects" className="py-20 lg:py-32">
      <Container>
        <FadeIn>
          <SectionHeading
            title="Projects"
            subtitle="Personal projects I've built"
          />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.1}>
              <Card className="h-full flex flex-col">
                {/* Project Image (optional) */}
                {project.image && (
                  <div className="mb-4 -mx-6 -mt-6 overflow-hidden rounded-t-xl">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                )}

                {/* Title */}
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>

                {/* Description */}
                <p className="text-(--color-muted-foreground) mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs rounded-md bg-(--color-primary)/10 text-(--color-primary)"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 mt-auto">
                  {project.githubUrl && (
                    <Button
                      variant="outline"
                      size="sm"
                      leftIcon={<Github className="w-4 h-4" />}
                      onClick={() => window.open(project.githubUrl, '_blank')}
                    >
                      {project.githubPrivate ? 'Code (private)' : 'Code'}
                    </Button>
                  )}
                  {project.liveUrl && (
                    <Button
                      variant="primary"
                      size="sm"
                      leftIcon={<ExternalLink className="w-4 h-4" />}
                      onClick={() => window.open(project.liveUrl, '_blank')}
                    >
                      Live Demo
                    </Button>
                  )}
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>

        {/* Note for adding more projects */}
        <FadeIn delay={0.3}>
          <p className="text-center text-(--color-muted-foreground) mt-12 text-sm">
            More projects coming soon! Check out my{' '}
            <a
              href="https://github.com/amaninderpreetsingh"
              target="_blank"
              rel="noopener noreferrer"
              className="text-(--color-primary) hover:underline"
            >
              GitHub
            </a>{' '}
            for all my work.
          </p>
        </FadeIn>
      </Container>
    </section>
  )
}
