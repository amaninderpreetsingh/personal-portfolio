import { TimelineEntry } from '@/types'

/**
 * ===========================================
 * TIMELINE / JOURNEY CONFIGURATION
 * ===========================================
 *
 * Timeline entries are displayed chronologically.
 * Types: 'education' | 'work' | 'project'
 *
 * Add entries in chronological order (oldest first).
 * ===========================================
 */

export const timelineEntries: TimelineEntry[] = [
  {
    id: 'ucdavis',
    year: '2015-2019',
    title: 'UC Davis',
    subtitle: 'B.S. Computer Engineering',
    description:
      'Studied computer engineering with focus on embedded systems, software development, and signal processing.',
    type: 'education',
    skills: ['C++', 'Python', 'Embedded Systems', 'MATLAB'],
  },
  {
    id: 'senior-design',
    year: '2019',
    title: 'Self-Driving Car',
    subtitle: 'Senior Design Project',
    description:
      'Built an autonomous vehicle using computer vision and custom PCB for real-time image processing.',
    type: 'project',
    skills: ['Python', 'Computer Vision', 'PCB Design'],
  },
  {
    id: 'amazon',
    year: '2021-Present',
    title: 'Amazon',
    subtitle: 'Software Engineer',
    description:
      'Building enterprise-grade applications with AWS cloud services. Delivered 5+ major projects including document processing systems and analytics dashboards.',
    type: 'work',
    skills: ['TypeScript', 'AWS Lambda', 'DynamoDB', 'CDK', 'React'],
  },
]
