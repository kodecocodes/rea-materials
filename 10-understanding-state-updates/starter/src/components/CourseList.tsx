import CourseCard from './CourseCard.tsx'
import EmptyState from './EmptyState.tsx'
import type { Course } from '../types/course.ts'

type CourseListProps = {
  courses: Course[]
  emptyMessage: string
}

function CourseList({ courses, emptyMessage }: CourseListProps) {
  if (courses.length === 0) {
    return (
      <EmptyState message={emptyMessage} />
    )
  }

  return (
    <section className="catalog" aria-label="Course catalog">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </section>
  )
}

export default CourseList
