import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, ArrowLeft } from 'lucide-react'
import { Container, Button } from '@/components/common'
import { Project } from '@/types'

interface ProjectHeroProps {
  project: Project | null
}

export function ProjectHero({ project }: ProjectHeroProps) {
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
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              {project.title}
            </motion.h1>

            {/* Technologies */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-sm rounded-full bg-(--color-primary)/10 text-(--color-primary) font-medium"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="text-lg text-(--color-muted) leading-relaxed mb-8"
            >
              {project.longDescription || project.description}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              {project.githubUrl && (
                <Button
                  variant="primary"
                  leftIcon={<Github className="w-5 h-5" />}
                  onClick={() => window.open(project.githubUrl, '_blank')}
                >
                  View Code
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
            </motion.div>

            {/* Image */}
            {project.image && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mt-12 rounded-xl overflow-hidden border border-(--color-border) shadow-2xl"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto"
                />
              </motion.div>
            )}
          </div>
        </Container>
      </motion.section>
    </AnimatePresence>
  )
}
