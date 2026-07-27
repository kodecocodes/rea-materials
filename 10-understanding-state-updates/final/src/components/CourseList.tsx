import CourseCard from './CourseCard.tsx'
import EmptyState from './EmptyState.tsx'
import type { Course } from '../types/course.ts'

type CourseListProps = {
  courses: Course[]
  emptyMessage: string
  onRemoveCourse: (courseId: string) => void
}

function CourseList({
  courses,
  emptyMessage,
  onRemoveCourse,
}: CourseListProps) {
  if (courses.length === 0) {
    return (
      <EmptyState message={emptyMessage} />
    )
  }

  return (
    <section className="catalog" aria-label="Course catalog">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          onRemove={onRemoveCourse}
        />
      ))}
    </section>
  )
}

export default CourseList
