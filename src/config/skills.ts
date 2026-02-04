import { SkillCategory } from '@/types'

export const skillCategories: SkillCategory[] = [
  {
    name: 'Frontend',
    skills: [
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'Next.js' },
      { name: 'Tailwind CSS' },
      { name: 'HTML/CSS' },
      { name: 'JavaScript' },
    ],
  },
  {
    name: 'Backend',
    skills: [
      { name: 'Node.js' },
      { name: 'Python' },
      { name: 'PostgreSQL' },
      { name: 'MongoDB' },
      { name: 'REST APIs' },
      { name: 'GraphQL' },
    ],
  },
  {
    name: 'Tools & Others',
    skills: [
      { name: 'Git' },
      { name: 'Docker' },
      { name: 'AWS' },
      { name: 'Linux' },
      { name: 'CI/CD' },
      { name: 'Agile' },
    ],
  },
]
