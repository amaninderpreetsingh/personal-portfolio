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

export interface Skill {
    name: string
    icon?: string
}

export interface SkillCategory {
    name: string
    skills: Skill[]
}

export type SocialPlatform = 'github' | 'linkedin' | 'twitter' | 'email'

export interface SocialLink {
    platform: SocialPlatform
    url: string
    label: string
}
