export type CourseLevel =
  | 'Beginner'
  | 'Intermediate'
  | 'Advanced'
  | 'Expert'

export type Course = {
  id: string
  title: string
  description: string
  level: CourseLevel
  durationHours?: number
  isFavorite: boolean
}

export const courses: Course[] = [
  {
    id: 'react-basics',
    title: 'React Basics',
    description: 'Build interfaces from reusable components.',
    level: 'Beginner',
    durationHours: 6,
    isFavorite: true,
  },
  {
    id: 'css-layout',
    title: 'CSS Layout',
    description: 'Arrange pages with flexbox and grid.',
    level: 'Intermediate',
    isFavorite: false,
  },
  {
    id: 'modern-typescript',
    title: 'Modern TypeScript',
    description: 'Master types for safer, clearer code.',
    level: 'Intermediate',
    durationHours: 9,
    isFavorite: false,
  },
  {
    id: 'react-performance',
    title: 'React Performance',
    description: 'Profile, measure and speed up real apps.',
    level: 'Expert',
    durationHours: 12,
    isFavorite: false,
  },
  {
    id: 'web-accessibility',
    title: 'Web Accessibility',
    description: 'Build interfaces everyone can use.',
    level: 'Beginner',
    durationHours: 3,
    isFavorite: true,
  },
]
