export type CourseLevel =
  | 'Beginner'
  | 'Intermediate'
  | 'Advanced'

export type Course = {
  id: string
  title: string
  description: string
  level: CourseLevel
  durationHours?: number
  isFavorite: boolean
}
