import { SkillCategory } from '@/types'

export const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    skills: [
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'Python' },
      { name: 'Java' },
      { name: 'C++' },
      { name: 'Swift' },
    ],
  },
  {
    name: 'AWS Services',
    skills: [
      { name: 'Lambda' },
      { name: 'DynamoDB' },
      { name: 'S3' },
      { name: 'API Gateway' },
      { name: 'Textract' },
      { name: 'Redshift' },
      { name: 'QuickSight' },
      { name: 'CloudWatch' },
      { name: 'SES' },
      { name: 'CDK' },
    ],
  },
  {
    name: 'Frontend',
    skills: [
      { name: 'React' },
      { name: 'HTML/CSS' },
      { name: 'iOS Development' },
      { name: 'Android Development' },
    ],
  },
  {
    name: 'Data & APIs',
    skills: [
      { name: 'REST APIs' },
      { name: 'Datanet' },
      { name: 'ETL Pipelines' },
      { name: 'MySQL' },
      { name: 'Firebase' },
    ],
  },
  {
    name: 'Tools & Practices',
    skills: [
      { name: 'Git' },
      { name: 'Agile' },
      { name: 'Jira' },
      { name: 'Datadog' },
      { name: 'Hydra Testing' },
    ],
  },
]
