import type { Course } from '../types/course.ts'

export const courses: Course[] = [
  {
    id: 'react-basics',
    title: 'React Basics',
    category: 'Frontend',
    description: 'Build interfaces from reusable components.',
    level: 'Beginner',
    durationHours: 6,
    isFavorite: true,
  },
  {
    id: 'css-layout',
    title: 'CSS Layout',
    category: 'Frontend',
    description: 'Arrange pages with flexbox and grid.',
    level: 'Intermediate',
    isFavorite: false,
  },
  {
    id: 'modern-typescript',
    title: 'Modern TypeScript',
    category: 'Languages',
    description: 'Master types for safer, clearer code.',
    level: 'Intermediate',
    durationHours: 9,
    isFavorite: false,
  },
  {
    id: 'tech-interviews',
    title: 'Tech Interview Prep',
    description: 'Practice the questions that get you hired.',
    category: 'Career',
    level: 'Intermediate',
    durationHours: 5,
    isFavorite: false,
  },
  {
    id: 'web-accessibility',
    title: 'Web Accessibility',
    category: 'Design',
    description: 'Build interfaces everyone can use.',
    level: 'Beginner',
    durationHours: 3,
    isFavorite: true,
  },
]
