import type { IconType } from 'react-icons'

export interface PortfolioProfile {
  fullName: string
  role: string
  status: string
  location: string
  email: string
  githubUrl: string
  linkedinUrl: string
  resumeUrl?: string
  profileImageUrl?: string
  introduction: string
}

export interface AboutContent {
  introduction: string
  journey: string
  currentRole: string
  interests: string
  careerGoal: string
}

export interface Skill {
  name: string
  icon: IconType
}

export interface SkillGroup {
  name: string
  skills: Skill[]
}

export type ProjectCategory = 'Education' | 'Safety'

export type ProjectFilter = 'All' | ProjectCategory

export interface PortfolioProject {
  id: string
  name: string
  category: ProjectCategory
  summary: string
  description: string
  image: string
  imageAlt: string
  imagePlaceholder?: boolean
  keyFeatures: string[]
  technologies?: string[]
  repositoryUrl?: string
  liveDemoUrl?: string
  detailsNote: string
}
