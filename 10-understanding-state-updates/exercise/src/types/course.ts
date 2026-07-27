export type CourseLevel =
  | 'Beginner'
  | 'Intermediate'
  | 'Advanced'

export type CourseCategory = 'Frontend' | 'Languages' | 'Design'

export type Course = {
  id: string
  title: string
  description: string
  category: CourseCategory
  level: CourseLevel
  durationHours?: number
  isPersonal?: boolean
  isFavorite: boolean
}
