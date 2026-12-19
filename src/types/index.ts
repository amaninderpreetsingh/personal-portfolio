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
    githubPrivate?: boolean // Repo is private: the link is labelled so
    liveUrl?: string
    featured: boolean
}

export interface Skill {
    name: string
    icon?: string
    proofOfWork?: {
        projects: string[] // Project IDs that use this skill
        context: string // Experience description
    }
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
