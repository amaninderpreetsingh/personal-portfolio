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
    longDescription:
      'A fully responsive portfolio website showcasing my work and skills. Built with React 18, TypeScript, and Tailwind CSS v4. Features include animated floating particles background that reacts to mouse movement, smooth page transitions with Framer Motion, a modern Bento grid layout for the about section, and full dark/light mode support with system preference detection.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    category: 'web',
    githubUrl: 'https://github.com/amaninderpreetsingh/personal-portfolio',
    featured: true,
  },
  {
    id: 'self-driving-car',
    title: 'Self-Driving Car',
    description:
      'UC Davis Senior Design Project. Built an autonomous vehicle using a 2D camera and custom PCB.',
    longDescription:
      'Senior Design Project at UC Davis. Built an autonomous vehicle capable of following a white line track using computer vision. The system uses a custom-designed 2D camera setup and PCB for real-time image processing. Implemented blob detection algorithms combined with a proportional-integral (PI) controller to manage steering angle and motor speed, enabling smooth autonomous navigation.',
    technologies: ['Python', 'Computer Vision', 'PCB Design', 'Embedded Systems'],
    category: 'embedded',
    featured: true,
  },
  {
    id: 'discover-ai',
    title: 'Discover.ai',
    description:
      'Hackathon project - ML platform for predicting molecule binding likelihood to biological targets.',
    longDescription:
      'Hackathon project that won recognition for innovation. Built a web platform where scientists can upload chemical compound data and receive machine learning-powered predictions for the likelihood of molecules binding to their biological targets. The ML model was trained on existing pharmaceutical data and hosted through Flask on Google App Engine. Frontend built with Bootstrap for a clean, accessible interface.',
    technologies: ['Python', 'Machine Learning', 'Flask', 'Google App Engine'],
    category: 'ml-ai',
    featured: true,
  },

  // ===== OLDER PROJECTS BELOW =====
]
