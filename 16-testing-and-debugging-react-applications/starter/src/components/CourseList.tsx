import CourseCard from './CourseCard.tsx'
import EmptyState from './EmptyState.tsx'
import type { Course } from '../types/course.ts'

type CourseListProps = {
  courses: Course[]
  emptyMessage: string
  favoriteIds: string[]
  planIds: string[]
  onToggleFavorite: (courseId: string) => void
  onAddToPlan: (courseId: string) => void
  onRemoveCourse: (courseId: string) => void
}

function CourseList({
  courses,
  emptyMessage,
  favoriteIds,
  planIds,
  onToggleFavorite,
  onAddToPlan,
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
          isFavorite={favoriteIds.includes(course.id)}
          inPlan={planIds.includes(course.id)}
          onToggleFavorite={onToggleFavorite}
          onAddToPlan={onAddToPlan}
          onRemove={onRemoveCourse}
        />
      ))}
    </section>
  )
}

export default CourseList
