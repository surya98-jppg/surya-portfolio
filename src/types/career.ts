export interface ExperienceEntry {
  id: string
  role: string
  isCurrent: boolean
  company?: string
  location?: string
  duration?: string
  responsibilities?: string[]
  achievements?: string[]
}

export interface EducationEntry {
  id: string
  course: string
  institution: string
  graduationYear?: string
  relevantCoursework?: string[]
}
