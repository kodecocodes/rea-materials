import { useEffect, useState } from 'react'
import { fetchCourses } from '../api/fetchCourses.ts'
import type { Course } from '../types/course.ts'

export type CoursesRequest =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; courses: Course[] }

export function useCourses() {
  const [request, setRequest] = useState<CoursesRequest>({
    status: 'loading',
  })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false
    setRequest({ status: 'loading' })

    async function load() {
      try {
        const courses = await fetchCourses()
        if (!ignore) {
          setRequest({ status: 'success', courses })
        }
      } catch (error) {
        if (!ignore) {
          const message =
            error instanceof Error
              ? error.message
              : 'Something went wrong.'
          setRequest({ status: 'error', message })
        }
      }
    }

    load()
    return () => {
      ignore = true
    }
  }, [attempt])

  function retry() {
    setAttempt((current) => current + 1)
  }

  return { request, retry }
}
