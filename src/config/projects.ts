import { Project } from '@/types'

/**
 * ===========================================
 * PERSONAL PROJECTS CONFIGURATION
 * ===========================================
 *
 * To add a new project, copy this template and fill in your details:
 *
 * {
 *   id: 'unique-project-id',           // URL-friendly unique identifier
 *   title: 'Project Name',             // Display name
 *   description: 'Brief description',  // 1-2 sentences about the project
 *   technologies: ['Tech1', 'Tech2'],  // List of technologies used
 *   githubUrl: 'https://github.com/...', // Optional: GitHub repo URL
 *   liveUrl: 'https://...',            // Optional: Live demo URL
 *   image: '/images/projects/...',     // Optional: Screenshot path
 *   featured: true,                    // true = shows prominently
 * }
 *
 * Add new projects at the TOP of the array to show newest first.
 * ===========================================
 */

export const projects: Project[] = [
  // ===== ADD YOUR NEW PROJECTS HERE =====

  {
    id: 'portfolio-website',
    title: 'Personal Portfolio',
    description:
      'Modern portfolio website built with React, TypeScript, and Tailwind CSS. Features dark/light mode, scroll animations, and responsive design.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/yourusername/personal-portfolio',
    featured: true,
  },
  {
    id: 'self-driving-car',
    title: 'Self-Driving Car',
    description:
      'UC Davis Senior Design Project. Built an autonomous vehicle using a 2D camera and custom PCB. Implemented blob detection with a proportional-integral algorithm for steering and speed control.',
    technologies: ['Python', 'Computer Vision', 'PCB Design', 'Embedded Systems'],
    featured: true,
  },
  {
    id: 'discover-ai',
    title: 'Discover.ai',
    description:
      'Hackathon project - web platform for scientists to upload chemical data and receive ML-powered predictions for molecule binding likelihood to biological targets.',
    technologies: ['Python', 'Machine Learning', 'Flask', 'Google App Engine'],
    featured: true,
  },

  // ===== OLDER PROJECTS BELOW =====
]
