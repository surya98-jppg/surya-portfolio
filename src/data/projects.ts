import projectScreenshotPlaceholder from '../assets/images/project-screenshot-placeholder.svg'
import type { PortfolioProject, ProjectFilter } from '../types/portfolio'

export const projectFilters: ProjectFilter[] = [
  'All',
  'Education',
  'Safety',
]

export const projects: PortfolioProject[] = [
  {
    id: 'eduplus-ai',
    name: 'Eduplus AI',
    category: 'Education',
    summary: 'A learning and career-preparation platform for BTech students.',
    description:
      'Brings learning resources, coding practice, progress tracking, and career preparation together for students.',
    image: projectScreenshotPlaceholder,
    imageAlt:
      'Screenshot placeholder for Eduplus AI. Replace with a real project screenshot.',
    imagePlaceholder: true,
    keyFeatures: [
      'Learning resources and video links',
      'Progress tracking and rewards',
      'In-browser compilers and interpreters',
      'Hackathons, GitHub, and resume preparation',
    ],
    detailsNote:
      'Features are based on your description. Add a verified screenshot and confirm the current implementation before publishing.',
  },
  {
    id: 'sos',
    name: 'SOS',
    category: 'Safety',
    summary: 'An emergency-alert project focused on quick access to help.',
    description:
      'Designed to help people request assistance in emergencies, including when traveling or working alone.',
    image: projectScreenshotPlaceholder,
    imageAlt:
      'Screenshot placeholder for SOS. Replace with a real project screenshot.',
    imagePlaceholder: true,
    keyFeatures: [
      'One-click emergency alert',
      'Voice-triggered access',
      'Notifications to nearby contacts and a police station',
    ],
    technologies: [
      'React',
      'JavaScript',
      'HTML',
      'CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
    detailsNote:
      'Features are based on your description. Verify voice, location, and police-notification integrations before presenting them as live.',
  },
]
