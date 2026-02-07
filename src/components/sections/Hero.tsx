import { motion } from 'framer-motion'
import { ArrowDown, FileText, Github } from 'lucide-react'
import { Container } from '@/components/common'
import { Button } from '@/components/ui'
import { siteConfig, socialLinks } from '@/config'

export function Hero() {
  const githubLink = socialLinks.find((link) => link.platform === 'github')

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Container className="pt-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-(--color-primary) font-medium mb-4"
          >
            Hi, my name is
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4"
          >
            {siteConfig.name}
          </motion.h1>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-(--color-foreground)/80 mb-6 text-balance"
          >
            {siteConfig.title}
          </motion.h2>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg sm:text-xl text-(--color-foreground)/60 max-w-2xl mx-auto mb-10 text-balance"
          >
            {siteConfig.tagline}
          </motion.p>


          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              size="lg"
              leftIcon={<FileText className="w-5 h-5" />}
              onClick={() => window.open(siteConfig.resumePath, '_blank')}
            >
              Download Resume
            </Button>

            {githubLink && (
              <Button
                variant="outline"
                size="lg"
                leftIcon={<Github className="w-5 h-5" />}
                onClick={() => window.open(githubLink.url, '_blank')}
              >
                View GitHub
              </Button>
            )}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
            }}
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="cursor-pointer text-(--color-foreground)/50 hover:text-(--color-primary) transition-colors p-2 block"
          >
            <ArrowDown className="w-8 h-8 sm:w-10 sm:h-10" />
          </motion.a>
        </motion.div>
      </Container>
    </section>
  )
}
