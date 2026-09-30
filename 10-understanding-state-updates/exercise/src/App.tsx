import { useState } from 'react'
import './App.css'
import PageHeader from './components/PageHeader.tsx'
import SearchBar from './components/SearchBar.tsx'
import CourseList from './components/CourseList.tsx'
import AddCourseForm from './components/AddCourseForm.tsx'
import { initialCourses } from './data/courses.ts'
import type { Course, CourseLevel } from './types/course.ts'

const levelFilter: CourseLevel | 'All' = 'All'

function App() {
  const [courses, setCourses] = useState(initialCourses)
  const [query, setQuery] = useState('')
  const [resultCount] = useState(initialCourses.length)

  let visibleCourses = courses
  if (levelFilter !== 'All') {
    visibleCourses = courses.filter(
      (course) => course.level === levelFilter,
    )
  }

  const trimmedQuery = query.trim().toLowerCase()
  if (trimmedQuery !== '') {
    visibleCourses = visibleCourses.filter((course) =>
      course.title.toLowerCase().includes(trimmedQuery),
    )
  }

  const featuredCourse = courses.find(
    (course) => course.isFavorite,
  )

  function handleAddCourse(newCourse: Course) {
    setCourses((current) => [...current, newCourse])
  }

  function handleRemoveCourse(courseId: string) {
    setCourses((current) =>
      current.filter((course) => course.id !== courseId),
    )
  }

  let emptyMessage = 'No courses match this level yet.'
  if (courses.length === 0) {
    emptyMessage = 'The catalog is empty — add a course below.'
  } else if (trimmedQuery !== '') {
    emptyMessage = 'No courses match "' + query.trim() + '".'
  }

  return (
    <>
      <PageHeader />
      <main>
        {featuredCourse !== undefined && (
          <p className="featured-banner">
            Featured: {featuredCourse.title}
          </p>
        )}
        <SearchBar query={query} onQueryChange={setQuery} />
        <p className="result-count">
          Showing {resultCount} of {courses.length} courses
        </p>
        <CourseList
          courses={visibleCourses}
          emptyMessage={emptyMessage}
          onRemoveCourse={handleRemoveCourse}
        />
        <AddCourseForm onAdd={handleAddCourse} />
      </main>
    </>
  )
}

export default App
