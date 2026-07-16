import './App.css'
import PageHeader from './components/PageHeader.tsx'
import CourseList from './components/CourseList.tsx'
import { courses } from './data/courses.ts'
import type { CourseLevel } from './types/course.ts'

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
        <CourseList courses={visibleCourses} />
      </main>
    </>
  )
}

export default App
