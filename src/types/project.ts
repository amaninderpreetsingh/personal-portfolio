export type ProjectCategory = 'web' | 'ml-ai' | 'embedded' | 'other'

export interface Project {
  id: string
  title: string
  description: string
  longDescription?: string
  image?: string
  technologies: string[]
  backend?: string[]
  hosting?: string[]
  category: ProjectCategory
  githubUrl?: string
  liveUrl?: string
  featured: boolean
}
