import { useReducer, useState } from 'react'
import './App.css'
import PageHeader from './components/PageHeader.tsx'
import SearchBar from './components/SearchBar.tsx'
import CourseList from './components/CourseList.tsx'
import MyLearning from './components/MyLearning.tsx'
import AddCourseForm from './components/AddCourseForm.tsx'
import { initialCourses } from './data/courses.ts'
import { learningPlanReducer } from './learningPlan.ts'
import type { Course, CourseLevel } from './types/course.ts'
import type { LearningStatus } from './types/learning.ts'

const levelFilter: CourseLevel | 'All' = 'All'

const initialFavoriteIds = ['react-basics', 'web-accessibility']

function App() {
  const [courses, setCourses] = useState(initialCourses)
  const [favoriteIds, setFavoriteIds] = useState(
    initialFavoriteIds,
  )
  const [learningPlan, dispatch] = useReducer(
    learningPlanReducer,
    [],
  )
  const [query, setQuery] = useState('')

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

  const featuredCourse = courses.find((course) =>
    favoriteIds.includes(course.id),
  )

  const planIds = learningPlan.map((item) => item.courseId)

  function handleAddCourse(
    newCourse: Course,
    markAsFavorite: boolean,
  ) {
    setCourses((current) => [...current, newCourse])
    if (markAsFavorite) {
      setFavoriteIds((current) => [...current, newCourse.id])
    }
  }

  function handleRemoveCourse(courseId: string) {
    setCourses((current) =>
      current.filter((course) => course.id !== courseId),
    )
    setFavoriteIds((current) =>
      current.filter((id) => id !== courseId),
    )
    dispatch({ type: 'remove', courseId })
  }

  function handleToggleFavorite(courseId: string) {
    setFavoriteIds((current) =>
      current.includes(courseId)
        ? current.filter((id) => id !== courseId)
        : [...current, courseId],
    )
  }

  function handleAddToPlan(courseId: string) {
    dispatch({ type: 'add', courseId })
  }

  function handleSetStatus(
    courseId: string,
    status: LearningStatus,
  ) {
    dispatch({ type: 'setStatus', courseId, status })
  }

  function handleRemoveFromPlan(courseId: string) {
    dispatch({ type: 'remove', courseId })
  }

  let emptyMessage = 'No courses match this level yet.'
  if (courses.length === 0) {
    emptyMessage = 'The catalog is empty — add a course below.'
  } else if (trimmedQuery !== '') {
    emptyMessage = 'No courses match "' + query.trim() + '".'
  }

  return (
    <>
      <PageHeader favoriteCount={favoriteIds.length} />
      <main>
        {featuredCourse !== undefined && (
          <p className="featured-banner">
            Featured: {featuredCourse.title}
          </p>
        )}
        <MyLearning
          items={learningPlan}
          courses={courses}
          onSetStatus={handleSetStatus}
          onRemove={handleRemoveFromPlan}
        />
        <SearchBar query={query} onQueryChange={setQuery} />
        <p className="result-count">
          Showing {visibleCourses.length} of {courses.length}{' '}
          courses
        </p>
        <CourseList
          courses={visibleCourses}
          emptyMessage={emptyMessage}
          favoriteIds={favoriteIds}
          planIds={planIds}
          onToggleFavorite={handleToggleFavorite}
          onAddToPlan={handleAddToPlan}
          onRemoveCourse={handleRemoveCourse}
        />
        <AddCourseForm onAdd={handleAddCourse} />
      </main>
    </>
  )
}

export default App
