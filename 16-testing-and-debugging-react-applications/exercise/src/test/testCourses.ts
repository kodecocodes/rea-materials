import type { Course } from '../types/course.ts'

export const testCourses: Course[] = [
  {
    id: 'react-basics',
    title: 'React Basics',
    description: 'Build interfaces from reusable components.',
    category: 'Frontend',
    level: 'Beginner',
    durationHours: 6,
  },
  {
    id: 'css-layout',
    title: 'CSS Layout',
    description: 'Arrange pages with flexbox and grid.',
    category: 'Frontend',
    level: 'Intermediate',
  },
]
