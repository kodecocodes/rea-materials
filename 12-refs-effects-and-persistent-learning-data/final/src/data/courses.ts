import type { Course } from '../types/course.ts'

export const initialCourses: Course[] = [
  {
    id: 'react-basics',
    title: 'React Basics',
    category: 'Frontend',
    description: 'Build interfaces from reusable components.',
    level: 'Beginner',
    durationHours: 6,
  },
  {
    id: 'css-layout',
    title: 'CSS Layout',
    category: 'Frontend',
    description: 'Arrange pages with flexbox and grid.',
    level: 'Intermediate',
  },
  {
    id: 'modern-typescript',
    title: 'Modern TypeScript',
    category: 'Languages',
    description: 'Master types for safer, clearer code.',
    level: 'Intermediate',
    durationHours: 9,
  },
  {
    id: 'web-accessibility',
    title: 'Web Accessibility',
    category: 'Design',
    description: 'Build interfaces everyone can use.',
    level: 'Beginner',
    durationHours: 3,
  },
]
