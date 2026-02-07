import { SkillCategory } from '@/types'

export const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    skills: [
      {
        name: 'TypeScript',
        proofOfWork: {
          projects: ['ai-resume-builder', 'divit', 'ai-personal-trainer', 'portfolio-website'],
          context: '5+ years professional experience. Primary language for all modern web projects.'
        }
      },
      {
        name: 'JavaScript',
        proofOfWork: {
          projects: ['guess-the-tune', 'divit', 'ai-resume-builder'],
          context: '7+ years experience building full-stack applications.'
        }
      },
      {
        name: 'Python',
        proofOfWork: {
          projects: ['discover-ai', 'self-driving-car'],
          context: '5+ years at Amazon for automation, data pipelines, and ML projects.'
        }
      },
      {
        name: 'Java',
        proofOfWork: {
          projects: [],
          context: 'Used at Amazon for backend services and enterprise applications.'
        }
      },
      {
        name: 'C++',
        proofOfWork: {
          projects: ['self-driving-car'],
          context: 'Embedded systems and performance-critical applications at UC Davis.'
        }
      },
      {
        name: 'Swift',
        proofOfWork: {
          projects: [],
          context: 'iOS development for mobile applications.'
        }
      },
    ],
  },
  {
    name: 'AWS Services',
    skills: [
      {
        name: 'Lambda',
        proofOfWork: {
          projects: [],
          context: '5+ years at Amazon building serverless automation systems.'
        }
      },
      {
        name: 'DynamoDB',
        proofOfWork: {
          projects: [],
          context: 'Built scalable NoSQL databases for high-throughput applications at Amazon.'
        }
      },
      {
        name: 'S3',
        proofOfWork: {
          projects: [],
          context: 'Managed petabyte-scale storage solutions at Amazon.'
        }
      },
      {
        name: 'API Gateway',
        proofOfWork: {
          projects: [],
          context: 'Designed and deployed RESTful APIs at Amazon.'
        }
      },
      {
        name: 'Textract',
        proofOfWork: {
          projects: [],
          context: 'Implemented document processing automation at Amazon.'
        }
      },
      {
        name: 'Redshift',
        proofOfWork: {
          projects: [],
          context: 'Built data warehouses and analytics pipelines at Amazon.'
        }
      },
      {
        name: 'QuickSight',
        proofOfWork: {
          projects: [],
          context: 'Created business intelligence dashboards at Amazon.'
        }
      },
      {
        name: 'CloudWatch',
        proofOfWork: {
          projects: [],
          context: 'Set up monitoring and alerting for production systems at Amazon.'
        }
      },
      {
        name: 'SES',
        proofOfWork: {
          projects: [],
          context: 'Implemented email notification systems at Amazon.'
        }
      },
      {
        name: 'CDK',
        proofOfWork: {
          projects: [],
          context: 'Infrastructure as Code for AWS deployments at Amazon.'
        }
      },
    ],
  },
  {
    name: 'Frontend',
    skills: [
      {
        name: 'React',
        proofOfWork: {
          projects: ['ai-resume-builder', 'divit', 'ai-personal-trainer', 'guess-the-tune', 'portfolio-website'],
          context: '5+ years building modern web applications. Used in all recent projects.'
        }
      },
      {
        name: 'HTML/CSS',
        proofOfWork: {
          projects: ['portfolio-website', 'ai-resume-builder', 'divit'],
          context: '7+ years creating responsive, accessible web interfaces.'
        }
      },
      {
        name: 'iOS Development',
        proofOfWork: {
          projects: ['guess-the-tune', 'divit'],
          context: 'Built and deployed iOS applications with Capacitor and native Swift.'
        }
      },
      {
        name: 'Android Development',
        proofOfWork: {
          projects: ['guess-the-tune', 'divit'],
          context: 'Cross-platform mobile development with Capacitor.'
        }
      },
    ],
  },
  {
    name: 'Data & APIs',
    skills: [
      {
        name: 'REST APIs',
        proofOfWork: {
          projects: ['guess-the-tune', 'divit', 'ai-resume-builder'],
          context: '5+ years at Amazon, Flexport, and Ridgeline building scalable APIs.'
        }
      },
      {
        name: 'Datanet',
        proofOfWork: {
          projects: [],
          context: 'Amazon internal data platform for ETL and analytics.'
        }
      },
      {
        name: 'ETL Pipelines',
        proofOfWork: {
          projects: [],
          context: 'Built data transformation pipelines at Amazon processing millions of records.'
        }
      },
      {
        name: 'MySQL',
        proofOfWork: {
          projects: [],
          context: 'Relational database design and optimization at Flexport and Ridgeline.'
        }
      },
      {
        name: 'Firebase',
        proofOfWork: {
          projects: ['ai-resume-builder', 'divit', 'ai-personal-trainer'],
          context: 'Used for authentication, Firestore, hosting, and cloud functions.'
        }
      },
    ],
  },
  {
    name: 'Tools & Practices',
    skills: [
      {
        name: 'Git',
        proofOfWork: {
          projects: ['portfolio-website', 'ai-resume-builder', 'divit'],
          context: '7+ years version control for all professional and personal projects.'
        }
      },
      {
        name: 'Agile',
        proofOfWork: {
          projects: [],
          context: 'Scrum and Agile methodologies at Amazon, Flexport, and Ridgeline.'
        }
      },
      {
        name: 'Jira',
        proofOfWork: {
          projects: [],
          context: 'Project management and sprint planning at Amazon.'
        }
      },
      {
        name: 'Datadog',
        proofOfWork: {
          projects: [],
          context: 'Application monitoring and observability at Amazon.'
        }
      },
      {
        name: 'Hydra Testing',
        proofOfWork: {
          projects: [],
          context: 'Automated testing framework used at Amazon.'
        }
      },
    ],
  },
]
