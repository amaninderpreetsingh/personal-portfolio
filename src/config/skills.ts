import { SkillCategory } from '@/types'

export const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    skills: [
      {
        name: 'TypeScript',
        proofOfWork: {
          projects: ['invoices', 'net-gallon', 'family-care-check', 'gta6-tips', 'the-nagging-partner', 'ai-resume-builder', 'divit', 'ai-personal-trainer', 'portfolio-website', 'gambit', 'rent-vs-buy', 'pokemon-iv-vision'],
          context: 'Primary language across all roles — Amazon, Flexport, Ridgeline, and personal projects.'
        }
      },
      {
        name: 'JavaScript',
        proofOfWork: {
          projects: ['divit', 'ai-resume-builder'],
          context: 'Utilized for maintaining legacy systems and developing frontend components for internal tools.'
        }
      },
      {
        name: 'Python',
        proofOfWork: {
          projects: ['family-care-check', 'gta6-tips', 'discover-ai', 'self-driving-car'],
          context: 'Built fintech APIs and enterprise SaaS features at Ridgeline. Data engineering scripts and automation tools.'
        }
      },
      {
        name: 'Java',
        proofOfWork: {
          projects: [],
          context: 'Maintained and extended scalable backend services for internal enterprise tools.'
        }
      },
      {
        name: 'SQL',
        proofOfWork: {
          projects: ['net-gallon', 'family-care-check'],
          context: 'Wrote complex queries for data warehousing at Amazon and relational data modeling at Ridgeline.'
        }
      },
      {
        name: 'C++',
        proofOfWork: {
          projects: [],
          context: 'Built internal developer tooling for game artifact management at Sony Interactive Entertainment.'
        }
      },
      {
        name: 'C',
        proofOfWork: {
          projects: [],
          context: 'Systems-level programming and embedded development during Computer Engineering degree at UC Davis.'
        }
      },
      {
        name: 'Swift',
        proofOfWork: {
          projects: [],
          context: 'iOS application development.'
        }
      },
      {
        name: 'Ruby',
        proofOfWork: {
          projects: [],
          context: 'Backend development and API work at Flexport.'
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
          context: 'Built serverless automation systems and event-driven workflows at Amazon and Ridgeline.'
        }
      },
      {
        name: 'DynamoDB',
        proofOfWork: {
          projects: [],
          context: 'Designed schemas with transactional writes for data consistency in enterprise tools at Amazon and Ridgeline.'
        }
      },
      {
        name: 'S3',
        proofOfWork: {
          projects: [],
          context: 'Managed secure document storage and data lake solutions at Amazon.'
        }
      },
      {
        name: 'API Gateway',
        proofOfWork: {
          projects: [],
          context: 'Developed REST APIs with custom authorizers for internal services at Amazon.'
        }
      },
      {
        name: 'Textract',
        proofOfWork: {
          projects: [],
          context: 'Integrated document processing to automate data extraction from compliance paperwork at Amazon.'
        }
      },
      {
        name: 'Redshift',
        proofOfWork: {
          projects: [],
          context: 'Built data warehousing solutions to power organizational dashboards and analytics at Amazon.'
        }
      },
      {
        name: 'QuickSight',
        proofOfWork: {
          projects: [],
          context: 'Designed executive dashboards for tracking key security and operational metrics at Amazon.'
        }
      },
      {
        name: 'CloudWatch',
        proofOfWork: {
          projects: [],
          context: 'Configured monitoring, logging, and alerting across production services at Amazon.'
        }
      },
      {
        name: 'SES',
        proofOfWork: {
          projects: [],
          context: 'Built automated email notification and invitation workflows at Amazon.'
        }
      },
      {
        name: 'CDK',
        proofOfWork: {
          projects: [],
          context: 'Defined all cloud infrastructure as code for reproducible deployments at Amazon.'
        }
      },
      {
        name: 'Step Functions',
        proofOfWork: {
          projects: [],
          context: 'Orchestrated multi-step workflows for enterprise SaaS features at Ridgeline.'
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
          projects: ['invoices', 'net-gallon', 'family-care-check', 'gta6-tips', 'the-nagging-partner', 'ai-resume-builder', 'divit', 'ai-personal-trainer', 'guess-the-tune', 'rent-vs-buy', 'pokemon-iv-vision', 'portfolio-website'],
          context: 'Built interactive UIs across all roles — Amazon internal tools, Flexport credential management app, Ridgeline client-facing pages, and personal projects.'
        }
      },
      {
        name: 'HTML/CSS',
        proofOfWork: {
          projects: ['portfolio-website', 'ai-resume-builder', 'divit', 'ai-personal-trainer', 'guess-the-tune', 'rent-vs-buy'],
          context: 'Responsive design with Tailwind CSS and Figma-to-code implementation at Flexport.'
        }
      },
      {
        name: 'Tailwind CSS',
        proofOfWork: {
          projects: ['gta6-tips', 'the-nagging-partner', 'portfolio-website', 'ai-resume-builder', 'divit', 'ai-personal-trainer', 'guess-the-tune', 'rent-vs-buy', 'pokemon-iv-vision'],
          context: 'Rapid UI development with utility-first CSS framework.'
        }
      },
      {
        name: 'Framer Motion',
        proofOfWork: {
          projects: ['the-nagging-partner', 'ai-personal-trainer', 'portfolio-website'],
          context: 'Smooth page transitions, scroll-triggered animations, and interactive UI effects.'
        }
      },
      {
        name: 'Next.js',
        proofOfWork: {
          projects: ['the-nagging-partner'],
          context: 'Full-stack React framework with App Router, Server Components, and API routes for the waitlist landing page.'
        }
      },
      {
        name: 'Vite',
        proofOfWork: {
          projects: ['invoices', 'net-gallon', 'gta6-tips', 'ai-resume-builder', 'divit', 'ai-personal-trainer', 'rent-vs-buy', 'pokemon-iv-vision', 'portfolio-website'],
          context: 'Primary build tool for fast development and optimized production builds.'
        }
      },
    ],
  },
  {
    name: 'Backend & Infrastructure',
    skills: [
      {
        name: 'Node.js',
        proofOfWork: {
          projects: ['guess-the-tune', 'gambit'],
          context: 'Built real-time game servers and REST API backends. Runtime for serverless functions at Amazon.'
        }
      },
      {
        name: 'Express',
        proofOfWork: {
          projects: ['guess-the-tune'],
          context: 'Developed API servers for real-time multiplayer game backends.'
        }
      },
      {
        name: 'Firebase',
        proofOfWork: {
          projects: ['invoices', 'ai-resume-builder', 'divit', 'ai-personal-trainer'],
          context: 'Auth, Firestore, Cloud Functions, and Hosting for full-stack personal projects.'
        }
      },
      {
        name: 'Supabase',
        proofOfWork: {
          projects: ['the-nagging-partner'],
          context: 'Postgres database with Row Level Security for waitlist storage, referral tracking, and real-time count queries.'
        }
      },
      {
        name: 'Flask',
        proofOfWork: {
          projects: ['discover-ai'],
          context: 'Built ML model serving API for hackathon project.'
        }
      },
      {
        name: 'Docker',
        proofOfWork: {
          projects: ['guess-the-tune'],
          context: 'Containerized backend services for consistent deployment to Google Cloud Run.'
        }
      },
      {
        name: 'WebSockets',
        proofOfWork: {
          projects: ['guess-the-tune', 'gambit'],
          context: 'Real-time bidirectional communication for multiplayer games using Socket.IO and Colyseus.'
        }
      },
    ],
  },
  {
    name: 'AI & Machine Learning',
    skills: [
      {
        name: 'Gemini AI',
        proofOfWork: {
          projects: ['ai-resume-builder', 'divit'],
          context: 'Integrated Google\'s Gemini API for intelligent resume generation and automatic receipt analysis.'
        }
      },
      {
        name: 'Claude API',
        proofOfWork: {
          projects: ['gta6-tips'],
          context: 'Used Claude to triage videos, turn scraped posts, articles and transcripts into structured tips, and merge duplicates in an automated content pipeline.'
        }
      },
      {
        name: 'Machine Learning',
        proofOfWork: {
          projects: ['discover-ai'],
          context: 'Trained ML models for predicting molecule binding likelihood to biological targets.'
        }
      },
      {
        name: 'Computer Vision',
        proofOfWork: {
          projects: ['self-driving-car'],
          context: 'Built real-time image processing pipeline with blob detection for autonomous vehicle navigation.'
        }
      },
    ],
  },
  {
    name: 'Mobile & Platforms',
    skills: [
      {
        name: 'Capacitor',
        proofOfWork: {
          projects: ['divit'],
          context: 'Cross-platform mobile deployment to iOS and Android from a single React codebase.'
        }
      },
      {
        name: 'Unity',
        proofOfWork: {
          projects: ['gambit'],
          context: 'Game client development for a multiplayer card battle game.'
        }
      },
      {
        name: 'Embedded Systems',
        proofOfWork: {
          projects: ['self-driving-car'],
          context: 'Custom PCB design and hardware integration for autonomous vehicle control at UC Davis.'
        }
      },
      {
        name: 'Google Cloud',
        proofOfWork: {
          projects: ['guess-the-tune', 'discover-ai'],
          context: 'Deployed services to Cloud Run and App Engine.'
        }
      },
      {
        name: 'Vercel',
        proofOfWork: {
          projects: ['the-nagging-partner'],
          context: 'Deployed Next.js app with edge caching, custom domain, and Vercel Analytics for conversion tracking.'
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
          projects: ['net-gallon', 'the-nagging-partner', 'guess-the-tune', 'divit', 'ai-resume-builder'],
          context: 'Designed and integrated APIs across all roles — Amazon automation workflows, Ridgeline domain APIs, Flexport credential systems.'
        }
      },
      {
        name: 'Data Engineering',
        proofOfWork: {
          projects: ['family-care-check', 'gta6-tips'],
          context: 'Built ETL pipelines and scheduled data jobs to power analytics dashboards at Amazon.'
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
          projects: [],
          context: 'Version control across all professional and personal projects.'
        }
      },
      {
        name: 'Datadog',
        proofOfWork: {
          projects: [],
          context: 'Spearheaded API performance metrics setup, monitoring, and documentation at Flexport.'
        }
      },
      {
        name: 'Jira',
        proofOfWork: {
          projects: [],
          context: 'Agile project tracking and sprint management across professional roles.'
        }
      },
      {
        name: 'Security (AppSec)',
        proofOfWork: {
          projects: [],
          context: 'Conducted security and privacy reviews for enterprise compliance at Amazon.'
        }
      },
      {
        name: 'Agile/Scrum',
        proofOfWork: {
          projects: [],
          context: 'Agile development cycles including sprint planning and weekly reviews across all roles.'
        }
      },
    ],
  },
]
