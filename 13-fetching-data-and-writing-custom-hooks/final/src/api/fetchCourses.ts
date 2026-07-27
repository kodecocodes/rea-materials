import type { Course } from '../types/course.ts'

function delay(milliseconds: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds)
  })
}

export async function fetchCourses(): Promise<Course[]> {
  await delay(800)
  const response = await fetch('/api/courses.json')
  if (!response.ok) {
    throw new Error(
      'The server answered status ' + response.status + '.',
    )
  }
  const data: unknown = await response.json()
  if (!Array.isArray(data)) {
    throw new Error('Unexpected response shape.')
  }
  return data as Course[]
}
