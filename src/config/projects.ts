import { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'E-Commerce Platform',
    description:
      'A full-stack e-commerce solution with React, Node.js, and PostgreSQL. Features include user authentication, payment processing, and real-time inventory management.',
    image: '/images/projects/ecommerce.png',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis'],
    githubUrl: 'https://github.com/username/ecommerce',
    liveUrl: 'https://ecommerce-demo.com',
    featured: true,
  },
  {
    id: 'project-2',
    title: 'Task Management App',
    description:
      'A collaborative task management application with real-time updates, drag-and-drop functionality, and team workspaces.',
    image: '/images/projects/taskapp.png',
    technologies: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    githubUrl: 'https://github.com/username/taskapp',
    liveUrl: 'https://taskapp-demo.com',
    featured: true,
  },
  {
    id: 'project-3',
    title: 'Weather Dashboard',
    description:
      'A beautiful weather dashboard that displays current conditions and forecasts using data from multiple weather APIs.',
    image: '/images/projects/weather.png',
    technologies: ['React', 'Chart.js', 'OpenWeather API'],
    githubUrl: 'https://github.com/username/weather',
    featured: false,
  },
]
