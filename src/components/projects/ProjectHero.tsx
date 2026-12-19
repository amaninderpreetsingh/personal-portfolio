import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { Container } from '@/components/common'
import { Button } from '@/components/ui'
import { Skeleton } from '@/components/ui/skeleton'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Project } from '@/types'

interface ProjectHeroProps {
  project: Project | null
}

export function ProjectHero({ project }: ProjectHeroProps) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)

  // Reset loading state when project changes
  useEffect(() => {
    setImageLoaded(false)
    setImageError(false)
  }, [project?.id])

  const handleImageLoad = () => setImageLoaded(true)
  const handleImageError = () => setImageError(true)

  if (!project) return null

  return (
    <AnimatePresence mode="wait">
      <motion.section
        key={project.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="pt-24 pb-16 bg-gradient-to-b from-(--color-primary)/5 via-(--color-accent)/5 to-transparent"
      >
        <Container>
          <div className="max-w-4xl mx-auto">
            {/* Title */}
            <ScrollReveal delay={0.1}>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {project.title}
              </h1>
            </ScrollReveal>

            {/* Technologies */}
            <ScrollReveal delay={0.2}>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 text-sm rounded-full bg-(--color-primary)/10 text-(--color-primary) font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </ScrollReveal>

            {/* Description */}
            <ScrollReveal delay={0.3}>
              <p className="text-lg text-(--color-muted-foreground) leading-relaxed mb-8">
                {project.longDescription || project.description}
              </p>
            </ScrollReveal>

            {/* Action Buttons */}
            <ScrollReveal delay={0.4}>
              <div className="flex flex-wrap gap-4">
                {project.githubUrl && (
                  <Button
                    variant="primary"
                    leftIcon={<Github className="w-5 h-5" />}
                    onClick={() => window.open(project.githubUrl, '_blank')}
                  >
                    {project.githubPrivate ? 'View Code (private)' : 'View Code'}
                  </Button>
                )}
                {project.liveUrl && (
                  <Button
                    variant="outline"
                    leftIcon={<ExternalLink className="w-5 h-5" />}
                    onClick={() => window.open(project.liveUrl, '_blank')}
                  >
                    Live Demo
                  </Button>
                )}
              </div>
            </ScrollReveal>

            {/* Image with Skeleton Loading */}
            {project.image && !imageError && (
              <ScrollReveal delay={0.5} className="mt-12">
                <div className="rounded-xl overflow-hidden border border-(--color-border) shadow-2xl relative">
                  {/* Skeleton shown while image is loading */}
                  {!imageLoaded && (
                    <div className="absolute inset-0 z-10">
                      <Skeleton className="w-full h-full min-h-[300px] bg-(--color-foreground)/10" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="flex flex-col items-center gap-2 text-(--color-muted-foreground)">
                          <div className="w-8 h-8 border-2 border-(--color-primary) border-t-transparent rounded-full animate-spin" />
                          <span className="text-sm">Loading image...</span>
                        </div>
                      </div>
                    </div>
                  )}
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-auto transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    onLoad={handleImageLoad}
                    onError={handleImageError}
                  />
                </div>
              </ScrollReveal>
            )}
          </div>
        </Container>
      </motion.section>
    </AnimatePresence>
  )
}
