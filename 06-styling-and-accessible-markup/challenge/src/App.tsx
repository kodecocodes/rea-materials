import './App.css'
import PageHeader from './PageHeader.tsx'
import CourseCard from './CourseCard.tsx'
import { courses } from './courses.ts'
import type { CourseLevel } from './courses.ts'

const levelFilter: CourseLevel | 'All' = 'All'

function App() {
  let visibleCourses = courses
  if (levelFilter !== 'All') {
    visibleCourses = courses.filter(
      (course) => course.level === levelFilter,
    )
  }

  const featuredCourse = courses.find(
    (course) => course.isFavorite,
  )

  return (
    <>
      <PageHeader />
      <main>
        {featuredCourse !== undefined && (
          <p className="featured-banner">
            Featured: {featuredCourse.title}
          </p>
        )}
        <section className="catalog" aria-label="Course catalog">
          {visibleCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </section>
        {visibleCourses.length === 0 && (
          <p className="empty-note">
            No courses match this level yet.
          </p>
        )}
      </main>
    </>
  )
}

export default App
