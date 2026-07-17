import { Link } from 'react-router'
import CourseList from '../components/CourseList.tsx'
import type { CoursesRequest } from '../hooks/useCourses.ts'
import type { Course } from '../types/course.ts'

type FavoritesPageProps = {
  request: CoursesRequest
  courses: Course[]
  favoriteIds: string[]
  planIds: string[]
  onToggleFavorite: (courseId: string) => void
  onAddToPlan: (courseId: string) => void
  onRemoveCourse: (courseId: string) => void
}

function FavoritesPage({
  request,
  courses,
  favoriteIds,
  planIds,
  onToggleFavorite,
  onAddToPlan,
  onRemoveCourse,
}: FavoritesPageProps) {
  if (request.status === 'loading') {
    return (
      <p className="loading-note" role="status">
        Loading courses…
      </p>
    )
  }

  const favoriteCourses = courses.filter((course) =>
    favoriteIds.includes(course.id),
  )

  return (
    <>
      <h2>Your Favorites</h2>
      {favoriteCourses.length === 0 ? (
        <p className="empty-note">
          Nothing here yet — star a course in the{' '}
          <Link to="/">catalog</Link>.
        </p>
      ) : (
        <CourseList
          courses={favoriteCourses}
          emptyMessage=""
          favoriteIds={favoriteIds}
          planIds={planIds}
          onToggleFavorite={onToggleFavorite}
          onAddToPlan={onAddToPlan}
          onRemoveCourse={onRemoveCourse}
        />
      )}
    </>
  )
}

export default FavoritesPage
